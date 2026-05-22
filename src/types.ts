export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  currency: string;
  mileage: number;
  engineSize: string;
  fuelType: string;
  transmission: string;
  location: string;
  images: string[];
  isVip?: boolean;
  postedAt: string;
  views: number;
  source?: string;
  verifiedMeta?: {
    location: string;
    timestamp: string;
    distance?: string;
  };
}

export interface ComparisonEntry {
  country: string;
  flag: string;
  priceBasis: number;
  shipping: number;
  customs: number;
  total: number;
  imageUrl: string;
  deliveryTime: string;
  carriers?: { name: string; type: string }[];
}

export type Category = 'cars' | 'commercial' | 'parts' | 'services' | 'moto';
