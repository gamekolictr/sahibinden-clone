'use client';

import { formatPrice } from '@sahibinden-clone/shared-utils';

const mockListings = [
  {
    id: '1',
    title: '3+1 Daire, Beşiktaş',
    price: 8500000,
    category: 'emlak',
    location: 'Beşiktaş, İstanbul',
    image: '🏢',
    featured: true,
  },
  {
    id: '2',
    title: '2024 BMW 320i, 0 KM',
    price: 2500000,
    category: 'otosatış',
    location: 'Ankara',
    image: '🚗',
    featured: true,
  },
  {
    id: '3',
    title: '4+1 Villa, Çankaya',
    price: 12000000,
    category: 'emlak',
    location: 'Çankaya, Ankara',
    image: '🏡',
    featured: true,
  },
  {
    id: '4',
    title: '2023 Tesla Model 3, 15.000 KM',
    price: 1800000,
    category: 'otosatış',
    location: 'İzmir',
    image: '🔋',
    featured: true,
  },
  {
    id: '5',
    title: 'Yeni Mobilya Seti',
    price: 15000,
    category: 'diğer',
    location: 'Kadıköy, İstanbul',
    image: '🛋️',
    featured: true,
  },
  {
    id: '6',
    title: 'Gaming Setup',
    price: 25000,
    category: 'diğer',
    location: 'Ataşehir, İstanbul',
    image: '💻',
    featured: true,
  },
];

export default function FeaturedListings() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Öne Çıkan İlanlar
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Bu haftanın en popüler ve yeni eklenen ilanları keşfedin
          </p>
        </div>

        {/* Listings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-stagger">
          {mockListings.map((listing, index) => (
            <a
              key={listing.id}
              href={`/listing/${listing.id}`}
              className="group"
              style={{ animation: `slideInUp 0.6s ease-out ${(index + 1) * 0.1}s both` }}
            >
              <sb-card
                style={{
                  borderRadius: '0.75rem',
                  overflow: 'hidden',
                  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                } as React.CSSProperties}
              >
                <div className="bg-white rounded-xl overflow-hidden shadow-lg hover-scale transition-all duration-300">
                  {/* Image */}
                  <div className="relative h-48 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center overflow-hidden group-hover:from-gray-300 group-hover:to-gray-400 transition-all duration-300">
                    <span className="text-6xl group-hover:scale-110 transition-transform duration-300">
                      {listing.image}
                    </span>
                    {listing.featured && (
                      <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                        ⭐ Öne Çıkan
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    {/* Title */}
                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-200 line-clamp-2">
                      {listing.title}
                    </h3>

                    {/* Location */}
                    <div className="flex items-center text-gray-600 mb-3">
                      <svg
                        className="w-4 h-4 mr-1"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5z" />
                      </svg>
                      <span className="text-sm">{listing.location}</span>
                    </div>

                    {/* Price */}
                    <div className="flex items-center justify-between pt-4 border-t">
                      <span className="text-2xl font-bold text-blue-600">
                        ₺{formatPrice(listing.price).split('₺')[1]}
                      </span>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          console.log('Favorite:', listing.id);
                        }}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                      >
                        ❤️
                      </button>
                    </div>
                  </div>
                </div>
              </sb-card>
            </a>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12 animate-fade-in">
          <a
            href="/listings"
            className="inline-block px-8 py-4 bg-blue-600 text-white rounded-lg font-bold text-lg hover:bg-blue-700 transition-all duration-200 hover-scale"
          >
            Tüm İlanları Gör →
          </a>
        </div>
      </div>
    </section>
  );
}
