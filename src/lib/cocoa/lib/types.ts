export const ITEM_TYPES = ['hotChocolate', 'pastry'] as const;
export type ItemType = (typeof ITEM_TYPES)[number];

export const MILK_TYPES = ['vache', 'vacheSansLactose', 'avoine', 'soja', 'eau'] as const;
export type MilkType = (typeof MILK_TYPES)[number];

export interface Drink {
  id?: string;
  name: string;
  percent?: number | null;
  descriptionEn?: string | null;
  descriptionFr?: string | null;
  venueName?: string | null;
}

export interface Rating {
  id: string;
  drinkName: string;
  venueName?: string;
  itemType: ItemType;
  milk: MilkType;

  // 1-5 stars
  overall: number;
  cocoaIntensity: number;
  sweetBitterBalance: number;
  texture: number;
  complexity?: number;

  notes?: string;
  /** ISO 8601 timestamp */
  createdAt: string;
  locale: string;
}

export interface DrinkAverage {
  drinkName: string;
  overallAvg: number;
}

export interface VenueAverage {
  drinkName: string;
  venueName: string | null;
  overallAvg: number;
}

export function drinkDisplayName(d: Drink): string {
  return d.percent != null ? `${d.name} (${d.percent}%)` : d.name;
}
