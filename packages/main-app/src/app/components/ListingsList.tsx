'use client';

import { useState } from 'react';
import { Listing, SORT_OPTIONS } from '@sahibinden-clone/shared-utils';
import { formatPrice } from '@sahibinden-clone/shared-utils';

interface ListingsListProps {
  listings: Listing[];
  isLoading?: boolean;
}

export default function ListingsList({ listings, isLoading = false }: ListingsListProps) {
  const [sortBy, setSortBy] = useState('newest');
  const [viewType, setViewType] = useState<'grid' | 'list'>('grid');

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (listings.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-12 text-center">
        <div className="text-6xl mb-4">😔</div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">İlan Bulunamadı</h3>
        <p className="text-gray-600">Aradığınız kriterlere uygun ilan yok. Lütfen filtreleri değiştirip tekrar deneyin.</p>
      </div>
    );
  }

  return (
    <div>
      {/* Filters and View Options */}
      <div className="bg-white rounded-lg shadow-md p-4 mb-6 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Results Count */}
        <div className="text-gray-700 font-medium">
          <span className="text-lg font-bold text-blue-600">{listings.length}</span> ilan bulundu
        </div>

        {/* Sort */}
        <div className="flex items-center gap-4">
          <label className="text-gray-700 font-medium">Sırala:</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.id} value={option.id}>
                {option.name}
              </option>
            ))}
          </select>
        </div>

        {/* View Type Toggle */}
        <div className="flex gap-2">
          <button
            onClick={() => setViewType('grid')}
            className={`p-2 rounded-lg transition-colors duration-200 ${
              viewType === 'grid'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
            title="Grid View"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M3 3h8v8H3zm10 0h8v8h-8zm-10 10h8v8H3zm10 0h8v8h-8z" />
            </svg>
          </button>
          <button
            onClick={() => setViewType('list')}
            className={`p-2 rounded-lg transition-colors duration-200 ${
              viewType === 'list'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
            title="List View"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M3 4h18v2H3V4zm0 7h18v2H3v-2zm0 7h18v2H3v-2z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Listings */}
      {viewType === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {listings.map((listing) => (
            <a
              key={listing.id}
              href={`/listing/${listing.id}`}
              className="group"
            >
              <div className="bg-white rounded-lg shadow-md hover-scale transition-all duration-300 overflow-hidden h-full">
                {/* Image */}
                <div className="h-40 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                  <span className="text-5xl">🏠</span>
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-200 line-clamp-2">
                    {listing.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">{listing.description}</p>
                  <div className="flex items-center text-gray-600 mb-3">
                    <span className="text-sm">📍 {listing.location}</span>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t">
                    <span className="text-2xl font-bold text-blue-600">₺{(listing.price / 1000000).toFixed(1)}M</span>
                    <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                      {listing.subcategory}
                    </span>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {listings.map((listing) => (
            <a
              key={listing.id}
              href={`/listing/${listing.id}`}
              className="group"
            >
              <div className="bg-white rounded-lg shadow-md hover-scale transition-all duration-300 overflow-hidden p-4 flex gap-4">
                {/* Image */}
                <div className="w-24 h-24 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center rounded-lg flex-shrink-0">
                  <span className="text-4xl">🏠</span>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors duration-200">
                    {listing.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-2 line-clamp-1">{listing.description}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span>📍 {listing.location}</span>
                    <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                      {listing.subcategory}
                    </span>
                  </div>
                </div>

                {/* Price */}
                <div className="flex flex-col items-end justify-center">
                  <span className="text-2xl font-bold text-blue-600">₺{(listing.price / 1000000).toFixed(1)}M</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
