'use client';

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Brain,
  Briefcase,
  Cloud,
  Code2,
  Database,
  Layout,
  Server,
  Shield,
} from 'lucide-react';
import type { Dictionary } from '@/i18n/dictionaries';
import { skillsConfig } from '@/data/skills';
import { ACCENT_STYLES } from '@/styles/tokens';
import { SectionHeading } from '@/components/ui/SectionHeading';

interface SkillsSectionProps {
  dict: Dictionary;
}

interface BranchGeometry {
  originX: number;
  originY: number;
  branches: Array<{
    key: string;
    d: string;
    targetX: number;
    targetY: number;
  }>;
}

const EASE_EXPO = [0.22, 1, 0.36, 1] as const;

const CATEGORY_ICONS = {
  brain: Brain,
  layout: Layout,
  server: Server,
  briefcase: Briefcase,
  database: Database,
  cloud: Cloud,
  shield: Shield,
};

export function SkillsSection({ dict }: SkillsSectionProps) {
  const [activeId, setActiveId] = useState<string | null>(
    skillsConfig.categories[0]?.id ?? 'frontend'
  );
  const [replayKey, setReplayKey] = useState(0);
  const [geometry, setGeometry] = useState<BranchGeometry | null>(null);
  const [isCompactTabs, setIsCompactTabs] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)');
    const syncCompact = () => setIsCompactTabs(mq.matches);
    syncCompact();
    mq.addEventListener('change', syncCompact);
    return () => mq.removeEventListener('change', syncCompact);
  }, []);

  const treeRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const pillRefs = useRef<Array<HTMLSpanElement | null>>([]);

  const activeCategory = activeId
    ? (skillsConfig.categories.find((c) => c.id === activeId) ?? null)
    : null;
  const activeStyle = activeCategory ? ACCENT_STYLES[activeCategory.accent] : ACCENT_STYLES.cyan;

  const computeBranches = useCallback(() => {
    const container = treeRef.current;
    if (!container || !activeCategory) {
      setGeometry(null);
      return;
    }

    const activeTab = tabRefs.current[activeCategory.id];
    if (!activeTab) return;

    const cRect = container.getBoundingClientRect();
    const tRect = activeTab.getBoundingClientRect();
    const originX = tRect.left - cRect.left + tRect.width / 2;
    const originY = tRect.bottom - cRect.top;

    const branches = activeCategory.items
      .map((item, idx) => {
        const pillEl = pillRefs.current[idx];
        if (!pillEl) return null;
        const pRect = pillEl.getBoundingClientRect();
        const targetX = pRect.left - cRect.left + pRect.width / 2;
        const targetY = pRect.top - cRect.top;
        const dy = Math.max(22, (targetY - originY) * 0.56);
        const d = `M ${originX} ${originY} C ${originX} ${originY + dy}, ${targetX} ${targetY - dy}, ${targetX} ${targetY}`;
        return { key: `${activeCategory.id}-${item}-${idx}`, d, targetX, targetY };
      })
      .filter((b): b is BranchGeometry['branches'][number] => Boolean(b));

    setGeometry({ originX, originY, branches });
  }, [activeCategory]);

  useLayoutEffect(() => {
    if (!activeCategory) {
      pillRefs.current = [];
      setGeometry(null);
      return;
    }
    pillRefs.current = pillRefs.current.slice(0, activeCategory.items.length);
    const raf = window.requestAnimationFrame(computeBranches);
    return () => window.cancelAnimationFrame(raf);
  }, [computeBranches, activeCategory, replayKey, isCompactTabs]);

  useEffect(() => {
    const container = treeRef.current;
    if (!container) return;
    const ro = new ResizeObserver(() => computeBranches());
    ro.observe(container);
    return () => ro.disconnect();
  }, [computeBranches]);

  const handleSelectCategory = (id: string) => {
    if (activeId === id) {
      setActiveId(null);
      setGeometry(null);
    } else {
      setActiveId(id);
      setReplayKey((prev) => prev + 1);
    }
  };

  const topRowCategories =
    isCompactTabs && activeCategory
      ? skillsConfig.categories.filter((cat) => cat.id !== activeCategory.id)
      : skillsConfig.categories;

  const renderTabButton = (cat: (typeof skillsConfig.categories)[number]) => {
    const Icon = CATEGORY_ICONS[cat.icon];
    const isSelected = activeCategory ? cat.id === activeCategory.id : false;
    const style = ACCENT_STYLES[cat.accent];
    return (
      <button
        key={cat.id}
        ref={(el) => {
          tabRefs.current[cat.id] = el;
        }}
        role="tab"
        type="button"
        aria-selected={isSelected}
        onClick={() => handleSelectCategory(cat.id)}
        className={`relative inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors duration-200 ${
          isSelected ? style.text : 'text-[#8892A4] hover:text-[#F0F6FF]'
        }`}
      >
        {isSelected && (
          <motion.span
            layoutId="skillTabPill"
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            className={`absolute inset-0 rounded-xl border ${style.border} ${style.bg} ${style.glow}`}
          />
        )}
        {!isSelected && (
          <span className="absolute inset-0 rounded-xl border border-white/10 bg-[#0D1117]/95 hover:border-white/20" />
        )}
        <Icon className="relative z-10 w-4 h-4" aria-hidden="true" />
        <span className="relative z-10">{cat.label}</span>
      </button>
    );
  };

  return (
    <section
      id="skills"
      className="relative z-10 py-16 md:py-24 px-4 md:px-8 lg:px-16 overflow-clip bg-tech-grid"
    >
      {/* Top Section Divider Beam */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-4xl h-px bg-gradient-to-r from-transparent via-[#6366F1]/30 to-transparent"
      />

      {/* Ambient Aurora Blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 w-80 h-80 rounded-full bg-[#00D4FF]/[0.08] blur-[90px] animate-aurora-1"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-8 w-80 h-80 rounded-full bg-[#6366F1]/[0.1] blur-[100px] animate-aurora-2"
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <SectionHeading
          id="skills-title"
          eyebrow={dict.skills.eyebrow}
          eyebrowIcon={<Code2 className="w-3.5 h-3.5" aria-hidden="true" />}
          titlePrefix={dict.skills.titlePrefix}
          titleAccent={dict.skills.titleAccent}
          subtitle={dict.skills.subtitle}
        />

        {/* Interactive Skill Tree: Active Tab -> Animated Circuit Branches -> Child Badges */}
        <motion.div
          ref={treeRef}
          onViewportEnter={() => setReplayKey((prev) => prev + 1)}
          viewport={{ once: true, amount: 0.12 }}
          className="relative mb-12"
        >
          {/* Dynamic SVG Branch Overlay */}
          {activeCategory && geometry && geometry.branches.length > 0 && (
            <svg
              key={`svg-${activeCategory.id}-${replayKey}`}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 w-full h-full z-0 overflow-hidden"
            >
              {/* Origin Node Pulse on Active Button Bottom */}
              <motion.circle
                cx={geometry.originX}
                cy={geometry.originY}
                r={3.5}
                fill={activeStyle.hex}
                initial={prefersReduced ? false : { scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.95 }}
                transition={{ duration: 0.25, ease: EASE_EXPO }}
              />
              {!prefersReduced && (
                <motion.circle
                  cx={geometry.originX}
                  cy={geometry.originY}
                  r={3.5}
                  fill="none"
                  stroke={activeStyle.hex}
                  strokeWidth={1.5}
                  initial={{ r: 3.5, opacity: 0.85 }}
                  animate={{ r: 13, opacity: 0 }}
                  transition={{ duration: 0.65, ease: EASE_EXPO }}
                />
              )}

              {geometry.branches.map((branch, idx) => (
                <g key={branch.key}>
                  {/* Soft Outer Glow Line */}
                  <motion.path
                    d={branch.d}
                    fill="none"
                    stroke={activeStyle.hex}
                    strokeWidth={4}
                    strokeOpacity={0.14}
                    strokeLinecap="round"
                    initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{
                      duration: 0.52,
                      delay: prefersReduced ? 0 : idx * 0.055,
                      ease: EASE_EXPO,
                    }}
                  />
                  {/* Crisp Primary Circuit Branch */}
                  <motion.path
                    d={branch.d}
                    fill="none"
                    stroke={activeStyle.hex}
                    strokeWidth={1.6}
                    strokeOpacity={0.72}
                    strokeLinecap="round"
                    initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{
                      duration: 0.52,
                      delay: prefersReduced ? 0 : idx * 0.055,
                      ease: EASE_EXPO,
                    }}
                  />
                  {/* Terminal Node Dot on Skill Pill Top Edge */}
                  <motion.circle
                    cx={branch.targetX}
                    cy={branch.targetY}
                    r={2.8}
                    fill={activeStyle.hex}
                    initial={prefersReduced ? false : { scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 0.9 }}
                    transition={{
                      duration: 0.25,
                      delay: prefersReduced ? 0 : 0.28 + idx * 0.055,
                      ease: EASE_EXPO,
                    }}
                  />
                </g>
              ))}
            </svg>
          )}

          {/* Category Filter Tabs: On compact/mobile viewports, unselected options stay in order on top while the active category moves below as the branch root */}
          <div
            role="tablist"
            aria-label="Skill categories"
            className="relative z-10 flex flex-col items-center gap-3"
          >
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
              {topRowCategories.map((cat) => renderTabButton(cat))}
            </div>

            {isCompactTabs && activeCategory && (
              <div className="flex items-center justify-center pt-1">
                {renderTabButton(activeCategory)}
              </div>
            )}
          </div>

          {/* Collapsible Active Category Child Skill Badges */}
          <AnimatePresence initial={false}>
            {activeCategory && (
              <motion.div
                key="skills-branch-drawer"
                initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                transition={{ duration: 0.28, ease: EASE_EXPO }}
                className="overflow-hidden"
              >
                <div
                  key={`panel-${activeCategory.id}-${replayKey}`}
                  role="tabpanel"
                  className="relative z-10 pt-12 sm:pt-16 pb-2 flex flex-wrap items-center justify-center gap-3 sm:gap-4 max-w-4xl mx-auto [perspective:1000px]"
                >
                  {activeCategory.items.map((item, idx) => (
                    <span
                      key={`${activeCategory.id}-${item}`}
                      ref={(el) => {
                        pillRefs.current[idx] = el;
                      }}
                      className="inline-flex"
                    >
                      <motion.span
                        initial={
                          prefersReduced
                            ? false
                            : { opacity: 0, y: -16, rotateX: -48, scale: 0.76 }
                        }
                        animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                        transition={{
                          duration: 0.45,
                          delay: prefersReduced ? 0 : 0.22 + idx * 0.055,
                          ease: EASE_EXPO,
                        }}
                        whileHover={prefersReduced ? undefined : { y: -4, scale: 1.05, rotateX: 8 }}
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border ${activeStyle.border} bg-[#0D1117]/90 backdrop-blur-sm text-xs sm:text-sm font-medium text-[#F0F6FF] hover:shadow-[0_0_20px_rgba(0,212,255,0.22)] transition-shadow`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${activeStyle.dot}`} />
                        <span>{item}</span>
                      </motion.span>
                    </span>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Dual Opposite-Direction Animated Marquee Strips */}
        <div className="relative overflow-hidden py-2 space-y-3">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-16 z-10 bg-gradient-to-r from-[#080B12] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-16 z-10 bg-gradient-to-l from-[#080B12] to-transparent"
          />

          <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
            {[...skillsConfig.marqueeItems, ...skillsConfig.marqueeItems].map((item, idx) => {
              const tone = ACCENT_STYLES[item.tone];
              return (
                <div
                  key={`fwd-${item.name}-${idx}`}
                  className="mx-2 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-[#0D1117]/80 text-xs font-medium text-[#D1D9E6] shrink-0"
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${tone.dot}`} />
                  <span>{item.name}</span>
                </div>
              );
            })}
          </div>

          <div className="flex w-max animate-marquee-reverse hover:[animation-play-state:paused]">
            {[...skillsConfig.marqueeItems.slice().reverse(), ...skillsConfig.marqueeItems.slice().reverse()].map(
              (item, idx) => {
                const tone = ACCENT_STYLES[item.tone];
                return (
                  <div
                    key={`rev-${item.name}-${idx}`}
                    className="mx-2 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/[0.08] bg-[#0D1117]/60 text-xs font-medium text-[#8892A4] shrink-0"
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${tone.dot}`} />
                    <span>{item.name}</span>
                  </div>
                );
              }
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
