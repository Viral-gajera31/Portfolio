'use client';

import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { Toaster } from 'sonner';

function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [spawnPlayed, setSpawnPlayed] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({
    targetX: 0,
    targetY: 0,
    currentX: 0,
    currentY: 0,
    initialized: false,
    spawnTimerStarted: false,
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (reduced || !finePointer) return;

    let rafId = 0;
    let spawnTimeout = 0;

    const applyTransform = (x: number, y: number) => {
      if (wrapperRef.current) {
        wrapperRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
    };

    const onMove = (e: MouseEvent) => {
      const state = posRef.current;
      if (!state.initialized) {
        // Snap immediately to exact mouse coordinates so it spawns right under the cursor
        state.currentX = e.clientX;
        state.currentY = e.clientY;
        state.targetX = e.clientX;
        state.targetY = e.clientY;
        state.initialized = true;
        setVisible(true);
        requestAnimationFrame(() => applyTransform(e.clientX, e.clientY));
        if (!state.spawnTimerStarted) {
          state.spawnTimerStarted = true;
          spawnTimeout = window.setTimeout(() => setSpawnPlayed(true), 560);
        }
      } else {
        state.targetX = e.clientX;
        state.targetY = e.clientY;
      }

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, input, textarea, [role="button"]');
      setExpanded(Boolean(interactive));
    };

    const onLeave = () => {
      posRef.current.initialized = false;
      setVisible(false);
    };

    const tick = () => {
      const state = posRef.current;
      if (state.initialized) {
        state.currentX += (state.targetX - state.currentX) * 0.22;
        state.currentY += (state.targetY - state.currentY) * 0.22;
        applyTransform(state.currentX, state.currentY);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(spawnTimeout);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="cursor-ring"
      style={{
        transform: `translate3d(${posRef.current.currentX}px, ${posRef.current.currentY}px, 0)`,
      }}
    >
      <div className="-translate-x-1/2 -translate-y-1/2">
        <div
          className={`cursor-ring-circle ${spawnPlayed ? '' : 'animate-cursor-spawn'}`}
          style={{
            width: expanded ? '38px' : '24px',
            height: expanded ? '38px' : '24px',
            borderColor: expanded ? 'rgba(99, 102, 241, 0.8)' : 'rgba(0, 212, 255, 0.55)',
          }}
        />
      </div>
    </div>
  );
}

export function PortfolioProviders({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      prevent: (node) =>
        node.tagName === 'TEXTAREA' && node.scrollHeight > node.clientHeight,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    (window as unknown as { lenis?: Lenis }).lenis = lenis;

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <CustomCursor />
      {children}
      <Toaster
        position="bottom-right"
        theme="dark"
        toastOptions={{
          style: {
            background: '#0D1117',
            border: '1px solid rgba(0, 212, 255, 0.28)',
            color: '#F0F6FF',
          },
        }}
      />
    </>
  );
}
