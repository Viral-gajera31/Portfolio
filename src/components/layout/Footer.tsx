'use client';

import React from 'react';
import Link from 'next/link';
import {
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import type { Dictionary } from '@/i18n/dictionaries';
import { profileConfig } from '@/data/profile';
import { languagesConfig } from '@/data/education';
import { BrandLogo } from '@/components/ui/BrandLogo';

interface FooterProps {
  dict: Dictionary;
}

export function Footer({ dict }: FooterProps) {
  const navLinks = [
    { id: 'about', label: dict.nav.about },
    { id: 'skills', label: dict.nav.skills },
    { id: 'experience', label: dict.nav.experience },
    { id: 'projects', label: dict.nav.projects },
    { id: 'contact', label: dict.nav.contact },
  ];

  const techCredits = ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS', 'Three.js', 'Framer Motion'];

  return (
    <footer className="relative z-10 overflow-clip bg-[#05070F]/90 backdrop-blur-md pt-16 pb-24 lg:pb-16 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Top Footer Banner CTA Card */}
        <div className="glass-card rounded-2xl border border-white/10 p-7 sm:p-10 text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#10B981]/30 bg-[#10B981]/[0.08] text-[11px] font-medium text-[#34D399] mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
            <span>{profileConfig.availabilityBadge}</span>
          </div>

          <h2 className="text-2xl md:text-4xl font-bold mb-4 leading-tight text-balance text-[#F0F6FF]">
            {dict.footer.bannerTitlePrefix}{' '}
            <span className="gradient-text-primary">{dict.footer.bannerTitleAccent}</span>?
          </h2>

          <p className="text-xs sm:text-sm text-[#8892A4] max-w-xl mx-auto mb-6 leading-relaxed">
            {dict.footer.bannerSubtitle}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-[#080B12] bg-gradient-to-r from-[#00D4FF] to-[#6366F1] hover:shadow-[0_0_24px_rgba(0,212,255,0.4)] transition-all"
            >
              {dict.cta.primaryButton}
            </a>
            <a
              href={profileConfig.assets.cvPdfPath}
              download={profileConfig.assets.cvFileName}
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-[#F0F6FF] border border-white/15 bg-[#0D1117]/80 hover:border-[#00D4FF]/40 transition-colors"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{dict.hero.downloadCv}</span>
            </a>
          </div>
        </div>

        {/* 4-Column Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/[0.06]">
          {/* Col 1: Brand & Contact Info */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <BrandLogo className="w-8 h-8" />
              <span className="font-heading text-base font-bold text-[#F0F6FF]">
                {profileConfig.fullName}
              </span>
            </Link>

            <p className="text-xs text-[#8892A4] leading-relaxed max-w-xs">
              {profileConfig.about.designation}
            </p>

            <div className="space-y-2 text-xs text-[#8892A4]">
              <a
                href={`mailto:${profileConfig.contact.email}`}
                className="flex items-center gap-2 hover:text-[#00D4FF] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#00D4FF]" aria-hidden="true" />
                <span>{profileConfig.contact.email}</span>
              </a>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#00D4FF]" aria-hidden="true" />
                <span>{profileConfig.contact.phonePlaceholder}</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#00D4FF]" aria-hidden="true" />
                <span>{profileConfig.contact.location}</span>
              </p>
            </div>

            <div className="flex items-center gap-2 pt-1">
              {profileConfig.socials.map((social) => {
                const Icon =
                  social.id === 'github'
                    ? Github
                    : social.id === 'linkedin'
                      ? Linkedin
                      : Mail;
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    target={social.id === 'email' ? undefined : '_blank'}
                    rel={social.id === 'email' ? undefined : 'noopener noreferrer'}
                    aria-label={social.label}
                    className="w-8 h-8 rounded-lg border border-white/10 bg-[#0D1117] flex items-center justify-center text-[#8892A4] hover:text-[#00D4FF] hover:border-[#00D4FF]/40 transition-colors"
                  >
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Col 2: Sections */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#00D4FF] mb-4">
              {dict.footer.sectionsTitle}
            </h3>
            <ul className="space-y-2.5 text-xs text-[#8892A4]">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className="hover:text-[#F0F6FF] transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Elsewhere */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#818CF8] mb-4">
              {dict.footer.elsewhereTitle}
            </h3>
            <ul className="space-y-2.5 text-xs text-[#8892A4]">
              {profileConfig.socials.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.href}
                    target={social.id === 'email' ? undefined : '_blank'}
                    rel={social.id === 'email' ? undefined : 'noopener noreferrer'}
                    className="inline-flex items-center gap-1.5 hover:text-[#F0F6FF] transition-colors"
                  >
                    <span>{social.label}</span>
                    {social.id !== 'email' && (
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    )}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={profileConfig.assets.cvPdfPath}
                  download={profileConfig.assets.cvFileName}
                  className="inline-flex items-center gap-1.5 hover:text-[#F0F6FF] transition-colors"
                >
                  <span>{dict.hero.downloadCv}</span>
                  <Download className="w-3 h-3" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Languages & Tech Credits */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#10B981] mb-3.5">
                {dict.footer.languagesTitle}
              </h3>
              <ul className="space-y-1.5 text-xs">
                {languagesConfig.map((lang) => (
                  <li key={lang.id} className="flex items-center justify-between text-[#8892A4]">
                    <span>{lang.name}</span>
                    <span className="text-[#D1D9E6]">{lang.level}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#F59E0B] mb-3">
                {dict.footer.techCreditsTitle}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {techCredits.map((credit) => (
                  <span
                    key={credit}
                    className="px-2.5 py-1 rounded-md border border-white/10 bg-[#0D1117] text-[11px] text-[#D1D9E6]"
                  >
                    {credit}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="pt-7 pb-2 sm:pr-16 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8892A4]">
          <p>
            © {new Date().getFullYear()} <span className="text-[#F0F6FF]">{profileConfig.fullName}</span> ·{' '}
            {profileConfig.contact.location} · {dict.footer.allRightsReserved}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link href="/legal" className="hover:text-[#F0F6FF] transition-colors">
              {dict.footer.legalNotice}
            </Link>
            <Link href="/privacy" className="hover:text-[#F0F6FF] transition-colors">
              {dict.footer.privacyPolicy}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
