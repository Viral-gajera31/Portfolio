import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { dictionary } from '@/i18n/dictionaries';
import { profileConfig } from '@/data/profile';

export default function LegalNoticePage() {
  const dict = dictionary;

  return (
    <main className="min-h-screen bg-[#080B12] text-[#F0F6FF] py-16 px-4 sm:px-8">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#00D4FF] hover:underline mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{dict.legal.backHome}</span>
        </Link>

        <h1 className="font-heading text-3xl sm:text-4xl font-bold mb-8">
          {dict.legal.imprintTitle}
        </h1>

        <div className="glass-card rounded-2xl border border-white/10 p-6 sm:p-8 space-y-4 text-sm text-white/75 leading-relaxed">
          <p>
            <strong className="text-[#F0F6FF]">Owner:</strong> {profileConfig.fullName}
          </p>
          <p>
            <strong className="text-[#F0F6FF]">Location / Jurisdiction:</strong>{' '}
            {profileConfig.contact.location} ({profileConfig.contact.jurisdiction})
          </p>
          <p>
            <strong className="text-[#F0F6FF]">Email:</strong>{' '}
            <a href={`mailto:${profileConfig.contact.email}`} className="text-[#00D4FF] underline">
              {profileConfig.contact.email}
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}
