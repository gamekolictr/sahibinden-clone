export interface BaseComponentProps {
  id?: string;
  className?: string;
  style?: Partial<CSSStyleDeclaration>;
}

export interface ListingItem {
  id: string;
  title: string;
  description: string;
  price: number;
  category: 'emlak' | 'otosatış' | 'diğer';
  imageUrl?: string;
  location?: string;
  createdAt: Date;
  postedBy: string;
}

export interface SearchFilters {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  location?: string;
  searchQuery?: string;
}
