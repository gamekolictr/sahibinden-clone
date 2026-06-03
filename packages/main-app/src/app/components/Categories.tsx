'use client';

import { CATEGORIES } from '@sahibinden-clone/shared-utils';

const categoryStats = [
  { id: 'emlak', count: '125,000+', description: 'Aktif İlan' },
  { id: 'otosatış', count: '87,500+', description: 'Araç İlanı' },
  { id: 'diğer', count: '45,000+', description: 'Diğer İlanlar' },
];

export default function Categories() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Kategoriler
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Aradığınız kategoriye göz atın ve binlerce ilanı keşfedin
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-stagger">
          {CATEGORIES.map((category, index) => {
            const stats = categoryStats.find((s) => s.id === category.id);
            return (
              <a
                key={category.id}
                href={`/category/${category.id}`}
                className="group"
              >
                <div
                  className="bg-white rounded-xl overflow-hidden shadow-lg hover-scale transition-all duration-300 cursor-pointer h-full"
                  style={{ animationDelay: `${(index + 1) * 0.1}s` }}
                >
                  {/* Category Icon Background */}
                  <div className="h-48 bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center group-hover:from-blue-600 group-hover:to-blue-700 transition-all duration-300">
                    <span className="text-7xl">{category.icon}</span>
                  </div>

                  {/* Category Info */}
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-200">
                      {category.name}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      En popüler kategori. Hızlı ve güvenli alışveriş.
                    </p>

                    {/* Stats */}
                    <div className="border-t pt-4">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-2xl font-bold text-blue-600">{stats?.count}</p>
                          <p className="text-sm text-gray-600">{stats?.description}</p>
                        </div>
                        <svg
                          className="w-8 h-8 text-blue-600 group-hover:translate-x-2 transition-transform duration-200"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M13 7l5 5m0 0l-5 5m5-5H6"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
