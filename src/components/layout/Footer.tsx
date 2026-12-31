'use client';

import React from 'react';
import Link from 'next/link';
import type { Dictionary } from '@/i18n/dictionaries';
import { profileConfig } from '@/data/profile';

interface FooterProps {
  dict: Dictionary;
}

export function Footer({ dict }: FooterProps) {
  return (
    <footer className="relative z-10 overflow-clip bg-[#05070F]/90 backdrop-blur-md pt-7 pb-24 lg:py-7 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Bottom Copyright & Legal Bar */}
        <div className="sm:pr-16 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8892A4]">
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
