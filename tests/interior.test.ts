import { describe, expect, it } from 'vitest';
import { quoteFormSchema } from '@/lib/validation/enquiry';
import { buildQuoteMailtoLink, buildQuoteWhatsAppLink } from '@/lib/utils/whatsapp';
import { INDUSTRIES } from '@/data/industries';
import { SERVICES } from '@/data/services';
import { getPortfolioShowcase } from '@/lib/content/repository';

const base = {
  fullName: 'Test Customer', mobileNumber: '9876543210', cityLocation: 'Pune',
  service: 'signage-solutions', projectDescription: 'Wall logo & sign 20% larger',
  preferredContactMethod: 'whatsapp', signWidth:'4', signHeight:'8', measurementUnit:'feet',
  finishedSize:'A5', materialPreference:'Matte', brandingType:'Fleet'
} as const;

describe('Interior page journeys', () => {
  it.each(SERVICES)('keeps $name details identical for WhatsApp and email', service => {
    const data = quoteFormSchema.parse({...base,service:service.slug});
    const mail = new URL(buildQuoteMailtoLink(data,service.name));
    const chat = new URL(buildQuoteWhatsAppLink(data,service.name));
    const body = mail.searchParams.get('body');
    expect(body).toEqual(chat.searchParams.get('text'));
    expect(body).toContain(base.projectDescription);
    expect(body).toContain(service.name);
    expect(body?.includes('4 x 8 feet')).toBe(service.slug === 'signage-solutions');
    expect(body?.includes('A5')).toBe(service.slug === 'printing-solutions');
    expect(body?.includes('Fleet')).toBe(service.slug === 'corporate-branding');
  });

  it('requires a reply address only for an email response', () => {
    expect(quoteFormSchema.safeParse(base).success).toBe(true);
    const emailReply = {...base, preferredContactMethod:'email'};
    expect(quoteFormSchema.safeParse(emailReply).success).toBe(false);
    expect(quoteFormSchema.safeParse({...emailReply,email:'test@example.com'}).success).toBe(true);
  });

  it('resolves every industry recommendation to a real service page', () => {
    for (const sector of INDUSTRIES) for (const name of sector.recommendedServices) {
      expect(SERVICES.some(s => s.name === name)).toBe(true);
    }
  });

  it('keeps concept artwork separate from uploaded pictures', () => {
    const portfolio = getPortfolioShowcase();
    expect(portfolio.images.every(img => !!img.isConceptVisual !== portfolio.isRealWorkAvailable)).toBe(true);
  });
});
