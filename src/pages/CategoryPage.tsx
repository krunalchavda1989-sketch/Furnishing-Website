import React, { useState } from 'react';
import { CATEGORIES_DATA, CORE_COLLECTIONS } from '../data/categoriesData';
import { PRODUCTS_DATA } from '../data/productsData';
import type { CategoryInfo, CategorySlug } from '../types';
import { ArrowLeft, Filter, ArrowRight } from 'lucide-react';

interface CategoryPageProps {
  categorySlug: CategorySlug;
  collections?: CategoryInfo[];
  onNavigate: (tab: string, categorySlug?: CategorySlug) => void;
}

export const CategoryPage: React.FC<CategoryPageProps> = ({
  categorySlug,
  collections = CORE_COLLECTIONS,
  onNavigate
}) => {
  const categoryInfo =
    collections.find((c) => c.id === categorySlug) ||
    CATEGORIES_DATA[categorySlug] ||
    collections[0] ||
    CATEGORIES_DATA['drapes-curtains'];
  const categoryProducts = PRODUCTS_DATA.filter((p) => p.categorySlug === categorySlug || p.categorySlug === categoryInfo.id);

  const [filterPrice, setFilterPrice] = useState<string>('All');

  const filteredProducts =
    filterPrice === 'All'
      ? categoryProducts
      : categoryProducts.filter((p) => p.priceCategory === filterPrice);

  return (
    <div className="pb-24 space-y-16 bg-[#FDFBF7]">
      {/* Full-Width Collection Detail Hero Banner Starting Directly Below Header */}
      <section className="relative w-full overflow-hidden bg-[#0F1714] pt-28 sm:pt-32 pb-14 sm:pb-20 border-b border-[#C9A56A]/30 shadow-2xl min-h-[420px] sm:min-h-[480px] flex flex-col justify-between">
        <img
          src={categoryInfo.heroImage}
          alt={categoryInfo.title}
          className="absolute inset-0 w-full h-full object-cover object-center brightness-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F1714]/95 via-[#0F1714]/75 to-[#0F1714]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F1714]/90 via-transparent to-[#0F1714]/55" />

        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Top Breadcrumb Bar */}
          <div className="flex items-center justify-between">
            <button
              onClick={() => onNavigate('collections')}
              className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest font-semibold text-[#D4DDD8] hover:text-[#C9A56A] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Collections</span>
            </button>

            <button
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest font-semibold text-[#C9A56A] hover:underline transition-colors cursor-pointer"
            >
              <span>View Projects Portfolio &rarr;</span>
            </button>
          </div>

          <div className="max-w-3xl space-y-4 text-[#E9DFD1] pt-4">
            {categoryInfo.subtitle && (
              <span className="inline-block glass-panel-dark px-3.5 py-1.5 rounded-full text-xs uppercase tracking-widest text-[#C9A56A] border border-[#C9A56A]/40 font-medium">
                {categoryInfo.subtitle}
              </span>
            )}

            <h1 className="font-serif text-4xl sm:text-6xl text-white font-normal leading-tight drop-shadow-lg">
              {categoryInfo.title}
            </h1>

            <p className="text-sm sm:text-lg text-[#E9DFD1]/90 font-light leading-relaxed font-subserif">
              {categoryInfo.description}
            </p>
          </div>
        </div>
      </section>

      {/* Curated Product Catalog Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#8C9A90]/40 gap-4">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#C9A56A] font-medium block">
              Archive Catalog
            </span>
            <h2 className="font-serif text-3xl text-[#0F1714]">
              {categoryInfo.title} Catalog ({categoryProducts.length} Items)
            </h2>
          </div>

          {/* Filter */}
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-[#C9A56A]" />
            <span className="text-xs uppercase tracking-widest text-[#0F1714] font-bold">Tier:</span>
            {['All', 'Luxury', 'Bespoke', 'Haute Couture'].map((tier) => (
              <button
                key={tier}
                onClick={() => setFilterPrice(tier)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  filterPrice === tier
                    ? 'bg-[#0F1714] text-[#C9A56A]'
                    : 'bg-[#DFD5C5] text-[#2C3A33] hover:bg-[#8C9A90]/30'
                }`}
              >
                {tier}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((prod) => (
            <div
              key={prod.id}
              className="bg-[#E9DFD1] rounded-3xl overflow-hidden border border-[#C9A56A]/20 shadow-xl flex flex-col justify-between hover:border-[#C9A56A] transition-all"
            >
              <div className="relative h-[300px] overflow-hidden">
                <img
                  src={prod.image}
                  alt={prod.name}
                  className="w-full h-full object-cover filter brightness-95 hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 glass-panel-dark px-3 py-1 rounded-full text-[10px] uppercase tracking-widest text-[#C9A56A]">
                  {prod.priceCategory}
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#C9A56A] font-semibold block mb-1">
                    Origin: {prod.origin}
                  </span>
                  <h3 className="font-serif text-2xl text-[#0F1714]">{prod.name}</h3>
                </div>

                <p className="text-xs text-[#2C3A33] font-light leading-relaxed">
                  {prod.shortDescription}
                </p>

                {/* Specs Box */}
                <div className="bg-[#DFD5C5] p-4 rounded-xl space-y-1.5 text-[11px] text-[#0F1714]">
                  <div className="flex justify-between">
                    <span className="text-[#506155]">Composition:</span>
                    <strong className="font-medium text-right">{prod.materialComposition}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#506155]">Dimensions:</span>
                    <strong className="font-medium">{prod.widthOrDimensions}</strong>
                  </div>
                  {prod.martindaleOrDurability && (
                    <div className="flex justify-between">
                      <span className="text-[#506155]">Durability:</span>
                      <strong className="font-medium">{prod.martindaleOrDurability}</strong>
                    </div>
                  )}
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <button
                    onClick={() => onNavigate('contact')}
                    className="w-full py-2.5 rounded-full bg-[#0F1714] text-[#E9DFD1] text-xs font-bold uppercase tracking-widest hover:bg-[#C9A56A] hover:text-[#0F1714] transition-all flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <span>Inquire About Piece</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
