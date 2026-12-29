import { describe, expect, it } from 'vitest';
import { getVerifiedStatistics, getYearsOfExperience } from '@/data/statistics';
import { SERVICES, getServiceBySlug } from '@/data/services';
import {
  buildGeneralWhatsAppLink,
  buildProjectWhatsAppLink,
  buildQuoteWhatsAppLink,
  buildServiceWhatsAppLink
} from '@/lib/utils/whatsapp';
import { contactFormSchema, normalizePhoneInput, quoteFormSchema } from '@/lib/validation/enquiry';

describe('Business statistics & heritage rules', () => {
  it('calculates years of experience dynamically from January 2011', () => {
    expect(getYearsOfExperience(new Date('2026-12-29'))).toBe(15);
    expect(getYearsOfExperience(new Date('2027-01-02'))).toBe(16);
  });

  it('keeps unverified legacy metrics hidden until confirmed', () => {
    const verified = getVerifiedStatistics();
    expect(verified.length).toBe(1);
    expect(verified[0]?.id).toBe('experience-years');
  });
});

describe('Service catalog integrity', () => {
  it('exposes all 6 core services with distinct slugs and FAQs', () => {
    expect(SERVICES).toHaveLength(6);
    const slugs = new Set(SERVICES.map((s) => s.slug));
    expect(slugs.size).toBe(6);
    expect(getServiceBySlug('signage-solutions')?.offerings).toContain('3D signage');
    expect(getServiceBySlug('printing-solutions')?.offerings).toContain('UV printing');
  });
});

describe('WhatsApp URL builders', () => {
  it('encodes general, service, project, and quote messages accurately', () => {
    expect(buildGeneralWhatsAppLink()).toContain('https://wa.me/919011339821?text=');
    expect(decodeURIComponent(buildServiceWhatsAppLink('Signage Solutions'))).toContain(
      'Signage Solutions'
    );
    expect(decodeURIComponent(buildProjectWhatsAppLink('Lobby Sign'))).toContain('Lobby Sign');

    const quoteUrl = buildQuoteWhatsAppLink(
      {
        fullName: 'Aarav Kulkarni',
        mobileNumber: '+91 98765 43210',
        cityLocation: 'Pune',
        service: 'signage-solutions',
        projectDescription: '3D backlit reception signage on stone wall',
        preferredContactMethod: 'whatsapp',
        signWidth: '8',
        signHeight: '3',
        measurementUnit: 'feet'
      },
      'Signage Solutions'
    );
    const decoded = decodeURIComponent(quoteUrl);
    expect(decoded).toContain('Aarav Kulkarni');
    expect(decoded).toContain('8 x 3 feet');
  });
});

describe('Enquiry validation schemas', () => {
  it('accepts valid Indian mobile numbers and rejects invalid ones', () => {
    const valid = quoteFormSchema.safeParse({
      fullName: 'Sneha Deshmukh',
      mobileNumber: '9876543210',
      cityLocation: 'Viman Nagar, Pune',
      service: 'printing-solutions',
      projectDescription: 'Need 500 corporate brochures printed in matte finish.',
      preferredContactMethod: 'whatsapp'
    });
    expect(valid.success).toBe(true);

    const invalid = quoteFormSchema.safeParse({
      fullName: 'A',
      mobileNumber: '12345',
      cityLocation: '',
      service: 'printing-solutions',
      projectDescription: 'Short',
      preferredContactMethod: 'whatsapp'
    });
    expect(invalid.success).toBe(false);
  });

  it('normalizes 10-digit Indian numbers with +91 prefix', () => {
    expect(normalizePhoneInput('9011339821')).toBe('+91 90113 39821');
  });

  it('validates contact form payloads', () => {
    const res = contactFormSchema.safeParse({
      fullName: 'Rohan Joshi',
      mobileNumber: '+91 90113 39821',
      subject: 'Office Branding Enquiry',
      message: 'Looking for frosted glass graphics and reception lettering in Pune.',
      preferredContactMethod: 'phone'
    });
    expect(res.success).toBe(true);
  });
});
