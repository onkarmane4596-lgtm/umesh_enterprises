import type { ClientItem } from '@/types/business';

/**
 * Client logo registry.
 * Automatically augmented by public/uploads/clients/ during assets:sync when real client assets exist.
 * Policy: Never populate with fabricated or placeholder multinational logos.
 */
export const MANUAL_CLIENTS: ClientItem[] = [];
