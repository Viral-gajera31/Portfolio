'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  Briefcase,
  CheckCircle2,
  Compass,
  GraduationCap,
  Languages,
  Mail,
  MapPin,
  User,
} from 'lucide-react';
import type { Dictionary } from '@/i18n/dictionaries';
import { languagesConfig } from '@/data/education';
import { profileConfig } from '@/data/profile';
import { ACCENT_STYLES } from '@/styles/tokens';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SpotlightCard } from '@/components/ui/SpotlightCard';

interface AboutSectionProps {
  dict: Dictionary;
}

const EASE_EXPO = [0.22, 1, 0.36, 1] as const;

export function AboutSection({ dict }: AboutSectionProps) {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const auraTopY = useTransform(scrollYProgress, [0, 1], [-40, 50]);
  const auraBottomY = useTransform(scrollYProgress, [0, 1], [50, -45]);

  const quickFacts = [
    {
      key: 'location',
      icon: MapPin,
      tileClass: 'border-[#00D4FF]/25 bg-[#00D4FF]/[0.07] text-[#00D4FF]',
      label: dict.about.labels.location,
      value: profileConfig.contact.location,
      truncate: true,
    },
    {
      key: 'focus',
      icon: Briefcase,
      tileClass: 'border-[#38BDF8]/25 bg-[#38BDF8]/[0.07] text-[#38BDF8]',
      label: dict.about.labels.focus,
      value: 'Web & Software Development',
      truncate: false,
    },
    {
      key: 'education',
      icon: GraduationCap,
      tileClass: 'border-[#6366F1]/25 bg-[#6366F1]/[0.07] text-[#818CF8]',
      label: dict.about.labels.education,
      value: profileConfig.atAGlance.items[1].value,
      truncate: false,
    },
    {
      key: 'email',
      icon: Mail,
      tileClass: 'border-[#00D4FF]/25 bg-[#00D4FF]/[0.07] text-[#00D4FF]',
      label: dict.about.labels.email,
      value: profileConfig.contact.email,
      href: `mailto:${profileConfig.contact.email}`,
      truncate: true,
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative z-10 pt-24 pb-16 md:pt-28 md:pb-24 px-4 md:px-8 lg:px-16 overflow-clip bg-oled-noise"
    >
      {/* Scroll-Linked Ambient Cyber Glows */}
      {!prefersReduced && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <motion.div
            style={{ y: auraTopY }}
            className="absolute top-12 -left-24 w-80 h-80 rounded-full bg-[#00D4FF]/[0.05] blur-[110px]"
          />
          <motion.div
            style={{ y: auraBottomY }}
            className="absolute bottom-12 -right-24 w-96 h-96 rounded-full bg-[#6366F1]/[0.06] blur-[120px]"
          />
        </div>
      )}

      {/* Animated Top Section Separator Beam */}
      <motion.div
        aria-hidden="true"
        initial={prefersReduced ? false : { scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.9, ease: EASE_EXPO }}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-4xl h-px origin-center bg-gradient-to-r from-transparent via-[#00D4FF]/40 to-transparent"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <SectionHeading
          id="about-title"
          eyebrow={dict.about.eyebrow}
          eyebrowIcon={<User className="w-3.5 h-3.5" aria-hidden="true" />}
          titlePrefix={profileConfig.about.headlinePrefix}
          titleAccent={profileConfig.about.headlineAccent}
          subtitle={profileConfig.about.subtitle}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch [perspective:1400px]">
          {/* Row 1 Left (5 cols): Framed Profile Showcase Card */}
          <motion.div
            initial={prefersReduced ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: false, amount: 0.15 }}
            variants={
              prefersReduced
                ? undefined
                : {
                    hidden: { opacity: 0, y: 24, rotateY: 16, rotateX: 10, scale: 0.92 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      rotateY: 0,
                      rotateX: 0,
                      scale: 1,
                      transition: { duration: 0.85, ease: EASE_EXPO },
                    },
                  }
            }
            className="lg:col-span-5 h-full"
          >
            <SpotlightCard
              enableTilt
              spotlightColor="rgba(0, 212, 255, 0.14)"
              className="glass-card h-full flex flex-col justify-center rounded-2xl border border-white/10 p-6 sm:p-7 text-center hover:border-[#00D4FF]/35 transition-colors duration-300"
            >
                {/* Circular Portrait with Portal Iris Reveal & Orbital Halo */}
                <div className="group relative mx-auto mb-5 w-40 h-40 sm:w-44 sm:h-44 flex items-center justify-center [transform:translateZ(26px)]">
                  {/* One-time Cyan Scanner Pulse on Scroll Enter */}
                  {!prefersReduced && (
                    <motion.div
                      aria-hidden="true"
                      variants={{
                        hidden: { scale: 0.78, opacity: 0 },
                        visible: {
                          scale: [0.82, 1.24],
                          opacity: [0, 0.65, 0],
                          transition: { duration: 1.15, delay: 0.15, ease: EASE_EXPO },
                        },
                      }}
                      className="absolute inset-1 rounded-full border border-[#00D4FF]/60 shadow-[0_0_30px_rgba(0,212,255,0.35)]"
                    />
                  )}

                  <motion.div
                    aria-hidden="true"
                    variants={
                      prefersReduced
                        ? undefined
                        : {
                            hidden: { scale: 0.65, rotate: -35, opacity: 0 },
                            visible: {
                              scale: 1,
                              rotate: 0,
                              opacity: 1,
                              transition: { duration: 0.95, ease: EASE_EXPO },
                            },
                          }
                    }
                    className="absolute inset-0"
                  >
                    <div className="w-full h-full rounded-full border border-dashed border-[#00D4FF]/35 animate-orbit-spin" />
                  </motion.div>

                  <motion.div
                    variants={
                      prefersReduced
                        ? undefined
                        : {
                            hidden: { scale: 0.78, rotate: -10, opacity: 0, filter: 'blur(10px)' },
                            visible: {
                              scale: 1,
                              rotate: 0,
                              opacity: 1,
                              filter: 'blur(0px)',
                              transition: { duration: 0.9, delay: 0.08, ease: EASE_EXPO },
                            },
                          }
                    }
                    className="relative w-36 h-36 sm:w-40 sm:h-40 rounded-full p-[3px] bg-[conic-gradient(from_0deg,#00D4FF,#38BDF8,#6366F1,#00D4FF)] shadow-[0_0_32px_rgba(0,212,255,0.28)] group-hover:shadow-[0_0_44px_rgba(0,212,255,0.42)] transition-shadow duration-500"
                  >
                    <div className="relative w-full h-full rounded-full overflow-hidden bg-[#0D1117]">
                      <Image
                        src={profileConfig.assets.avatarImage}
                        alt={`${profileConfig.fullName} portrait placeholder`}
                        fill
                        sizes="160px"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </motion.div>
                </div>

                <motion.div
                  variants={
                    prefersReduced
                      ? undefined
                      : {
                          hidden: { opacity: 0, y: 12, filter: 'blur(6px)' },
                          visible: {
                            opacity: 1,
                            y: 0,
                            filter: 'blur(0px)',
                            transition: { duration: 0.7, delay: 0.2, ease: EASE_EXPO },
                          },
                        }
                  }
                >
                  <h3 className="font-heading text-xl font-bold text-[#F0F6FF]">
                    {profileConfig.fullName}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-[#00D4FF] mt-1.5">
                    {profileConfig.about.designation}
                  </p>
                </motion.div>
              </SpotlightCard>
            </motion.div>

          {/* Row 1 Right (7 cols): Intro Editorial Panel with Glowing Cyber Rail */}
          <motion.div
            initial={prefersReduced ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            className="glass-card lg:col-span-7 h-full flex flex-col justify-center rounded-2xl border border-white/[0.08] p-6 sm:p-7"
          >
              <div className="relative pl-4 sm:pl-5 space-y-4 text-[15px] sm:text-base text-white/80 leading-relaxed">
                <motion.span
                  aria-hidden="true"
                  variants={
                    prefersReduced
                      ? undefined
                      : {
                          hidden: { scaleY: 0, opacity: 0 },
                          visible: {
                            scaleY: 1,
                            opacity: 1,
                            transition: { duration: 0.9, ease: EASE_EXPO },
                          },
                        }
                  }
                  className="absolute left-0 top-1 bottom-1 w-[2px] origin-top rounded-full bg-gradient-to-b from-[#00D4FF] via-[#38BDF8]/65 to-[#6366F1]/30 shadow-[0_0_12px_rgba(0,212,255,0.4)]"
                />
                {profileConfig.about.paragraphs.map((paragraph, idx) => (
                  <motion.p
                    key={idx}
                    className={
                      idx === 0 || idx === profileConfig.about.paragraphs.length - 1
                        ? 'text-[#F0F6FF]/95 font-medium'
                        : undefined
                    }
                    variants={
                      prefersReduced
                        ? undefined
                        : {
                            hidden: { opacity: 0, y: 12 },
                            visible: {
                              opacity: 1,
                              y: 0,
                              transition: {
                                duration: 0.5,
                                delay: 0.04 + idx * 0.07,
                                ease: EASE_EXPO,
                              },
                            },
                          }
                    }
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>
          </motion.div>

          {/* Row 2 Left (5 cols): Quick Facts Card in Balanced 2-Col Subgrid */}
          <motion.div
            initial={prefersReduced ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: false, amount: 0.15 }}
            variants={
              prefersReduced
                ? undefined
                : {
                    hidden: { opacity: 0, y: 24, rotateY: 14, rotateX: 10, scale: 0.92 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      rotateY: 0,
                      rotateX: 0,
                      scale: 1,
                      transition: { duration: 0.85, delay: 0.08, ease: EASE_EXPO },
                    },
                  }
            }
            className="lg:col-span-5 h-full"
          >
            <SpotlightCard
              enableTilt
              spotlightColor="rgba(0, 212, 255, 0.12)"
              className="glass-card h-full flex flex-col justify-center rounded-2xl border border-white/10 p-5 sm:p-6 hover:border-[#00D4FF]/30 transition-colors duration-300"
            >
              <h4 className="text-sm font-semibold text-[#F0F6FF] mb-4">
                {dict.about.quickFactsTitle}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-4">
                {quickFacts.map((fact, idx) => {
                  const Icon = fact.icon;
                  return (
                    <motion.div
                      key={fact.key}
                      variants={
                        prefersReduced
                          ? undefined
                          : {
                              hidden: { opacity: 0, y: 12, filter: 'blur(4px)' },
                              visible: {
                                opacity: 1,
                                y: 0,
                                filter: 'blur(0px)',
                                transition: {
                                  duration: 0.6,
                                  delay: 0.18 + idx * 0.08,
                                  ease: EASE_EXPO,
                                },
                              },
                            }
                      }
                      className="group/fact flex items-center gap-3.5 min-w-0"
                    >
                      <div
                        className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-300 group-hover/fact:scale-110 ${fact.tileClass}`}
                      >
                        <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
                      </div>
                      <div className="min-w-0 space-y-0.5">
                        <p className="text-[11px] leading-tight text-[#8892A4]">{fact.label}</p>
                        {fact.href ? (
                          <a
                            href={fact.href}
                            className="text-xs leading-snug font-medium text-[#F0F6FF] hover:text-[#00D4FF] transition-colors truncate block"
                          >
                            {fact.value}
                          </a>
                        ) : (
                          <p
                            className={`text-xs leading-snug font-medium text-[#F0F6FF] ${
                              fact.truncate ? 'truncate' : ''
                            }`}
                          >
                            {fact.value}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Row 2 Right (7 cols): Current Focus Card */}
          <motion.div
            initial={prefersReduced ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: false, amount: 0.15 }}
            variants={
              prefersReduced
                ? undefined
                : {
                    hidden: { opacity: 0, x: 24, y: 18, rotateY: -14, rotateX: 10, scale: 0.92 },
                    visible: {
                      opacity: 1,
                      x: 0,
                      y: 0,
                      rotateY: 0,
                      rotateX: 0,
                      scale: 1,
                      transition: { duration: 0.85, ease: EASE_EXPO },
                    },
                  }
            }
            className="lg:col-span-7 h-full"
          >
            <SpotlightCard
              enableTilt
              spotlightColor="rgba(16, 185, 129, 0.14)"
              className="h-full flex flex-col justify-center rounded-2xl border border-[#10B981]/25 bg-[#10B981]/[0.04] p-5 sm:p-6 hover:border-[#10B981]/45 transition-colors duration-300"
            >
              <h4 className="flex items-center gap-2 text-sm sm:text-base font-semibold text-[#10B981] mb-3.5">
                <CheckCircle2 className="w-[18px] h-[18px]" aria-hidden="true" />
                <span>{profileConfig.about.availabilityCard.title}</span>
              </h4>
              <ul className="space-y-2.5 text-sm sm:text-[15px] leading-relaxed text-white/80">
                {profileConfig.about.availabilityCard.points.map((point, idx) => (
                  <motion.li
                    key={idx}
                    variants={
                      prefersReduced
                        ? undefined
                        : {
                            hidden: { opacity: 0, x: 14 },
                            visible: {
                              opacity: 1,
                              x: 0,
                              transition: {
                                duration: 0.6,
                                delay: 0.16 + idx * 0.09,
                                ease: EASE_EXPO,
                              },
                            },
                          }
                    }
                    className="flex items-start gap-2.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] mt-2 shrink-0" />
                    <span>{point}</span>
                  </motion.li>
                ))}
              </ul>
            </SpotlightCard>
          </motion.div>

          {/* Row 3 Left (5 cols): Spoken Languages Card */}
          <motion.div
            initial={prefersReduced ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: false, amount: 0.15 }}
            variants={
              prefersReduced
                ? undefined
                : {
                    hidden: { opacity: 0, y: 22, rotateY: 12, rotateX: 12, scale: 0.92 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      rotateY: 0,
                      rotateX: 0,
                      scale: 1,
                      transition: { duration: 0.78, ease: EASE_EXPO },
                    },
                  }
            }
            className="lg:col-span-5 h-full"
          >
            <SpotlightCard
              enableTilt
              spotlightColor="rgba(0, 212, 255, 0.12)"
              className="glass-card h-full flex flex-col justify-center rounded-2xl border border-white/10 p-5 sm:p-6 hover:border-[#00D4FF]/30 transition-colors duration-300"
            >
              <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#F0F6FF] mb-4">
                <Languages className="w-3.5 h-3.5 text-[#00D4FF]" aria-hidden="true" />
                <span>{dict.about.languagesTitle}</span>
              </h4>
              <div className="space-y-3.5">
                {languagesConfig.map((lang) => {
                  const style = ACCENT_STYLES[lang.accent];
                  return (
                    <div key={lang.id}>
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="font-medium text-[#F0F6FF]">{lang.name}</span>
                        <span className="text-[#8892A4]">{lang.level}</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                        <motion.div
                          initial={prefersReduced ? { width: `${lang.percentage}%` } : { width: 0 }}
                          whileInView={{ width: `${lang.percentage}%` }}
                          viewport={{ once: false, amount: 0.2 }}
                          transition={{ duration: 0.7, ease: EASE_EXPO }}
                          className="h-full rounded-full"
                          style={{
                            background: `linear-gradient(90deg, ${style.hex}, #6366F1)`,
                            boxShadow: `0 0 10px rgba(${style.rgb}, 0.45)`,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Row 3 Right (7 cols): Areas of Interest Card */}
          <motion.div
            initial={prefersReduced ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: false, amount: 0.15 }}
            variants={
              prefersReduced
                ? undefined
                : {
                    hidden: { opacity: 0, y: 22, rotateY: -12, rotateX: 12, scale: 0.92 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      rotateY: 0,
                      rotateX: 0,
                      scale: 1,
                      transition: { duration: 0.78, delay: 0.08, ease: EASE_EXPO },
                    },
                  }
            }
            className="lg:col-span-7 h-full"
          >
            <SpotlightCard
              enableTilt
              spotlightColor="rgba(0, 212, 255, 0.12)"
              className="glass-card h-full flex flex-col justify-center rounded-2xl border border-white/10 p-5 sm:p-6 hover:border-[#00D4FF]/30 transition-colors duration-300"
            >
              <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#F0F6FF] mb-4">
                <Compass className="w-3.5 h-3.5 text-[#00D4FF]" aria-hidden="true" />
                <span>{dict.about.areasTitle}</span>
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {profileConfig.about.areasOfInterest.map((interest, idx) => (
                  <motion.span
                    key={interest}
                    variants={
                      prefersReduced
                        ? undefined
                        : {
                            hidden: { opacity: 0, y: 10, scale: 0.9 },
                            visible: {
                              opacity: 1,
                              y: 0,
                              scale: 1,
                              transition: {
                                duration: 0.5,
                                delay: 0.14 + idx * 0.06,
                                ease: EASE_EXPO,
                              },
                            },
                          }
                    }
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[#00D4FF]/20 bg-[#00D4FF]/[0.05] text-xs font-medium text-[#D1D9E6] hover:border-[#00D4FF]/50 hover:bg-[#00D4FF]/[0.1] hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00D4FF] shrink-0" />
                    <span>{interest}</span>
                  </motion.span>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
