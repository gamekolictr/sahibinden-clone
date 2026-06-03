export const CATEGORIES = [
  { id: 'emlak', name: 'Emlak', icon: '🏠' },
  { id: 'otosatış', name: 'Otomobil Satışı', icon: '🚗' },
  { id: 'diğer', name: 'Diğer', icon: '📦' },
];

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';
export const PAGE_SIZE = 20;

export const SORT_OPTIONS = [
  { id: 'newest', name: 'En Yeni' },
  { id: 'oldest', name: 'En Eski' },
  { id: 'price-asc', name: 'Fiyat (Düşük-Yüksek)' },
  { id: 'price-desc', name: 'Fiyat (Yüksek-Düşük)' },
];
