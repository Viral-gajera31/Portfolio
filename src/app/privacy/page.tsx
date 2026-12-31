import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { dictionary } from '@/i18n/dictionaries';
import { profileConfig } from '@/data/profile';

export default function PrivacyPolicyPage() {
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

        <h1 className="font-heading text-3xl sm:text-4xl font-bold mb-2">
          {dict.legal.privacyTitle}
        </h1>
        <p className="text-xs text-[#8892A4] mb-8">{dict.legal.privacyUpdated}</p>

        <div className="glass-card rounded-2xl border border-white/10 p-6 sm:p-8 space-y-6 text-sm text-white/75 leading-relaxed">
          <section>
            <h2 className="font-heading text-lg font-semibold text-[#F0F6FF] mb-2">
              1. Controller & Jurisdiction
            </h2>
            <p>
              This personal portfolio is operated by <strong>{profileConfig.fullName}</strong> (
              {profileConfig.contact.jurisdiction}). Direct inquiries:{' '}
              <a href={`mailto:${profileConfig.contact.email}`} className="text-[#00D4FF] underline">
                {profileConfig.contact.email}
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-[#F0F6FF] mb-2">
              2. Contact Form Processing
            </h2>
            <p>
              When you submit the contact form, the name, email address, subject, and message you
              provide are validated server-side via Zod and delivered to the site owner&apos;s inbox
              (via Gmail SMTP or Resend) solely to respond to your inquiry. An in-memory IP rate
              limit protects the endpoint from abuse without persistent tracking.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-[#F0F6FF] mb-2">
              3. Cookies & Browser Storage
            </h2>
            <p>
              This application does not deploy advertising, tracking cookies, or persistent user
              profiling.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
