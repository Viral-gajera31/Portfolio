import { z } from 'zod';

export const CONTACT_LIMITS = {
  nameMin: 2,
  nameMax: 100,
  emailMax: 150,
  subjectMin: 3,
  subjectMax: 120,
  messageMinChars: 10,
  messageMaxChars: 1000,
} as const;

export type ContactField = 'name' | 'email' | 'subject' | 'message';

export const CONTACT_FIELD_MAX: Record<ContactField, number> = {
  name: CONTACT_LIMITS.nameMax,
  email: CONTACT_LIMITS.emailMax,
  subject: CONTACT_LIMITS.subjectMax,
  message: CONTACT_LIMITS.messageMaxChars,
};

export const contactFieldSchemas = {
  name: z
    .string()
    .max(
      CONTACT_LIMITS.nameMax,
      `Name must be ${CONTACT_LIMITS.nameMax} characters or fewer.`
    )
    .trim()
    .min(1, 'Name is required.')
    .min(
      CONTACT_LIMITS.nameMin,
      `Name must be at least ${CONTACT_LIMITS.nameMin} characters.`
    ),
  email: z
    .string()
    .max(
      CONTACT_LIMITS.emailMax,
      `Email must be ${CONTACT_LIMITS.emailMax} characters or fewer.`
    )
    .trim()
    .min(1, 'Email address is required.')
    .email('Please enter a valid email address.'),
  subject: z
    .string()
    .max(
      CONTACT_LIMITS.subjectMax,
      `Subject must be ${CONTACT_LIMITS.subjectMax} characters or fewer.`
    )
    .trim()
    .min(1, 'Subject is required.')
    .min(
      CONTACT_LIMITS.subjectMin,
      `Subject must be at least ${CONTACT_LIMITS.subjectMin} characters.`
    ),
  message: z
    .string()
    .max(
      CONTACT_LIMITS.messageMaxChars,
      `Message must be ${CONTACT_LIMITS.messageMaxChars} characters or fewer.`
    )
    .trim()
    .min(1, 'Message is required.')
    .min(
      CONTACT_LIMITS.messageMinChars,
      `Message must be at least ${CONTACT_LIMITS.messageMinChars} characters.`
    ),
} as const;

export const contactSchema = z.object({
  ...contactFieldSchemas,
  website: z.string().optional(),
});
