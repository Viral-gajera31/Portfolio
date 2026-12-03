'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Command, Download, Mail } from 'lucide-react';
import type { Dictionary } from '@/i18n/dictionaries';
import { profileConfig } from '@/data/profile';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { CommandPalette } from '@/components/ui/CommandPalette';

interface HeaderProps {
  dict: Dictionary;
  activeSection: string;
}

export function Header({ dict, activeSection }: HeaderProps) {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const prefersReduced = useReducedMotion();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 28,
    restDelta: 0.0005,
  });
  const scaleX = prefersReduced ? scrollYProgress : smoothProgress;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navItems = [
    { id: 'about', label: dict.nav.about },
    { id: 'skills', label: dict.nav.skills },
    { id: 'experience', label: dict.nav.experience },
    { id: 'projects', label: dict.nav.projects },
    { id: 'contact', label: dict.nav.contact },
  ];

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const lenis = (window as unknown as { lenis?: { scrollTo: (el: HTMLElement, opts?: { offset?: number }) => void } }).lenis;
    if (lenis) {
      lenis.scrollTo(target, { offset: -64 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 glass-header border-b border-white/[0.06] transition-all duration-300">
        {/* GPU-Accelerated Smooth Scroll Progress Indicator */}
        <motion.div
          aria-hidden="true"
          className="absolute top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-[#00D4FF] via-[#38BDF8] to-[#6366F1] shadow-[0_0_10px_rgba(0,212,255,0.8)] will-change-transform"
          style={{ scaleX }}
        />

        <nav
          aria-label="Primary navigation"
          className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 h-[64px] flex items-center justify-between gap-3"
        >
          {/* Brand Logo & Wordmark */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF] rounded-lg"
          >
            <BrandLogo className="w-8 h-8 transition-transform duration-300 group-hover:scale-105" />
            <span className="font-heading text-base font-semibold tracking-tight text-[#F0F6FF]">
              {profileConfig.firstName}
            </span>
          </Link>

          {/* Desktop Anchor Links with Sliding Active Indicator */}
          <ul className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleAnchorClick(e, item.id)}
                    className={`relative px-3 py-2 text-sm font-medium transition-colors duration-200 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF] ${
                      isActive
                        ? 'text-[#00D4FF]'
                        : 'text-white/70 hover:text-[#F0F6FF]'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="desktopNavUnderline"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        aria-hidden="true"
                        className="absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full bg-gradient-to-r from-[#00D4FF] to-[#6366F1] shadow-[0_0_8px_rgba(0,212,255,0.65)]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Controls: Command Palette, CV Download, Contact CTA */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Cmd+K Quick Command Trigger */}
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open quick command palette"
              className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-white/10 bg-[#0D1117]/80 text-[11px] font-medium text-[#8892A4] hover:text-[#00D4FF] hover:border-[#00D4FF]/40 transition-colors"
            >
              <Command className="w-3 h-3" aria-hidden="true" />
              <span>K</span>
            </button>

            {/* CV Download */}
            <a
              href={profileConfig.assets.cvPdfPath}
              download={profileConfig.assets.cvFileName}
              aria-label={dict.hero.downloadCv}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#00D4FF]/30 bg-[#00D4FF]/[0.06] text-xs font-medium text-[#00D4FF] hover:bg-[#00D4FF]/15 hover:border-[#00D4FF]/60 transition-all duration-200"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{dict.nav.cv}</span>
            </a>

            {/* Contact CTA (Desktop) */}
            <a
              href="#contact"
              onClick={(e) => handleAnchorClick(e, 'contact')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold text-[#080B12] bg-gradient-to-r from-[#00D4FF] to-[#3B82F6] hover:shadow-[0_0_20px_rgba(0,212,255,0.45)] transition-all duration-200"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{dict.nav.contact}</span>
            </a>
          </div>
        </nav>
      </header>

      <CommandPalette
        dict={dict}
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
      />
    </>
  );
}
