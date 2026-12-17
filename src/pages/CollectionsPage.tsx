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
    <div className="pt-28 sm:pt-36 pb-24 space-y-16 bg-[#FDFBF7]">
      {/* Back Navigation & Portfolio Link */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <button
          onClick={() => onNavigate('home')}
          className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest font-semibold text-[#8C9A90] hover:text-[#C9A56A] transition-colors cursor-pointer"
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

      {/* Collections Hero Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-[#0F1714] border border-[#C9A56A]/30 p-8 sm:p-14 shadow-2xl">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,165,106,0.18),transparent_55%)] pointer-events-none" />
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl space-y-4">
              <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#C9A56A] font-semibold">
                <Compass className="w-4 h-4" />
                <span>OUR COLLECTIONS • {activeCollections.length} CURATED ARCHIVE{activeCollections.length === 1 ? '' : 'S'}</span>
              </span>
              <h1 className="font-serif text-4xl sm:text-6xl text-white font-normal leading-tight">
                Everything Your Space{' '}
                <span className="italic font-subserif gold-gradient-text">Deserves</span>
              </h1>
              <p className="text-sm sm:text-base text-[#D4DDD8] font-light leading-relaxed">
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
