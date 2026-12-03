'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface SectionHeadingProps {
  id?: string;
  eyebrow: string;
  eyebrowIcon?: React.ReactNode;
  titlePrefix: string;
  titleAccent: string;
  subtitle?: string;
  align?: 'center' | 'left';
}

const EASE_EXPO = [0.22, 1, 0.36, 1] as const;

export function SectionHeading({
  id,
  eyebrow,
  eyebrowIcon,
  titlePrefix,
  titleAccent,
  subtitle,
  align = 'center',
}: SectionHeadingProps) {
  const isCentered = align === 'center';
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : 'hidden'}
      whileInView="visible"
      viewport={{ once: false, amount: 0.2 }}
      className={`${isCentered ? 'text-center mb-12 md:mb-16' : 'text-left mb-10 md:mb-12'} [perspective:1000px]`}
    >
      <motion.div
        variants={
          prefersReduced
            ? undefined
            : {
                hidden: { opacity: 0, y: -14, rotateX: -40, scale: 0.88 },
                visible: {
                  opacity: 1,
                  y: 0,
                  rotateX: 0,
                  scale: 1,
                  transition: { duration: 0.65, ease: EASE_EXPO },
                },
              }
        }
        className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#00D4FF]/25 bg-[#00D4FF]/[0.06] text-[11px] font-semibold tracking-[0.14em] uppercase text-[#00D4FF] mb-4 ${
          isCentered ? 'mx-auto' : ''
        }`}
      >
        {eyebrowIcon}
        <span>{eyebrow}</span>
      </motion.div>

      <div className="overflow-hidden [perspective:1000px]">
        <motion.h2
          id={id}
          variants={
            prefersReduced
              ? undefined
              : {
                  hidden: { opacity: 0, y: 32, rotateX: 45, scale: 0.94 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    rotateX: 0,
                    scale: 1,
                    transition: { duration: 0.75, delay: 0.1, ease: EASE_EXPO },
                  },
                }
          }
          style={{ transformOrigin: 'center bottom' }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#F0F6FF] text-balance"
        >
          {titlePrefix}{' '}
          <span className="gradient-text-primary">{titleAccent}</span>
        </motion.h2>
      </div>

      <motion.div
        variants={
          prefersReduced
            ? undefined
            : {
                hidden: { scaleX: 0, opacity: 0 },
                visible: {
                  scaleX: 1,
                  opacity: 1,
                  transition: { duration: 0.85, delay: 0.24, ease: EASE_EXPO },
                },
              }
        }
        className={`mt-4 h-[2px] w-16 rounded-full bg-gradient-to-r from-[#00D4FF] via-[#38BDF8] to-[#6366F1] shadow-[0_0_12px_rgba(0,212,255,0.5)] ${
          isCentered ? 'mx-auto origin-center' : 'origin-left'
        }`}
      />

      {subtitle && (
        <motion.p
          variants={
            prefersReduced
              ? undefined
              : {
                  hidden: { opacity: 0, y: 14, filter: 'blur(6px)' },
                  visible: {
                    opacity: 1,
                    y: 0,
                    filter: 'blur(0px)',
                    transition: { duration: 0.75, delay: 0.32, ease: EASE_EXPO },
                  },
                }
          }
          className={`mt-5 text-sm sm:text-base text-[#8892A4] leading-relaxed max-w-2xl ${
            isCentered ? 'mx-auto' : ''
          }`}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
