import { z } from 'zod';

const cleanPhone = (val: string) => val.replace(/[\s()-]/g, '');
const phoneRegex = /^(?:\+?91)?[6-9]\d{9}$|^\+[1-9]\d{6,14}$/;

export const quoteFormSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.'),
  companyName: z.string().trim().optional(),
  mobileNumber: z
    .string()
    .trim()
    .refine(
      (val) => phoneRegex.test(cleanPhone(val)),
      'Enter a valid 10-digit Indian mobile number or international number with + country code.'
    ),
  email: z.email('Enter a valid email address.').optional().or(z.literal('')),
  cityLocation: z.string().trim().min(2, 'Enter the city or Pune area for this project.'),
  service: z.enum([
    'corporate-branding',
    'signage-solutions',
    'printing-solutions',
    'graphic-design',
    'routing-laser-cutting',
    'installation',
    'general'
  ]),
  projectDescription: z
    .string()
    .trim()
    .min(10, 'Please share a brief description (at least 10 characters) of your requirement.'),
  dimensions: z.string().trim().optional(),
  quantity: z.string().trim().optional(),
  preferredCompletionDate: z.string().trim().optional(),
  preferredContactMethod: z.enum(['whatsapp', 'phone', 'email']),
  // Signage specifics
  signWidth: z.string().trim().optional(),
  signHeight: z.string().trim().optional(),
  measurementUnit: z.enum(['feet', 'inches', 'mm', 'cm']).optional(),
  placement: z.enum(['indoor', 'outdoor', 'both']).optional(),
  illumination: z.enum(['illuminated', 'non-illuminated', 'unsure']).optional(),
  installationRequired: z.enum(['yes', 'no']).optional(),
  // Printing specifics
  finishedSize: z.string().trim().optional(),
  materialPreference: z.string().trim().optional(),
  artworkAvailability: z.enum(['print-ready', 'needs-design', 'unsure']).optional(),
  // Branding specifics
  brandingType: z.string().trim().optional(),
  locationCount: z.string().trim().optional(),
  surfaceDetails: z.string().trim().optional()
}).refine(data => data.preferredContactMethod !== 'email' || !!data.email, {
  path: ['email'], message: 'Enter an email address if you prefer an email reply.'
});

export type QuoteFormValues = z.infer<typeof quoteFormSchema>;

export const contactFormSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your name.'),
  companyName: z.string().trim().optional(),
  mobileNumber: z
    .string()
    .trim()
    .refine(
      (val) => phoneRegex.test(cleanPhone(val)),
      'Enter a valid 10-digit Indian mobile number or international number with + country code.'
    ),
  email: z.email('Enter a valid email address.').optional().or(z.literal('')),
  subject: z.string().trim().min(3, 'Enter a brief subject.'),
  message: z.string().trim().min(10, 'Enter at least 10 characters about your enquiry.'),
  preferredContactMethod: z.enum(['whatsapp', 'phone', 'email'])
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

/**
 * Formats Indian 10-digit numbers cleanly while preserving international prefixes.
 */
export function normalizePhoneInput(raw: string): string {
  const cleaned = raw.replace(/[^\d+]/g, '');
  if (cleaned.startsWith('+')) return cleaned;
  if (cleaned.length === 10 && /^[6-9]/.test(cleaned)) {
    return `+91 ${cleaned.slice(0, 5)} ${cleaned.slice(5)}`;
  }
  return raw;
}
