'use client';

import React, { useEffect, useState } from 'react';
import {
  ArrowUp,
  Briefcase,
  Code2,
  FolderGit2,
  Mail,
  User,
} from 'lucide-react';
import type { Dictionary } from '@/i18n/dictionaries';

interface MobileDockProps {
  dict: Dictionary;
  activeSection: string;
}

export function MobileDock({ dict, activeSection }: MobileDockProps) {
  const [showScrollTop, setShowScrollTop] = useState(false);

  const dockItems = [
    { id: 'about', label: dict.nav.about, icon: User },
    { id: 'skills', label: dict.nav.skills, icon: Code2 },
    { id: 'experience', label: dict.nav.dockWork, icon: Briefcase },
    { id: 'projects', label: dict.nav.projects, icon: FolderGit2 },
    { id: 'contact', label: dict.nav.contact, icon: Mail },
  ];

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 450);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    const lenis = (window as unknown as { lenis?: { scrollTo: (el: HTMLElement, opts?: { offset?: number }) => void } }).lenis;
    if (lenis) {
      lenis.scrollTo(target, { offset: -64 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    const lenis = (window as unknown as { lenis?: { scrollTo: (y: number) => void } }).lenis;
    if (lenis) {
      lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Scroll To Top Floating Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label={dict.footer.backToTop}
        className={`fixed right-4 md:right-6 bottom-24 lg:bottom-6 z-40 w-11 h-11 rounded-2xl flex items-center justify-center border border-[#00D4FF]/25 glass-card text-[#00D4FF] transition-all duration-300 hover:-translate-y-1 hover:border-[#00D4FF]/60 hover:shadow-[0_0_20px_rgba(0,212,255,0.3)] ${
          showScrollTop ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-4 h-4" aria-hidden="true" />
      </button>

      {/* Floating Mobile Bottom Navigation Dock (Visible < lg, never a generic hamburger menu) */}
      <nav
        aria-label="Mobile quick navigation"
        className="lg:hidden fixed bottom-3 left-1/2 -translate-x-1/2 z-50 w-[min(calc(100%-20px),412px)] pb-[env(safe-area-inset-bottom)]"
      >
        <div className="glass-dock rounded-[32px] border border-white/10 px-2 py-1.5 flex items-center justify-between">
          {dockItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                aria-label={item.label}
                aria-current={isActive ? 'location' : undefined}
                className={`relative flex flex-col items-center justify-center gap-[2px] w-[54px] h-[54px] rounded-[26px] transition-all duration-200 ${
                  isActive
                    ? 'bg-[#00D4FF]/10 border border-[#00D4FF]/40 text-[#00D4FF] shadow-[0_0_16px_rgba(0,212,255,0.2)]'
                    : 'border border-transparent text-[#8892A4] hover:text-[#F0F6FF]'
                }`}
              >
                <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
                {isActive && (
                  <span className="text-[9px] leading-none font-semibold tracking-tight text-[#00D4FF]">
                    {item.label}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
