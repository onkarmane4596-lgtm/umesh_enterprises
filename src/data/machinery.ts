import type { MachineryItem } from '@/types/business';

/**
 * Configurable workshop machinery registry.
 * Policy: Never fabricate machinery names, brands, or specs.
 * Add verified equipment entries here with published: true once confirmed by the business owner.
 */
export const MACHINERY_ITEMS: MachineryItem[] = [];

export function getPublishedMachinery(): MachineryItem[] {
  return MACHINERY_ITEMS.filter((item) => item.published);
}
