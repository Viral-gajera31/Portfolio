'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { ArrowRight, Download } from 'lucide-react';
import type { Dictionary } from '@/i18n/dictionaries';
import { profileConfig } from '@/data/profile';
import { SpotlightCard } from '@/components/ui/SpotlightCard';

const ThreeOrb = dynamic(
  () => import('@/components/three/ThreeOrb').then((m) => m.ThreeOrb),
  { ssr: false }
);

interface RecruitmentCtaSectionProps {
  dict: Dictionary;
}

export function RecruitmentCtaSection({ dict }: RecruitmentCtaSectionProps) {
  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById('contact');
    if (!target) return;
    const lenis = (window as unknown as { lenis?: { scrollTo: (el: HTMLElement, opts?: { offset?: number }) => void } }).lenis;
    if (lenis) {
      lenis.scrollTo(target, { offset: -64 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="opportunities" className="relative z-10 py-12 md:py-20 px-4 md:px-8 lg:px-16 overflow-clip">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
          {/* Left Opportunity Split */}
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#00D4FF]">
              {dict.cta.eyebrow}
            </p>
            <h2
              id="cta-title"
              className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3 leading-tight text-balance text-[#F0F6FF]"
            >
              {dict.cta.titlePrefix}{' '}
              <span className="gradient-text-primary">{dict.cta.titleAccent}</span>?
            </h2>

            <p className="mt-4 text-sm sm:text-base text-white/75 leading-relaxed max-w-xl">
              {dict.cta.description}
            </p>

            {/* 2x2 Stats Cards with 3D Interactive Tilt */}
            <div className="grid grid-cols-2 gap-3.5 mt-7 max-w-lg [perspective:900px]">
              {profileConfig.about.stats.map((stat, idx) => (
                <SpotlightCard
                  key={idx}
                  enableTilt
                  className="glass-card rounded-xl border border-white/10 p-4 hover:border-[#00D4FF]/35 transition-colors"
                >
                  <div className="font-heading text-xl font-bold text-[#00D4FF]">
                    {stat.value}
                  </div>
                  <div className="text-xs text-[#8892A4] mt-1">{stat.label}</div>
                </SpotlightCard>
              ))}
            </div>

            <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href="#contact"
                onClick={scrollToContact}
                className="btn-sheen inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-[#080B12] bg-gradient-to-r from-[#00D4FF] to-[#6366F1] hover:shadow-[0_0_28px_rgba(0,212,255,0.45)] hover:-translate-y-0.5 transition-all duration-300"
              >
                <span>{dict.cta.primaryButton}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={profileConfig.assets.cvPdfPath}
                download={profileConfig.assets.cvFileName}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-[#F0F6FF] border border-white/15 bg-[#0D1117]/75 hover:border-[#00D4FF]/45 transition-all duration-300"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>{dict.cta.secondaryButton}</span>
              </a>
            </div>
          </div>

          {/* Right Three.js Interactive Geometric Orb */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <ThreeOrb />
          </div>
        </div>
      </div>
    </section>
  );
}
