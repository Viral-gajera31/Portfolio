import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { Resend } from 'resend';
import { contactSchema } from '@/lib/contact-validation';

// Simple sliding-window in-memory rate limiter (5 requests per 15 minutes per IP)
const RATE_WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const ipRequests = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      req.headers.get('x-real-ip') ||
      'unknown';

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { ok: false, error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    const body: unknown = await req.json();

    // Honeypot triggered: silently accept without sending email
    if (
      typeof body === 'object' &&
      body !== null &&
      'website' in body &&
      typeof body.website === 'string' &&
      body.website.trim().length > 0
    ) {
      return NextResponse.json({ ok: true });
    }

    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        { ok: false, error: firstIssue?.message || 'Invalid input fields provided.' },
        { status: 400 }
      );
    }

    const { name, email, subject, message } = parsed.data;
    const gmailUser = process.env.GMAIL_USER?.trim();
    const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, '');
    const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || gmailUser;

    // 1. Primary: Gmail SMTP via Nodemailer
    if (
      gmailUser &&
      gmailAppPassword &&
      gmailAppPassword !== 'your_16_char_app_password_here' &&
      toEmail
    ) {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: gmailUser,
          pass: gmailAppPassword,
        },
      });

      const safeName = escapeHtml(name);
      const safeEmail = escapeHtml(email);
      const safeSubject = escapeHtml(subject);
      const safeMessage = escapeHtml(message).replace(/\n/g, '<br />');

      await transporter.sendMail({
        from: `"Portfolio Contact" <${gmailUser}>`,
        to: toEmail,
        replyTo: email,
        subject: `[Portfolio] ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        html: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111827;">
            <h2 style="margin-bottom: 12px; color: #0284c7;">New Portfolio Inquiry</h2>
            <p><strong>Name:</strong> ${safeName}</p>
            <p><strong>Email:</strong> ${safeEmail}</p>
            <p><strong>Subject:</strong> ${safeSubject}</p>
            <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 16px 0;" />
            <p style="white-space: pre-wrap;">${safeMessage}</p>
          </div>
        `,
      });

      return NextResponse.json({ ok: true });
    }

    // 2. Fallback: Resend API if configured
    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();
    if (resendApiKey && fromEmail && toEmail) {
      const resend = new Resend(resendApiKey);
      const { error } = await resend.emails.send({
        from: fromEmail,
        to: toEmail,
        replyTo: email,
        subject: `[Portfolio] ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      });

      if (error) {
        return NextResponse.json(
          { ok: false, error: 'Failed to deliver email via Resend.' },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true });
    }

    console.warn(
      'Contact API: Email service not configured. Set GMAIL_USER & GMAIL_APP_PASSWORD in .env.local.'
    );
    return NextResponse.json(
      {
        ok: false,
        error:
          'Direct email delivery is not configured on this server yet. Please email gajeraviral1223@gmail.com directly.',
      },
      { status: 503 }
    );
  } catch (err) {
    console.error('Contact email error:', err);
    return NextResponse.json(
      { ok: false, error: 'Failed to send email. Please check SMTP credentials or try again later.' },
      { status: 500 }
    );
  }
}
