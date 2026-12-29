import { BUSINESS } from '@/config/business';
import type { QuoteEnquiryPayload } from '@/types/enquiry';

function encodeWhatsAppText(message: string): string {
  return encodeURIComponent(message.trim());
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeWhatsAppText(message)}`;
}

export function buildGeneralWhatsAppLink(): string {
  return buildWhatsAppLink(
    'Hello Umesh Enterprises,\nI would like to know more about your branding and printing services.'
  );
}

export function buildServiceWhatsAppLink(serviceName: string): string {
  return buildWhatsAppLink(
    `Hello Umesh Enterprises,\nI am interested in your ${serviceName} services.\nPlease share more details and quotation information.`
  );
}

export function buildProjectWhatsAppLink(projectName: string): string {
  return buildWhatsAppLink(
    `Hello Umesh Enterprises,\nI came across ${projectName} on your website.\nI would like to discuss a similar requirement.`
  );
}

export function buildQuoteWhatsAppLink(payload: QuoteEnquiryPayload, serviceLabel: string): string {
  const lines: string[] = [
    'Hello Umesh Enterprises,',
    'I would like to request a quotation with the following details:',
    '',
    `Name: ${payload.fullName}`,
    payload.companyName ? `Company: ${payload.companyName}` : '',
    `Mobile: ${payload.mobileNumber}`,
    payload.email ? `Email: ${payload.email}` : '',
    `City / Location: ${payload.cityLocation}`,
    `Service Required: ${serviceLabel}`,
    `Preferred Contact: ${payload.preferredContactMethod.toUpperCase()}`,
    payload.dimensions ? `Dimensions: ${payload.dimensions}` : '',
    payload.quantity ? `Quantity: ${payload.quantity}` : '',
    payload.preferredCompletionDate ? `Target Date: ${payload.preferredCompletionDate}` : ''
  ];

  if (payload.service === 'signage-solutions') {
    if (payload.signWidth || payload.signHeight) {
      lines.push(
        `Sign Size: ${payload.signWidth || '-'} x ${payload.signHeight || '-'} ${payload.measurementUnit || 'feet'}`
      );
    }
    if (payload.placement) lines.push(`Placement: ${payload.placement}`);
    if (payload.illumination) lines.push(`Illumination: ${payload.illumination}`);
    if (payload.installationRequired) lines.push(`Installation Required: ${payload.installationRequired}`);
  } else if (payload.service === 'printing-solutions') {
    if (payload.finishedSize) lines.push(`Finished Size: ${payload.finishedSize}`);
    if (payload.materialPreference) lines.push(`Material Preference: ${payload.materialPreference}`);
    if (payload.artworkAvailability) lines.push(`Artwork Status: ${payload.artworkAvailability}`);
  } else if (payload.service === 'corporate-branding') {
    if (payload.brandingType) lines.push(`Branding Type: ${payload.brandingType}`);
    if (payload.locationCount) lines.push(`Locations: ${payload.locationCount}`);
    if (payload.surfaceDetails) lines.push(`Surface Details: ${payload.surfaceDetails}`);
  }

  lines.push('', `Requirement Details:\n${payload.projectDescription}`);

  return buildWhatsAppLink(lines.filter(Boolean).join('\n'));
}

export function buildQuoteMailtoLink(payload: QuoteEnquiryPayload, serviceLabel: string): string {
  const subject = encodeURIComponent(`Quotation Request — ${serviceLabel} (${payload.fullName})`);
  const body = encodeURIComponent(
    [
      `Name: ${payload.fullName}`,
      payload.companyName ? `Company: ${payload.companyName}` : '',
      `Mobile: ${payload.mobileNumber}`,
      payload.email ? `Email: ${payload.email}` : '',
      `Location: ${payload.cityLocation}`,
      `Service: ${serviceLabel}`,
      payload.dimensions ? `Dimensions: ${payload.dimensions}` : '',
      payload.quantity ? `Quantity: ${payload.quantity}` : '',
      payload.preferredCompletionDate ? `Preferred Completion: ${payload.preferredCompletionDate}` : '',
      '',
      `Project Description:\n${payload.projectDescription}`
    ]
      .filter(Boolean)
      .join('\n')
  );
  return `mailto:${BUSINESS.email}?subject=${subject}&body=${body}`;
}
