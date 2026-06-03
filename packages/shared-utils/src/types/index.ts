export interface Listing {
  id: string;
  title: string;
  description: string;
  price: number;
  category: 'emlak' | 'otosatış' | 'diğer';
  imageUrls: string[];
  location: string;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
  status: 'active' | 'inactive' | 'sold';
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  createdAt: Date;
}

export interface SearchResult {
  listings: Listing[];
  total: number;
  page: number;
  pageSize: number;
}
