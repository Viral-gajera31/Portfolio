'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import {
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import type { Dictionary } from '@/i18n/dictionaries';
import { profileConfig } from '@/data/profile';
import {
  CONTACT_FIELD_MAX,
  CONTACT_LIMITS,
  contactSchema,
  type ContactField,
} from '@/lib/contact-validation';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SocialIcon } from '@/components/ui/SocialIcon';
import { SpotlightCard } from '@/components/ui/SpotlightCard';

interface ContactSectionProps {
  dict: Dictionary;
}

const FIELD_LABELS: Record<string, string> = {
  name: 'Name',
  email: 'Email',
  subject: 'Subject',
  message: 'Message',
};

export function ContactSection({ dict }: ContactSectionProps) {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFieldChange = (field: ContactField, value: string) => {
    const cappedValue = value.slice(0, CONTACT_FIELD_MAX[field]);
    setFormState((s) => ({ ...s, [field]: cappedValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const parsed = contactSchema.safeParse(formState);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || 'form');
        if (!nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setErrors(nextErrors);
      const invalidKeys = Object.keys(nextErrors);
      if (invalidKeys.length === 1) {
        toast.error(nextErrors[invalidKeys[0]]);
      } else {
        const labels = invalidKeys.map((k) => FIELD_LABELS[k] || k).join(', ');
        toast.error(`Please fix: ${labels} — ${nextErrors[invalidKeys[0]]}`);
      }
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });

      const payload = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok || !payload.ok) {
        toast.error(payload.error || dict.contact.form.errorToast);
        return;
      }

      toast.success(dict.contact.form.successToast);
      setFormState({ name: '', email: '', subject: '', message: '', website: '' });
    } catch {
      toast.error(dict.contact.form.errorToast);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 md:py-24 px-4 md:px-8 lg:px-16 relative z-10">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          id="contact-title"
          eyebrow={dict.contact.eyebrow}
          eyebrowIcon={<MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />}
          titlePrefix={dict.contact.titlePrefix}
          titleAccent={dict.contact.titleAccent}
          subtitle={dict.contact.subtitle}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start [perspective:1200px]">
          {/* Left Column: Direct Contact Cards & Availability */}
          <div className="lg:col-span-5 space-y-3.5">
            <a
              href={`mailto:${profileConfig.contact.email}`}
              className="block"
            >
              <SpotlightCard
                enableTilt
                className="glass-card rounded-2xl border border-white/10 p-4 flex items-center gap-3.5 hover:border-[#00D4FF]/35 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl border border-[#00D4FF]/25 bg-[#00D4FF]/[0.07] flex items-center justify-center text-[#00D4FF] shrink-0">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] text-[#8892A4]">{dict.contact.emailLabel}</p>
                  <p className="text-sm font-medium text-[#F0F6FF] truncate">
                    {profileConfig.contact.email}
                  </p>
                </div>
              </SpotlightCard>
            </a>

            <SpotlightCard
              enableTilt
              className="glass-card rounded-2xl border border-white/10 p-4 flex items-center gap-3.5"
            >
              <div className="w-10 h-10 rounded-xl border border-[#38BDF8]/25 bg-[#38BDF8]/[0.07] flex items-center justify-center text-[#38BDF8] shrink-0">
                <Phone className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] text-[#8892A4]">{dict.contact.phoneLabel}</p>
                <p className="text-sm font-medium text-[#F0F6FF] truncate">
                  {profileConfig.contact.phonePlaceholder}
                </p>
              </div>
            </SpotlightCard>

            <SpotlightCard
              enableTilt
              className="glass-card rounded-2xl border border-white/10 p-4 flex items-center gap-3.5"
            >
              <div className="w-10 h-10 rounded-xl border border-[#00D4FF]/25 bg-[#00D4FF]/[0.07] flex items-center justify-center text-[#00D4FF] shrink-0">
                <MapPin className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] text-[#8892A4]">{dict.contact.locationLabel}</p>
                <p className="text-sm font-medium text-[#F0F6FF] truncate">
                  {profileConfig.contact.location}
                </p>
              </div>
            </SpotlightCard>

            {/* Availability Notice Card */}
            <div className="rounded-2xl border border-[#10B981]/25 bg-[#10B981]/[0.04] p-5">
              <p className="flex items-center gap-2 text-xs font-semibold text-[#10B981] mb-2">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{dict.contact.availabilityLabel}</span>
              </p>
              <p className="text-xs text-white/75 leading-relaxed">
                {profileConfig.contact.availabilityNote}
              </p>
            </div>

            {/* Social Profiles */}
            <div className="pt-1">
              <p className="text-xs text-[#8892A4] mb-2.5">{dict.contact.profilesLabel}</p>
              <div className="flex items-center gap-2.5">
                {profileConfig.socials
                  .filter((s) => s.id !== 'email')
                  .map((social) => (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="w-10 h-10 rounded-xl border border-white/10 bg-[#0D1117]/80 flex items-center justify-center text-[#8892A4] hover:text-[#00D4FF] hover:border-[#00D4FF]/40 transition-colors"
                    >
                      <SocialIcon id={social.id} />
                    </a>
                  ))}
              </div>
            </div>
          </div>

          {/* Right Column: Validated Form Card */}
          <div className="lg:col-span-7 glass-card rounded-2xl border border-white/10 p-6 sm:p-8">
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Anti-Spam Honeypot (visually & screen-reader hidden) */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formState.website}
                  onChange={(e) => setFormState((s) => ({ ...s, website: e.target.value }))}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#D1D9E6] mb-1.5"
                  >
                    {dict.contact.form.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    maxLength={CONTACT_LIMITS.nameMax}
                    required
                    placeholder={dict.contact.form.namePlaceholder}
                    value={formState.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={`w-full rounded-xl border bg-[#080B12]/70 px-4 py-2.5 text-sm text-[#F0F6FF] placeholder:text-[#8892A4]/60 focus:outline-none focus:ring-2 focus:ring-[#00D4FF]/50 transition-colors ${
                      errors.name ? 'border-rose-500/70' : 'border-white/10 focus:border-[#00D4FF]/50'
                    }`}
                  />
                  {errors.name && (
                    <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#D1D9E6] mb-1.5"
                  >
                    {dict.contact.form.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    maxLength={CONTACT_LIMITS.emailMax}
                    required
                    placeholder={dict.contact.form.emailPlaceholder}
                    value={formState.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={`w-full rounded-xl border bg-[#080B12]/70 px-4 py-2.5 text-sm text-[#F0F6FF] placeholder:text-[#8892A4]/60 focus:outline-none focus:ring-2 focus:ring-[#00D4FF]/50 transition-colors ${
                      errors.email ? 'border-rose-500/70' : 'border-white/10 focus:border-[#00D4FF]/50'
                    }`}
                  />
                  {errors.email && (
                    <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-[#D1D9E6]"
                  >
                    {dict.contact.form.subjectLabel}
                  </label>
                  <span className="text-[11px] font-mono tabular-nums text-[#8892A4]">
                    {formState.subject.length} / {CONTACT_LIMITS.subjectMax}
                  </span>
                </div>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  maxLength={CONTACT_LIMITS.subjectMax}
                  required
                  placeholder={dict.contact.form.subjectPlaceholder}
                  value={formState.subject}
                  onChange={(e) => handleFieldChange('subject', e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className={`w-full rounded-xl border bg-[#080B12]/70 px-4 py-2.5 text-sm text-[#F0F6FF] placeholder:text-[#8892A4]/60 focus:outline-none focus:ring-2 focus:ring-[#00D4FF]/50 transition-colors ${
                    errors.subject ? 'border-rose-500/70' : 'border-white/10 focus:border-[#00D4FF]/50'
                  }`}
                />
                {errors.subject && (
                  <p id="contact-subject-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#D1D9E6]"
                  >
                    {dict.contact.form.messageLabel}
                  </label>
                  <span className="text-[11px] font-mono tabular-nums text-[#8892A4]">
                    {formState.message.length} / {CONTACT_LIMITS.messageMaxChars}
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  maxLength={CONTACT_LIMITS.messageMaxChars}
                  required
                  placeholder={dict.contact.form.messagePlaceholder}
                  value={formState.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`w-full h-36 max-h-36 overflow-y-auto overscroll-contain resize-none [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.2)_transparent] rounded-xl border bg-[#080B12]/70 px-4 py-3 text-sm text-[#F0F6FF] placeholder:text-[#8892A4]/60 focus:outline-none focus:ring-2 focus:ring-[#00D4FF]/50 transition-colors ${
                    errors.message ? 'border-rose-500/70' : 'border-white/10 focus:border-[#00D4FF]/50'
                  }`}
                />
                {errors.message && (
                  <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-sheen w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm text-[#080B12] bg-gradient-to-r from-[#00D4FF] via-[#38BDF8] to-[#3B82F6] hover:shadow-[0_0_24px_rgba(0,212,255,0.35)] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-300"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>{dict.contact.form.sending}</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>{dict.contact.form.submit}</span>
                  </>
                )}
              </button>

              <p className="text-center text-[11px] text-[#8892A4] pt-1">
                {dict.contact.form.privacyHint}{' '}
                <Link
                  href="/privacy"
                  className="underline hover:text-[#00D4FF] transition-colors"
                >
                  {dict.contact.form.privacyLink}
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
