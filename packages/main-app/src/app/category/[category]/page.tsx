'use client';

import { useState, useEffect } from 'react';
import { getCategoryById, Listing } from '@sahibinden-clone/shared-utils';
import SubcategoryFilter from '@/app/components/SubcategoryFilter';
import ListingsList from '@/app/components/ListingsList';

interface CategoryPageProps {
  params: {
    category: string;
  };
}

// Mock listings for demo
const mockListings: Listing[] = [
  {
    id: '1',
    title: '3+1 Daire, Beşiktaş',
    description: 'Denize yakın, asansörlü, güvenlikli sitede konumlanmıştır.',
    price: 8500000,
    category: 'emlak',
    subcategory: 'konut',
    location: 'Beşiktaş, İstanbul',
    imageUrls: [],
    createdAt: new Date(),
    updatedAt: new Date(),
    userId: 'user1',
    status: 'active',
  },
  {
    id: '2',
    title: '2+1 Daire, Kadıköy',
    description: 'Yeni ve modern daire, Kadıköy\'ün merkezinde.',
    price: 6200000,
    category: 'emlak',
    subcategory: 'konut',
    location: 'Kadıköy, İstanbul',
    imageUrls: [],
    createdAt: new Date(),
    updatedAt: new Date(),
    userId: 'user2',
    status: 'active',
  },
  {
    id: '3',
    title: 'Ofis Alanı, Çapa',
    description: 'Modern ofis binasında 150m² alan.',
    price: 2500000,
    category: 'emlak',
    subcategory: 'is-yeri',
    location: 'Çapa, İstanbul',
    imageUrls: [],
    createdAt: new Date(),
    updatedAt: new Date(),
    userId: 'user3',
    status: 'active',
  },
  {
    id: '4',
    title: '2024 BMW 320i',
    description: '0 KM, sıfır araç, tüm özellikleri ile birlikte.',
    price: 2500000,
    category: 'vasıta',
    subcategory: 'otomobil',
    location: 'Ankara',
    imageUrls: [],
    createdAt: new Date(),
    updatedAt: new Date(),
    userId: 'user4',
    status: 'active',
  },
];

export default function CategoryPage({ params }: CategoryPageProps) {
  const category = getCategoryById(params.category);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('');
  const [filteredListings, setFilteredListings] = useState<Listing[]>([]);

  useEffect(() => {
    let filtered = mockListings.filter((l) => l.category === params.category);
    if (selectedSubcategory) {
      filtered = filtered.filter((l) => l.subcategory === selectedSubcategory);
    }
    setFilteredListings(filtered);
  }, [selectedSubcategory, params.category]);

  if (!category) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Kategori Bulunamadı</h1>
        <p className="text-gray-600 mb-8">Aradığınız kategori mevcut değil.</p>
        <a href="/" className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Ana Sayfaya Dön
        </a>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <div className="mb-8 text-sm text-gray-600">
          <a href="/" className="text-blue-600 hover:underline">
            Anasayfa
          </a>
          {' > '}
          <span className="font-medium text-gray-900">{category.name}</span>
        </div>

        {/* Page Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {category.icon} {category.name}
          </h1>
          <p className="text-lg text-gray-600">{category.description}</p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-20">
              <SubcategoryFilter
                subcategories={category.subcategories}
                selectedSubcategory={selectedSubcategory}
                onSelect={setSelectedSubcategory}
              />
            </div>
          </div>

          {/* Listings */}
          <div className="lg:col-span-3">
            <ListingsList listings={filteredListings} />
          </div>
        </div>
      </div>
    </main>
  );
}
