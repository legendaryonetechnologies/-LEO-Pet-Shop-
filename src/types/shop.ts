export type PetFilter = 'all' | 'dog' | 'cat' | 'small-pet';

export type CategoryFilter =
  | 'all'
  | 'food'
  | 'toys'
  | 'bedding'
  | 'essentials';

export interface CatalogItem {
  id: string;
  name: string;
  category: Exclude<CategoryFilter, 'all'>;
  categoryLabel: string;
  pets: Exclude<PetFilter, 'all'>[];
  petLabel: string;
  illustrativePriceInr: string;
  summary: string;
  labelNote: string;
  sizeOrFormat: string;
  image: string;
  imageAlt: string;
  accent: 'peach' | 'sky' | 'pine';
}

export interface FeaturedGearItem {
  id: string;
  catalogId?: string;
  title: string;
  eyebrow: string;
  description: string;
  detailLine: string;
  image: string;
  imageAlt: string;
  tone: 'peach' | 'sky' | 'pine';
}

export interface GroomingService {
  id: string;
  name: string;
  pets: Exclude<PetFilter, 'all'>[];
  petLabel: string;
  illustrativeDuration: string;
  illustrativeFeeInr: string;
  summary: string;
  includes: string[];
}

export interface GroomingStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
