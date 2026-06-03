import type { Metadata } from 'next';
import { CATEGORIES, getCategoryById } from '@sahibinden-clone/shared-utils';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import SubcategoryFilter from '@/app/components/SubcategoryFilter';
import ListingsList from '@/app/components/ListingsList';
import { useState } from 'react';
import CategoryPage from './CategoryClient';

interface CategoryLayoutProps {
  params: {
    category: string;
  };
  children: React.ReactNode;
}

export async function generateMetadata({
  params,
}: CategoryLayoutProps): Promise<Metadata> {
  const category = getCategoryById(params.category);
  return {
    title: `${category?.name || 'Kategori'} - SahibindenClone`,
    description: category?.description,
  };
}

export default function CategoryLayout({
  params,
  children,
}: CategoryLayoutProps) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
