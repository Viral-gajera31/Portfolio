'use client';

import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { BookOpen, Briefcase, Calendar, ExternalLink, MapPin } from 'lucide-react';
import type { Dictionary } from '@/i18n/dictionaries';
import { experienceConfig } from '@/data/experience';
import { ACCENT_STYLES } from '@/styles/tokens';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SpotlightCard } from '@/components/ui/SpotlightCard';

interface ExperienceSectionProps {
  dict: Dictionary;
}

export function ExperienceSection({ dict }: ExperienceSectionProps) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const smoothScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });
  const scaleY = prefersReduced ? scrollYProgress : smoothScaleY;

  return (
    <section
      id="experience"
      className="relative z-10 py-16 md:py-24 px-4 md:px-8 lg:px-16 overflow-clip"
    >
      {/* Top Section Divider Beam */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-4xl h-px bg-gradient-to-r from-transparent via-[#00D4FF]/30 to-transparent"
      />

      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-24 w-[540px] h-[540px] rounded-full bg-[#6366F1]/[0.06] blur-[120px] animate-aurora-3"
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <SectionHeading
          id="experience-title"
          eyebrow={dict.experience.eyebrow}
          eyebrowIcon={<Briefcase className="w-3.5 h-3.5" aria-hidden="true" />}
          titlePrefix={dict.experience.titlePrefix}
          titleAccent={dict.experience.titleAccent}
          subtitle={dict.experience.subtitle}
        />

        {/* Vertical Timeline Container */}
        <div ref={timelineRef} className="relative mt-10">
          {/* Background Track Rail */}
          <div
            aria-hidden="true"
            className="absolute left-3.5 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-white/[0.08] overflow-hidden"
          >
            {/* Scroll-Linked Glowing Cyan-to-Indigo Beam */}
            <motion.div
              className="w-full h-full origin-top bg-gradient-to-b from-[#00D4FF] via-[#38BDF8] to-[#6366F1] shadow-[0_0_12px_rgba(0,212,255,0.6)]"
              style={{ scaleY }}
            />
            {/* Animated Wire Particle Pulse */}
            <span className="absolute left-1/2 -translate-x-1/2 w-1.5 h-10 rounded-full bg-gradient-to-b from-transparent via-[#00D4FF] to-white shadow-[0_0_14px_#00D4FF] animate-wire-particle" />
          </div>

          <div className="space-y-10 md:space-y-12 [perspective:1200px]">
            {experienceConfig.map((item, idx) => {
              const isLeftDesktop = idx % 2 === 1;
              const style = ACCENT_STYLES[item.accent];

              return (
                <motion.article
                  key={item.id}
                  initial={
                    prefersReduced
                      ? false
                      : {
                          opacity: 0,
                          rotateY: isLeftDesktop ? -16 : 16,
                          rotateX: 14,
                          y: 34,
                          scale: 0.91,
                        }
                  }
                  whileInView={{ opacity: 1, y: 0, rotateX: 0, rotateY: 0, scale: 1 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{ duration: 0.72, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative pl-10 md:pl-0 md:flex ${isLeftDesktop ? 'md:justify-start' : 'md:justify-end'
                    }`}
                >
                  {/* Timeline Node Dot + Ring Pulse */}
                  <div
                    aria-hidden="true"
                    className="absolute left-3.5 md:left-1/2 -translate-x-1/2 top-6 z-10 flex items-center justify-center"
                  >
                    {item.isCurrent && (
                      <span className="absolute w-5 h-5 rounded-full border border-[#00D4FF] animate-ring-pulse" />
                    )}
                    <span
                      className={`w-3.5 h-3.5 rounded-full border-2 border-[#080B12] ${style.dot} shadow-[0_0_12px_rgba(0,212,255,0.65)]`}
                    />
                  </div>

                  {/* Spotlight Experience Card with 3D Interactive Tilt */}
                  <SpotlightCard
                    enableTilt
                    spotlightColor={`rgba(${style.rgb}, 0.14)`}
                    className="w-full md:w-[calc(50%-2rem)] glass-card rounded-2xl border border-white/10 p-5 sm:p-6 hover:border-[#00D4FF]/35 transition-colors duration-300"
                  >
                    {/* Badges Row */}
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      {item.isCurrent && (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#10B981]/15 border border-[#10B981]/35 text-[10px] font-bold tracking-wider uppercase text-[#34D399]">
                          {dict.experience.currentBadge}
                        </span>
                      )}
                      <span className="px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-[11px] font-medium text-[#D1D9E6]">
                        {item.employmentType}
                      </span>
                    </div>

                    {/* Role & Company */}
                    <h3 className="font-heading text-lg font-bold text-[#F0F6FF]">
                      {item.role}
                    </h3>

                    <div className="mt-1 flex items-center gap-1.5 text-sm font-medium text-[#00D4FF]">
                      {item.companyUrl ? (
                        <a
                          href={item.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 hover:underline"
                        >
                          <span>{item.company}</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <span>{item.company}</span>
                      )}
                    </div>

                    {/* Period & Location */}
                    <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#8892A4]">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{item.period}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{item.location}</span>
                      </span>
                    </div>

                    {/* Summary */}
                    <p className="mt-4 text-sm sm:text-[15px] text-white/80 leading-relaxed">
                      {item.summary}
                    </p>

                    {/* Responsibilities / Achievements */}
                    {item.highlights.length > 0 && (
                      <ul className="mt-3.5 space-y-2 text-[13px] sm:text-sm leading-relaxed text-[#D1D9E6]">
                        {item.highlights.map((point, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-2">
                            <span className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${style.dot}`} />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* What I Learned Summary */}
                    {item.learned && (
                      <div className="mt-4 rounded-xl border border-[#00D4FF]/15 bg-[#00D4FF]/[0.04] p-3.5">
                        <h4 className="flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#00D4FF] mb-1.5">
                          <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{item.learned.title}</span>
                        </h4>
                        <p className="text-[13px] sm:text-sm leading-relaxed text-[#D1D9E6]">
                          {item.learned.summary}
                        </p>
                      </div>
                    )}

                    {/* Technology / Topics Tags */}
                    {item.technologies.length > 0 && (
                      <div className="mt-4 pt-4 border-t border-white/[0.06]">
                        {item.technologiesTitle && (
                          <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[#8892A4] mb-2.5">
                            {item.technologiesTitle}
                          </h4>
                        )}
                        <div className="flex flex-wrap gap-1.5">
                          {item.technologies.map((tech) => (
                            <span
                              key={tech}
                              className={`px-2 py-1 rounded-md border ${style.border} ${style.bg} text-[11px] font-medium ${style.text}`}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </SpotlightCard>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
