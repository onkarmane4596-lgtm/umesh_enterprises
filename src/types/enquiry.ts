import type { ServiceSlug } from './services';

export type ContactMethod = 'whatsapp' | 'phone' | 'email';

export interface QuoteEnquiryPayload {
  fullName: string;
  companyName?: string;
  mobileNumber: string;
  email?: string;
  cityLocation: string;
  service: ServiceSlug | 'general';
  projectDescription: string;
  dimensions?: string;
  quantity?: string;
  preferredCompletionDate?: string;
  preferredContactMethod: ContactMethod;
  // Signage specifics
  signWidth?: string;
  signHeight?: string;
  measurementUnit?: 'feet' | 'inches' | 'mm' | 'cm';
  placement?: 'indoor' | 'outdoor' | 'both';
  illumination?: 'illuminated' | 'non-illuminated' | 'unsure';
  installationRequired?: 'yes' | 'no';
  // Printing specifics
  finishedSize?: string;
  materialPreference?: string;
  artworkAvailability?: 'print-ready' | 'needs-design' | 'unsure';
  // Branding specifics
  brandingType?: string;
  locationCount?: string;
  surfaceDetails?: string;
}

export interface ContactEnquiryPayload {
  fullName: string;
  companyName?: string;
  mobileNumber: string;
  email?: string;
  subject: string;
  message: string;
  preferredContactMethod: ContactMethod;
}
