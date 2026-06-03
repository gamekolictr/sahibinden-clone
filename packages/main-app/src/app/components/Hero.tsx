'use client';

import { useEffect, useRef } from 'react';
import { CATEGORIES } from '@sahibinden-clone/shared-utils';

export default function Hero() {
  const searchBarRef = useRef<any>(null);

  useEffect(() => {
    if (searchBarRef.current) {
      const searchBar = searchBarRef.current as any;
      if (searchBar.props) {
        searchBar.props = {
          placeholder: 'Ne arıyorsunuz? (örn: Daire, Araba)',
          onSearch: (query: string) => {
            console.log('Search:', query);
            // Navigate to search results
          },
        };
      }
    }
  }, []);

  return (
    <section className="bg-gradient-to-br from-blue-600 to-blue-800 py-20 md:py-32 animate-fade-in">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 animate-slide-up">
            Evinizi, Aracınızı Bulun
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-blue-100 mb-12 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Türkiye'nin en güvenilir emlak ve oto pazarı. Binlerce güvenilir satıcı ile bağlanın.
          </p>

          {/* Search Bar */}
          <div className="mb-12 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <sb-search-bar
              ref={searchBarRef}
              style={{
                '--search-placeholder': 'Ne arıyorsunuz?',
              } as React.CSSProperties}
            />
          </div>

          {/* Quick Category Links */}
          <div className="flex flex-wrap justify-center gap-4 animate-stagger">
            {CATEGORIES.map((category) => (
              <a
                key={category.id}
                href={`/category/${category.id}`}
                className="px-6 py-3 bg-white text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition-all duration-200 hover-scale"
              >
                {category.icon} {category.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
