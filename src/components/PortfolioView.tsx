'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import type { Dictionary } from '@/i18n/dictionaries';
import { PortfolioProviders } from '@/components/providers/PortfolioProviders';

const HeroParticles = dynamic(
  () => import('@/components/three/HeroParticles').then((m) => m.HeroParticles),
  { ssr: false }
);
import { Header } from '@/components/layout/Header';
import { MobileDock } from '@/components/layout/MobileDock';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { RecruitmentCtaSection } from '@/components/sections/RecruitmentCtaSection';
import { ContactSection } from '@/components/sections/ContactSection';

const OBSERVED_SECTIONS = [
  'hero',
  'about',
  'skills',
  'experience',
  'projects',
  'contact',
];

interface PortfolioViewProps {
  dict: Dictionary;
}

export function PortfolioView({ dict }: PortfolioViewProps) {
  const [activeSection, setActiveSection] = useState<string>('hero');

  useEffect(() => {
    const elements = OBSERVED_SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <PortfolioProviders>
      <div className="relative min-h-screen flex flex-col bg-[#080B12] text-[#F0F6FF]">
        <HeroParticles />
        <Header dict={dict} activeSection={activeSection} />

        <main id="main" className="overflow-x-clip flex-1">
          <HeroSection dict={dict} />
          <AboutSection dict={dict} />
          <SkillsSection dict={dict} />
          <ExperienceSection dict={dict} />
          <ProjectsSection dict={dict} />
          <RecruitmentCtaSection dict={dict} />
          <ContactSection dict={dict} />
        </main>

        <Footer dict={dict} />
        <MobileDock dict={dict} activeSection={activeSection} />
      </div>
    </PortfolioProviders>
  );
}
