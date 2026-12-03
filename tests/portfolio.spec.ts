import { expect, test } from '@playwright/test';

const VIEWPORTS = [
  { width: 1920, height: 1080 },
  { width: 1440, height: 900 },
  { width: 1280, height: 800 },
  { width: 1024, height: 768 },
  { width: 768, height: 1024 },
  { width: 430, height: 932 },
  { width: 393, height: 852 },
  { width: 360, height: 800 },
];

test.describe('Viral Portfolio Verification', () => {
  test('renders / in English by default with no console errors and no language switcher', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));

    await page.goto('/', { waitUntil: 'networkidle' });
    await expect(page.locator('h1')).toContainText('Viral');
    await expect(page.locator('[aria-label="Language switcher"]')).toHaveCount(0);

    for (const id of ['hero', 'about', 'skills', 'experience', 'projects', 'contact']) {
      await expect(page.locator(`#${id}`)).toBeVisible();
    }
    await expect(page.locator('#about')).toContainText('Gujarati');
    await expect(page.locator('#about')).toContainText('English');

    expect(errors).toEqual([]);
  });

  test('interactive skills tabs, project filters, command palette, and scroll bar work', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });

    // Custom cursor ring spawns directly at first mouse position (not flying in from -100,-100)
    await page.mouse.move(640, 420);
    const cursorCircle = page.locator('.cursor-ring-circle');
    await expect(cursorCircle).toBeVisible();
    await expect(cursorCircle).toHaveClass(/animate-cursor-spawn/);
    const box = await cursorCircle.boundingBox();
    expect(box).not.toBeNull();
    if (box) {
      const centerX = box.x + box.width / 2;
      const centerY = box.y + box.height / 2;
      expect(Math.abs(centerX - 640)).toBeLessThan(5);
      expect(Math.abs(centerY - 420)).toBeLessThan(5);
    }

    // Skills tab switch, SVG branch tree check & toggle close on re-click
    const databaseTab = page.locator('#skills [role="tab"]', { hasText: 'Database' });
    await databaseTab.click();
    await expect(databaseTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('#skills svg path').first()).toBeVisible();
    await expect(page.locator('#skills [role="tabpanel"]')).toContainText('MySQL');

    await databaseTab.click();
    await expect(databaseTab).toHaveAttribute('aria-selected', 'false');
    await expect(page.locator('#skills [role="tabpanel"]')).toHaveCount(0);

    const aiTab = page.locator('#skills [role="tab"]', { hasText: 'AI & LLM' });
    await aiTab.click();
    await expect(aiTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('#skills svg path').first()).toBeVisible();
    await expect(page.locator('#skills [role="tabpanel"]')).toContainText('Python');

    const frontendTab = page.locator('#skills [role="tab"]', { hasText: 'Frontend' });
    await frontendTab.click();
    await expect(frontendTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('#skills svg path').first()).toBeVisible();
    await expect(page.locator('#skills [role="tabpanel"]')).toContainText('React.js');

    // Project filter switch
    const webFilter = page.locator('#projects [role="tab"]', { hasText: 'Web Applications' });
    await webFilter.click();
    await expect(webFilter).toHaveAttribute('aria-selected', 'true');

    // Command palette opens on button click and closes cleanly
    const cmdBtn = page.locator('button[aria-label="Open quick command palette"]');
    await cmdBtn.click();
    await expect(page.locator('[role="dialog"]')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('[role="dialog"]')).toBeHidden();

    // Scroll back to top Hero, then into About, back to Hero, and back into About
    const heroContent = page.locator('#hero > div.relative.z-10');
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(250);
    await expect(heroContent).toHaveCSS('opacity', '1');

    const aboutTop = await page.locator('#about').evaluate((el) => (el as HTMLElement).offsetTop);
    await page.evaluate((y) => window.scrollTo(0, y), aboutTop);
    await page.waitForTimeout(1300);
    await expect(page.locator('#about-title')).toHaveCSS('opacity', '1');
    await expect(page.locator('#about img').first()).toBeVisible();
    await expect(page.locator('#about .glass-card').first()).toBeVisible();
    const heroExitOpacity = await heroContent.evaluate((el) =>
      Number.parseFloat(window.getComputedStyle(el).opacity)
    );
    expect(heroExitOpacity).toBeLessThan(0.5);

    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(350);
    await expect(heroContent).toHaveCSS('opacity', '1');

    await page.evaluate((y) => window.scrollTo(0, y), aboutTop);
    await page.waitForTimeout(1300);
    await expect(page.locator('#about-title')).toHaveCSS('opacity', '1');
    await expect(page.locator('#about .glass-card').first()).toBeVisible();

    // Scroll progress bar updates smoothly via GPU transform
    const progressEl = page.locator('header > div[aria-hidden="true"]').first();
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2));
    await page.waitForTimeout(450);
    const transformMid = await progressEl.evaluate((el) => window.getComputedStyle(el).transform);
    expect(transformMid).toContain('matrix');
  });

  for (const vp of VIEWPORTS) {
    test(`no horizontal overflow at ${vp.width}px`, async ({ page }) => {
      await page.setViewportSize(vp);
      await page.goto('/', { waitUntil: 'networkidle' });
      const overflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth;
      });
      expect(overflow).toBe(false);
    });
  }
});
