import { BUSINESS } from '@/config/business';
import type { BusinessStatistic } from '@/types/business';

/**
 * Dynamically calculates completed years of experience since January 2011.
 */
export function getYearsOfExperience(referenceDate: Date = new Date()): number {
  const est = new Date(BUSINESS.establishedDate);
  let years = referenceDate.getFullYear() - est.getFullYear();
  const monthDiff = referenceDate.getMonth() - est.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && referenceDate.getDate() < est.getDate())) {
    years -= 1;
  }
  return Math.max(1, years);
}

/**
 * Legacy statistics from previous records.
 * Unverified statistics MUST remain verified: false and hidden from public UI
 * until confirmed by the business owner.
 */
export const BUSINESS_STATISTICS: BusinessStatistic[] = [
  {
    id: 'experience-years',
    label: 'Years in Pune Since Jan 2011',
    value: `${getYearsOfExperience()}+`,
    verified: true,
    note: 'Calculated dynamically from January 2011 establishment.'
  },
  {
    id: 'happy-customers',
    label: 'Happy Customers',
    value: '150+',
    verified: false,
    note: 'Legacy unverified metric — hidden until owner confirmation.'
  },
  {
    id: 'completed-projects',
    label: 'Completed Projects',
    value: '100+',
    verified: false,
    note: 'Legacy unverified metric — hidden until owner confirmation.'
  },
  {
    id: 'ongoing-projects',
    label: 'Ongoing Projects',
    value: '10',
    verified: false,
    note: 'Legacy unverified metric — hidden until owner confirmation.'
  }
];

export function getVerifiedStatistics(): BusinessStatistic[] {
  return BUSINESS_STATISTICS.filter((stat) => stat.verified);
}
