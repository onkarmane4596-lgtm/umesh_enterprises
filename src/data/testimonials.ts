import type { TestimonialItem } from '@/types/business';

/**
 * Client testimonials registry.
 * Policy: Never fabricate reviews or client quotes.
 * Remains hidden until verified testimonials are added with published: true.
 */
export const TESTIMONIALS: TestimonialItem[] = [];

export function getPublishedTestimonials(): TestimonialItem[] {
  return TESTIMONIALS.filter((t) => t.published);
}
