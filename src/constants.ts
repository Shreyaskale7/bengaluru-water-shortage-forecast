
import { BBMPZone } from './types';

export const ZONES: BBMPZone[] = [
  'East',
  'South',
  'West',
  'Mahadevapura',
  'Bommanahalli',
  'Yelahanka',
  'RR Nagar',
  'Dasarahalli'
];

export const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

// Updated to 2026-2030 for strategic planning (5 years)
export const YEARS = Array.from({ length: 5 }, (_, i) => 2026 + i);

export const ZONE_DESCRIPTIONS: Record<BBMPZone, string> = {
  'East': 'Centrally located, high commercial density.',
  'South': 'Residential hub with older infrastructure.',
  'West': 'Mixed residential and industrial zone.',
  'Mahadevapura': 'IT hub, rapid urbanization, high water stress.',
  'Bommanahalli': 'Industrial and residential, known for water challenges.',
  'Yelahanka': 'Emerging residential area near international airport.',
  'RR Nagar': 'Developing residential zone with green patches.',
  'Dasarahalli': 'Industrial belt with significant labor population.'
};
