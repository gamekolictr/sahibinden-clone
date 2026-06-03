'use client';

import { useState } from 'react';
import { SubCategory } from '@sahibinden-clone/shared-utils';

interface SubcategoryFilterProps {
  subcategories: SubCategory[];
  selectedSubcategory?: string;
  onSelect: (subcategoryId: string) => void;
}

export default function SubcategoryFilter({
  subcategories,
  selectedSubcategory,
  onSelect,
}: SubcategoryFilterProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-8">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Alt Kategoriler</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {/* All option */}
        <button
          onClick={() => onSelect('')}
          className={`p-3 rounded-lg transition-all duration-200 font-medium ${
            selectedSubcategory === ''
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Tümü
        </button>

        {/* Subcategories */}
        {subcategories.map((subcategory) => (
          <button
            key={subcategory.id}
            onClick={() => onSelect(subcategory.id)}
            className={`p-3 rounded-lg transition-all duration-200 text-center ${
              selectedSubcategory === subcategory.id
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
            title={subcategory.description}
          >
            <div className="text-xl mb-1">{subcategory.icon}</div>
            <div className="text-sm font-medium line-clamp-2">{subcategory.name}</div>
            {subcategory.count && (
              <div className="text-xs text-gray-500 mt-1">({subcategory.count})</div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
