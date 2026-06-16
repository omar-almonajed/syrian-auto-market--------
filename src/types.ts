export type CarCondition = 'Brand_New' | 'Used_Clean' | 'Excellent' | 'Average' | 'Needs_Repair';
export type FuelType = 'Gasoline' | 'Diesel' | 'Hybrid' | 'Electric';
export type TransmissionType = 'Automatic' | 'Manual';
export type SyrianCity = 'Damascus' | 'Aleppo' | 'Homs' | 'Hama' | 'Latakia' | 'Tartus' | 'Deraa' | 'Sweida';

export interface Car {
  id: string;
  brand: string;
  model: string;
  year: number;
  priceUSD: number;
  priceSYP: number;
  condition: CarCondition;
  mileage: number;
  engineSize: string;
  fuelType: FuelType;
  transmission: TransmissionType;
  city: SyrianCity;
  color: string;
  image: string;
  images: string[];
  sellerName: string;
  sellerPhone: string;
  createdAt: string;
  isApproved: boolean;
  isFeatured: boolean;
  description: string;
}

export interface SparePart {
  id: string;
  name: string;
  nameAR: string;
  category: string;
  categoryAR: string;
  priceUSD: number;
  priceSYP: number;
  compatibility: string;
  compatibilityAR: string;
  condition: 'New' | 'Used';
  description: string;
  descriptionAR: string;
  image: string;
  sellerName: string;
  sellerPhone: string;
  rating: number;
}

export type UserRole = 'Visitor' | 'Buyer' | 'Seller' | 'Admin';

export interface UserProfile {
  id: string;
  name: string;
  nameAR: string;
  role: UserRole;
  city: string;
  cityAR: string;
  phone: string;
  status?: 'Active' | 'Blocked';
}
