export type Language = 'fr' | 'en';

export type CategoryId =
  | 'tous'
  | 'chaussures'
  | 'vetements'
  | 'accessoires'
  | 'jouets'
  | 'autres';

export type ProductCondition =
  | 'Neuf avec étiquette'
  | 'Très bon état'
  | 'Bon état'
  | 'Reconditionné';

export interface Product {
  id: string;
  name: string;
  nameEn?: string;
  category: Exclude<CategoryId, 'tous'>;
  priceFcfa: number;
  image: string;
  condition: ProductCondition;
  co2SavedKg: number;
  description: string;
  descriptionEn?: string;
  seller?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface UserProfile {
  nom: string;
  email: string;
  localisation: string;
  profession: string;
  carte: string;
}

export interface ImpactStats {
  co2PreservedKg: number;
  recyclages: number;
  dons: number;
  ventes: number;
  monthlyCo2: { month: string; value: number }[];
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  city: string;
  points: number;
  isCurrentUser?: boolean;
}

export interface EcoActivityLog {
  id: string;
  type: 'recyclage' | 'don' | 'vente' | 'achat' | 'defi';
  label: string;
  co2Kg: number;
  points: number;
  timestamp: string;
}
