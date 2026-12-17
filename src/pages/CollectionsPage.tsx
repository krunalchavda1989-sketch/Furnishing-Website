import React from 'react';
import { CORE_COLLECTIONS } from '../data/categoriesData';
import { CategoryTile } from '../components/ui/CategoryTile';
import type { CategoryInfo, CategorySlug, CollectionCardStyle } from '../types';
import { ArrowLeft, ArrowRight, Compass, Sparkles } from 'lucide-react';

interface CollectionsPageProps {
  collections?: CategoryInfo[];
  collectionCardStyle?: CollectionCardStyle;
  onNavigate: (tab: string, categorySlug?: CategorySlug) => void;
}

export const CollectionsPage: React.FC<CollectionsPageProps> = ({
  collections = CORE_COLLECTIONS,
  collectionCardStyle = 'arch-atelier',
  onNavigate
}) => {
  const activeCollections = (collections && collections.length > 0 ? collections : CORE_COLLECTIONS).filter(
    (c) => c.isVisible !== false
  );

  return (
    <div className="pb-24 space-y-16 bg-[#FDFBF7]">
      {/* Full-Width Collections Hero Banner Starting Directly Below Header */}
      <section className="relative w-full overflow-hidden bg-[#0F1714] pt-28 sm:pt-32 pb-16 sm:pb-20 border-b border-[#C9A56A]/30 shadow-2xl">
        <img
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85"
          alt="Atelier Living Curated Collections"
          className="absolute inset-0 w-full h-full object-cover object-center brightness-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F1714]/95 via-[#0F1714]/80 to-[#0F1714]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F1714]/90 via-transparent to-[#0F1714]/55" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Top Breadcrumb Bar */}
          <div className="flex items-center justify-between">
            <button
              onClick={() => onNavigate('home')}
              className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest font-semibold text-[#D4DDD8] hover:text-[#C9A56A] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </button>

            <button
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest font-semibold text-[#C9A56A] hover:underline transition-colors cursor-pointer"
            >
              <span>View Projects Portfolio &rarr;</span>
            </button>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl space-y-4">
              <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#C9A56A] font-semibold">
                <Compass className="w-4 h-4" />
                <span>OUR COLLECTIONS • {activeCollections.length} CURATED ARCHIVE{activeCollections.length === 1 ? '' : 'S'}</span>
              </span>
              <h1 className="font-serif text-4xl sm:text-6xl text-white font-normal leading-tight drop-shadow-lg">
                Everything Your Space{' '}
                <span className="italic font-subserif gold-gradient-text">Deserves</span>
              </h1>
              <p className="text-sm sm:text-base text-[#E9DFD1]/90 font-light leading-relaxed">
                Explore our complete suite of bespoke furnishing collections—from tailored window drapes and European upholstery fabrics to artisan rugs, wallcoverings, sleep comfort, and custom interior solutions.
              </p>
            </div>

            <button
              onClick={() => onNavigate('contact')}
              className="px-7 py-3.5 rounded-full bg-[#C9A56A] text-[#0F1714] hover:bg-[#E6C894] transition-all text-xs font-bold uppercase tracking-widest inline-flex items-center space-x-2.5 shadow-xl shrink-0 cursor-pointer group self-start lg:self-end"
            >
              <Sparkles className="w-4 h-4" />
              <span>Book a Consultation</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* All Collection Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#8C9A90]/30 gap-3">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#C9A56A] font-semibold block">
              Browse By Collection
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#0F1714]">
              Select a Collection to Inspect Details &amp; Pieces
            </h2>
          </div>
          <span className="text-xs font-mono uppercase tracking-wider text-[#506155]">
            {activeCollections.length} Collection{activeCollections.length === 1 ? '' : 's'} Available
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {activeCollections.map((cat) => (
            <CategoryTile
              key={cat.id}
              category={cat}
              cardStyle={collectionCardStyle}
              onClick={(catId) => onNavigate('category', catId)}
            />
          ))}
        </div>
      </section>
    </div>
  );
};
