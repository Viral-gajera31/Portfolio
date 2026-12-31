'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { toast } from 'sonner';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Code2,
  Copy,
  Download,
  GraduationCap,
  MapPin,
} from 'lucide-react';
import type { Dictionary } from '@/i18n/dictionaries';
import { profileConfig } from '@/data/profile';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { ProfileAvatar3D } from '@/components/ui/ProfileAvatar3D';
import { SocialIcon } from '@/components/ui/SocialIcon';

interface HeroSectionProps {
  dict: Dictionary;
}

const EASE_EXPO = [0.22, 1, 0.36, 1] as const;

export function HeroSection({ dict }: HeroSectionProps) {
  const roles = profileConfig.roles;
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState(roles[0] || '');
  const [isDeleting, setIsDeleting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [heroHeight, setHeroHeight] = useState(800);
  const [isDesktop, setIsDesktop] = useState(false);
  const prefersReduced = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const syncDesktop = () => setIsDesktop(mq.matches);
    syncDesktop();
    mq.addEventListener('change', syncDesktop);
    return () => mq.removeEventListener('change', syncDesktop);
  }, []);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const updateHeight = () => {
      if (el.offsetHeight > 0) setHeroHeight(el.offsetHeight);
    };
    updateHeight();
    const ro = new ResizeObserver(updateHeight);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { scrollY } = useScroll();

  const contentOpacity = useTransform(scrollY, [0, heroHeight * 0.1, heroHeight * 0.72], [1, 0.96, 0.04]);
  const contentY = useTransform(scrollY, [0, heroHeight * 0.85], [0, -100]);
  const contentScale = useTransform(scrollY, [0, heroHeight * 0.85], [1, 0.88]);
  const contentRotateX = useTransform(scrollY, [0, heroHeight * 0.85], [0, 14]);
  const bgOpacity = useTransform(scrollY, [0, heroHeight * 0.2, heroHeight * 0.88], [1, 0.92, 0.15]);
  const bgScale = useTransform(scrollY, [0, heroHeight], [1, 1.08]);
  const scrollHintOpacity = useTransform(scrollY, [0, heroHeight * 0.18], [1, 0]);

  // Typewriter effect respecting prefers-reduced-motion
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDisplayText(roles[0] || '');
      return;
    }

    const currentFull = roles[roleIndex % roles.length] || '';
    const speed = isDeleting ? 38 : 72;

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentFull.length) {
          setDisplayText(currentFull.slice(0, displayText.length + 1));
        } else {
          window.setTimeout(() => setIsDeleting(true), 1400);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(currentFull.slice(0, displayText.length - 1));
        } else {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, speed);

    return () => window.clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex, roles]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;
    const lenis = (window as unknown as { lenis?: { scrollTo: (el: HTMLElement, opts?: { offset?: number }) => void } }).lenis;
    if (lenis) {
      lenis.scrollTo(target, { offset: -64 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileConfig.contact.email);
      setCopiedEmail(true);
      toast.success(`Copied to clipboard: ${profileConfig.contact.email}`);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      toast.info(profileConfig.contact.email);
    }
  };

  const glanceIcons = {
    location: MapPin,
    education: GraduationCap,
    briefcase: Code2,
  };

  const firstNameLetters = profileConfig.firstName.split('');
  const lastNameLetters = profileConfig.lastName.split('');

  return (
    <section
      ref={heroRef}
      id="hero"
      aria-label={profileConfig.fullName}
      className="relative min-h-screen min-h-svh flex flex-col justify-center overflow-clip pt-20 pb-24 lg:pb-16"
    >
      {/* Background Layer: Backdrop SVG + Spatial Cyber-Horizon + Radial Aurora */}
      <motion.div
        aria-hidden="true"
        style={prefersReduced || !isDesktop ? undefined : { opacity: bgOpacity, scale: bgScale }}
        className="absolute inset-0 z-0 overflow-hidden will-change-transform [mask-image:linear-gradient(to_bottom,black_0%,black_78%,transparent_100%)]"
      >
        <Image
          src={profileConfig.assets.heroBackground}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-50"
        />
        {/* 3D Perspective Cyber-Horizon Floor */}
        <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[160vw] h-[52vh] bg-cyber-horizon opacity-45 [mask-image:linear-gradient(to_bottom,transparent_0%,black_45%,transparent_100%)]" />

        {/* Ambient Cyan & Indigo Depth Glows */}
        <div className="absolute -top-24 left-[12%] w-[420px] h-[420px] rounded-full bg-[#00D4FF]/[0.1] blur-[120px] animate-aurora-1" />
        <div className="absolute bottom-12 right-[10%] w-[460px] h-[460px] rounded-full bg-[#6366F1]/[0.12] blur-[130px] animate-aurora-2" />

        {/* Landing Flashy Shockwave & Horizon Laser Flare */}
        {!prefersReduced && (
          <>
            <motion.div
              initial={{ scale: 0.3, opacity: 0.7 }}
              animate={{ scale: 2.35, opacity: 0 }}
              transition={{ duration: 2.1, ease: EASE_EXPO }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full border border-[#00D4FF]/40 shadow-[0_0_80px_rgba(0,212,255,0.28)]"
            />
            <motion.div
              initial={{ x: '-100%', opacity: 0 }}
              animate={{ x: '130%', opacity: [0, 0.95, 0] }}
              transition={{ duration: 1.85, ease: EASE_EXPO, delay: 0.15 }}
              className="absolute top-[46%] left-0 w-2/3 h-[2px] bg-gradient-to-r from-transparent via-[#00D4FF] to-transparent shadow-[0_0_24px_#00D4FF]"
            />
          </>
        )}

        {/* Deep dark gradient & radial vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, rgba(8, 11, 18, 0.88) 0%, rgba(8, 11, 18, 0.72) 50%, rgba(8, 11, 18, 0.9) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(rgba(0, 0, 0, 0) 40%, rgba(8, 11, 18, 0.8) 100%)',
          }}
        />
      </motion.div>

      {/* Main Content Container */}
      <motion.div
        style={
          prefersReduced || !isDesktop
            ? undefined
            : {
              opacity: contentOpacity,
              y: contentY,
              scale: contentScale,
              rotateX: contentRotateX,
              transformPerspective: 1100,
            }
        }
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-8 w-full py-8 will-change-transform"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
          {/* Left Hero Column — Choreographed Kinetic Landing */}
          <div className="lg:col-span-6 flex flex-col items-start">
            {/* 1. Availability Badge Spring Pop */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.86, y: -10, filter: 'blur(6px)' }}
              animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.75, delay: 0.12, ease: EASE_EXPO }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#10B981]/35 bg-[#10B981]/[0.08] text-xs font-medium text-[#34D399] mb-6 shadow-[0_0_20px_rgba(16,185,129,0.16)]"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981] shadow-[0_0_8px_#10B981]" />
              </span>
              <span>{profileConfig.availabilityBadge}</span>
            </motion.div>

            {/* 2. Greeting Masked Reveal */}
            <div className="overflow-hidden mb-2">
              <motion.p
                initial={prefersReduced ? false : { y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.3, ease: EASE_EXPO }}
                className="text-base sm:text-lg text-[#8892A4] font-medium"
              >
                {profileConfig.greeting}
              </motion.p>
            </div>

            {/* 3. Kinetic Character-by-Character 3D Name Reveal */}
            <h1
              aria-label={profileConfig.fullName}
              className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-[84px] font-bold leading-[1.02] tracking-tight text-[#F0F6FF] [perspective:800px]"
            >
              <span className="inline-flex flex-wrap">
                {firstNameLetters.map((char, idx) => (
                  <motion.span
                    key={`fn-${idx}`}
                    initial={
                      prefersReduced
                        ? false
                        : { opacity: 0, y: 38, rotateX: 42, filter: 'blur(8px)' }
                    }
                    animate={{ opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)' }}
                    transition={{
                      duration: 0.85,
                      delay: 0.42 + idx * 0.065,
                      ease: EASE_EXPO,
                    }}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                ))}
              </span>{' '}
              <span className="inline-flex flex-wrap">
                {lastNameLetters.map((char, idx) => (
                  <motion.span
                    key={`ln-${idx}`}
                    initial={
                      prefersReduced
                        ? false
                        : { opacity: 0, y: 42, rotateX: 45, filter: 'blur(10px)' }
                    }
                    animate={{ opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)' }}
                    transition={{
                      duration: 0.9,
                      delay: 0.78 + idx * 0.065,
                      ease: EASE_EXPO,
                    }}
                    className="inline-block gradient-text-shimmer animate-text-shimmer"
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
            </h1>

            {/* 4. Glowing Laser Underline Draw */}
            <motion.div
              aria-hidden="true"
              initial={prefersReduced ? false : { scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.95, delay: 1.15, ease: EASE_EXPO }}
              className="mt-5 mb-6 h-[3px] w-28 origin-left rounded-full bg-gradient-to-r from-[#00D4FF] via-[#38BDF8] to-[#6366F1] shadow-[0_0_16px_rgba(0,212,255,0.65)]"
            />

            {/* 5. Animated Role Typewriter */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.75, delay: 1.25, ease: EASE_EXPO }}
              className="min-h-[34px] flex items-center mb-4"
            >
              <p className="font-heading text-xl sm:text-2xl font-semibold text-[#F0F6FF]">
                {displayText}
                <span aria-hidden="true" className="typewriter-cursor" />
              </p>
            </motion.div>

            {/* 6. Introduction Summary */}
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 16, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.8, delay: 1.42, ease: EASE_EXPO }}
              className="text-sm sm:text-base text-white/75 leading-relaxed max-w-2xl mb-8"
            >
              {profileConfig.heroSummary}
            </motion.p>

            {/* 7. Primary & Secondary CTAs Spring Pop */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.75, delay: 1.62, ease: EASE_EXPO }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto mb-8"
            >
              <motion.a
                href="#projects"
                onClick={(e) => scrollToSection(e, 'projects')}
                whileHover={prefersReduced ? undefined : { scale: 1.04, y: -3, rotateX: 8 }}
                whileTap={prefersReduced ? undefined : { scale: 0.95, y: 1, rotateX: -6 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                className="btn-sheen inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-[#080B12] bg-gradient-to-r from-[#00D4FF] via-[#38BDF8] to-[#6366F1] hover:shadow-[0_12px_32px_rgba(0,212,255,0.45)] transition-shadow duration-300 [transform-style:preserve-3d]"
              >
                <span>{dict.hero.viewProjects}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </motion.a>

              <motion.a
                href={profileConfig.assets.cvPdfPath}
                download={profileConfig.assets.cvFileName}
                whileHover={prefersReduced ? undefined : { scale: 1.04, y: -3, rotateX: 8 }}
                whileTap={prefersReduced ? undefined : { scale: 0.95, y: 1, rotateX: -6 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-[#00D4FF] border border-[#00D4FF]/35 bg-[#0D1117]/65 backdrop-blur-md hover:bg-[#00D4FF]/10 hover:border-[#00D4FF]/70 hover:shadow-[0_12px_28px_rgba(0,212,255,0.2)] transition-colors duration-300 [transform-style:preserve-3d]"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>{dict.hero.downloadCv}</span>
              </motion.a>
            </motion.div>

            {/* 8. Social Links & Copyable Email Cascade */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.82, ease: EASE_EXPO }}
              className="flex flex-wrap items-center gap-3"
            >
              {profileConfig.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target={social.id === 'email' ? undefined : '_blank'}
                  rel={social.id === 'email' ? undefined : 'noopener noreferrer'}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-xl border border-white/10 bg-[#0D1117]/80 flex items-center justify-center text-[#8892A4] hover:text-[#00D4FF] hover:border-[#00D4FF]/45 hover:-translate-y-0.5 hover:shadow-[0_0_14px_rgba(0,212,255,0.22)] transition-all duration-200"
                >
                  <SocialIcon id={social.id} />
                </a>
              ))}

              <span aria-hidden="true" className="hidden sm:block h-px w-8 bg-white/15 ml-1" />

              <button
                type="button"
                onClick={() => void handleCopyEmail()}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs text-[#8892A4] hover:text-[#00D4FF] hover:bg-white/[0.04] transition-colors"
                title="Copy email"
              >
                <span>{profileConfig.contact.email}</span>
                {copiedEmail ? (
                  <Check className="w-3.5 h-3.5 text-[#10B981]" aria-hidden="true" />
                ) : (
                  <Copy className="w-3 h-3 opacity-70" aria-hidden="true" />
                )}
              </button>
            </motion.div>
          </div>

          {/* Right Hero Column: Enlarged 3D Video Avatar Circle + Designation + Compact AT A GLANCE */}
          <motion.div
            initial={
              prefersReduced
                ? false
                : { opacity: 0, scale: 0.92, y: 24, filter: 'blur(8px)' }
            }
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1.05, delay: 0.55, ease: EASE_EXPO }}
            className="lg:col-span-6 flex flex-col gap-5 [perspective:1200px]"
          >
            <div className="flex flex-col items-center">
              <ProfileAvatar3D
                src={profileConfig.assets.avatarImage}
                name={profileConfig.fullName}
                size="hero"
              />
            </div>

            <motion.div
              initial={
                prefersReduced
                  ? false
                  : { opacity: 0, y: 20, scale: 0.96, rotateX: 8 }
              }
              whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.7, ease: EASE_EXPO }}
            >
              <SpotlightCard
                enableTilt
                spotlightColor="rgba(0, 212, 255, 0.14)"
                className="relative rounded-2xl border border-white/10 bg-[rgba(11,15,22,0.92)] backdrop-blur-xl px-5 py-4 shadow-[0_16px_48px_rgba(0,0,0,0.45)]"
              >
                {/* Holographic Scanline Sweep on View */}
                {!prefersReduced && (
                  <motion.div
                    aria-hidden="true"
                    initial={{ top: '0%', opacity: 0.75 }}
                    whileInView={{ top: '100%', opacity: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 1.3, delay: 0.2, ease: 'easeInOut' }}
                    className="pointer-events-none absolute left-0 right-0 h-10 z-20 bg-gradient-to-b from-transparent via-[#00D4FF]/15 to-transparent"
                  />
                )}

                <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#00D4FF] mb-3">
                  {profileConfig.atAGlance.title}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  {profileConfig.atAGlance.items.map((item, idx) => {
                    const Icon = glanceIcons[item.icon];
                    return (
                      <motion.div
                        key={item.label}
                        initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{
                          duration: 0.5,
                          delay: 0.12 + idx * 0.09,
                          ease: EASE_EXPO,
                        }}
                        className="flex items-start gap-2.5 group"
                      >
                        <div className="w-8 h-8 rounded-lg border border-[#00D4FF]/25 bg-[#00D4FF]/[0.07] flex items-center justify-center shrink-0 text-[#00D4FF] group-hover:border-[#00D4FF]/60 group-hover:shadow-[0_0_12px_rgba(0,212,255,0.25)] transition-all">
                          <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[10px] text-[#8892A4] font-medium">
                            {item.label}
                          </p>
                          <p className="text-xs font-medium text-[#F0F6FF] leading-snug">
                            {item.value}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                <div className="mt-3 pt-2.5 border-t border-white/10">
                  <p className="text-[11px] text-[#8892A4] leading-relaxed">
                    {profileConfig.atAGlance.footnote}
                  </p>
                </div>
              </SpotlightCard>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Scroll Indicator */}
      <motion.div
        style={prefersReduced ? undefined : { opacity: scrollHintOpacity }}
        className="hidden sm:block absolute bottom-6 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.a
          href="#about"
          onClick={(e) => scrollToSection(e, 'about')}
          aria-label="Scroll to about section"
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 2.0, ease: EASE_EXPO }}
          className="flex flex-col items-center gap-2 text-[10px] tracking-[0.25em] text-[#8892A4] hover:text-[#00D4FF] transition-colors"
        >
          <span>{dict.hero.scroll}</span>
          <span className="w-px h-6 bg-gradient-to-b from-[#00D4FF] to-transparent" />
          <ChevronDown className="w-3.5 h-3.5 text-[#00D4FF] animate-bounce" aria-hidden="true" />
        </motion.a>
      </motion.div>
    </section>
  );
}
