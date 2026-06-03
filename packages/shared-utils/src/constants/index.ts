// Paylaşılan Sabitler

import { Category } from './types';

export const CATEGORIES: Category[] = [
  {
    id: 'emlak',
    name: 'Emlak',
    icon: '🏠',
    description: 'Ev, arsa, bina ve konut projeleri',
    subcategories: [
      {
        id: 'konut',
        name: 'Konut',
        icon: '🏠',
        description: 'Daireler, evler ve villalar',
        count: 45000,
      },
      {
        id: 'is-yeri',
        name: 'İş Yeri',
        icon: '🏢',
        description: 'Ofisler, dükkanlar ve işyerleri',
        count: 12000,
      },
      {
        id: 'arsa',
        name: 'Arsa',
        icon: '🌱',
        description: 'İnşaat alanları ve boş arsalar',
        count: 8500,
      },
      {
        id: 'konut-projeleri',
        name: 'Konut Projeleri',
        icon: '🏗️',
        description: 'Yeni projeler ve inşaat halindeki bütün binaları',
        count: 3200,
      },
      {
        id: 'bina',
        name: 'Bina',
        icon: '🏘️',
        description: 'Ticari ve konut binası',
        count: 2100,
      },
      {
        id: 'devre-mulk',
        name: 'Devre Mülk',
        icon: '🗝️',
        description: 'Paylaşımlı tatil alanları',
        count: 890,
      },
      {
        id: 'turizm-tesisi',
        name: 'Turizm Tesisi',
        icon: '🏖️',
        description: 'Oteller, resortlar ve turist tesisleri',
        count: 450,
      },
    ],
  },
  {
    id: 'vasita',
    name: 'Vasıta',
    icon: '🚗',
    description: 'Araçlar ve ulaştırma araçları',
    subcategories: [
      {
        id: 'otomobil',
        name: 'Otomobil',
        icon: '🚙',
        description: 'Yeni ve ikinci el otomobiller',
        count: 52000,
      },
      {
        id: 'arazi-araclari',
        name: 'Arazi Araçları',
        icon: '🚙',
        description: 'SUV, Jeep ve 4x4 araçları',
        count: 18500,
      },
      {
        id: 'motosiklet',
        name: 'Motosiklet',
        icon: '🏍️',
        description: 'Motosiklet, scooter ve bisikletler',
        count: 9800,
      },
      {
        id: 'minivan',
        name: 'Minivan',
        icon: '🚐',
        description: 'Minivan, mikrobus ve yolcu taşıyıcıları',
        count: 6200,
      },
      {
        id: 'ticari-araclar',
        name: 'Ticari Araçlar',
        icon: '🚚',
        description: 'Kamyon, forklift ve ticari araçları',
        count: 5400,
      },
      {
        id: 'deniz-araclari',
        name: 'Deniz Araçları',
        icon: '⛵',
        description: 'Tekneler, yatlar ve deniz araçları',
        count: 1200,
      },
    ],
  },
  {
    id: 'ikinci-el-sifir',
    name: 'İkinci El & Sıfır',
    icon: '🛍️',
    description: 'İkinci el ve yeni ürünler',
    subcategories: [
      {
        id: 'giyim',
        name: 'Giyim',
        icon: '👕',
        description: 'Kıyafetler, ayakkabılar ve aksesuarlar',
        count: 35000,
      },
      {
        id: 'elektronik',
        name: 'Elektronik',
        icon: '💻',
        description: 'Telefonlar, bilgisayarlar ve elektronik cihazlar',
        count: 28500,
      },
      {
        id: 'ev-dekorasyon',
        name: 'Ev Dekorasyon',
        icon: '🛋️',
        description: 'Mobilya, dekorasyon ve ev eşyaları',
        count: 22000,
      },
      {
        id: 'spor',
        name: 'Spor',
        icon: '⚽',
        description: 'Spor araç gereçleri ve ekipmanları',
        count: 12300,
      },
      {
        id: 'hobi-urunleri',
        name: 'Hobi Ürünleri',
        icon: '🎮',
        description: 'Oyun, müzik ve hobi ürünleri',
        count: 18700,
      },
    ],
  },
];

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';
export const PAGE_SIZE = 20;

export const SORT_OPTIONS = [
  { id: 'newest', name: 'En Yeni' },
  { id: 'oldest', name: 'En Eski' },
  { id: 'price-asc', name: 'Fiyat (Düşük-Yüksek)' },
  { id: 'price-desc', name: 'Fiyat (Yüksek-Düşük)' },
];

// Helper function to get category by id
export function getCategoryById(id: string): Category | undefined {
  return CATEGORIES.find((cat) => cat.id === id);
}

// Helper function to get subcategory by id
export function getSubCategoryById(
  categoryId: string,
  subcategoryId: string
): SubCategory | undefined {
  const category = getCategoryById(categoryId);
  return category?.subcategories.find((sub) => sub.id === subcategoryId);
}
