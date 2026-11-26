export type CategorySlug =
  | 'skincare'
  | 'cosmetics'
  | 'haircare'
  | 'perfumes'
  | 'salon-products'
  | 'beauty-tools';

export interface Category {
  id: string;
  slug: CategorySlug;
  name: string;
  tagline: string;
  description: string;
  image: string;
  bannerImage: string;
  iconName: string;
  subcategories: string[];
}

export interface Brand {
  id: string;
  slug: string;
  name: string;
  categorySlug: CategorySlug;
  logo: string;
  banner: string;
  description: string;
  history: string;
  origin: string;
  foundedYear: number;
  featuredQuote: string;
  isFeatured?: boolean;
}

export interface ProductVariant {
  id: string;
  name: string;
  value: string;
  colorHex?: string;
  image?: string;
}

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verifiedBuyer: boolean;
  helpfulCount: number;
}

export interface ProductSpecifications {
  [key: string]: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brandId: string;
  brandName: string;
  categorySlug: CategorySlug;
  subcategory: string;
  regularPrice: number;
  discountedPrice: number;
  discountPercentage: number;
  rating: number;
  reviewCount: number;
  stock: number;
  isAvailable: boolean;
  isBestseller: boolean;
  isNewArrival: boolean;
  isFeatured: boolean;
  images: string[];
  description: string;
  shortDescription: string;
  specifications: ProductSpecifications;
  ingredients?: string;
  usageInstructions: string;
  variants?: ProductVariant[];
  shades?: { name: string; hex: string }[];
  sizes?: string[];
  reviews: ProductReview[];
  deliveryEstimate: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedVariant?: string;
  selectedShade?: string;
  selectedSize?: string;
}

export interface FilterState {
  categorySlug?: CategorySlug | 'all';
  brandSlug?: string | 'all';
  subcategory?: string | 'all';
  minPrice: number;
  maxPrice: number;
  minRating: number;
  inStockOnly: boolean;
  sortBy: 'featured' | 'bestselling' | 'price-asc' | 'price-desc' | 'rating' | 'newest';
  searchQuery: string;
}
