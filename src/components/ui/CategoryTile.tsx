import React from 'react';
import type { CategoryInfo, CategorySlug, CollectionCardStyle } from '../../types';
import { ArrowUpRight, ArrowRight } from 'lucide-react';

interface CategoryTileProps {
  category: CategoryInfo;
  onClick: (catId: CategorySlug) => void;
  cardStyle?: CollectionCardStyle;
}

export const COLLECTION_CARD_STYLE_OPTIONS: {
  id: CollectionCardStyle;
  name: string;
  tagline: string;
}[] = [
  { id: 'arch-atelier', name: 'Arch Shape', tagline: 'Arched cathedral frame with title below & hover reveal' },
  { id: 'editorial-overlay', name: 'Square Shape', tagline: 'Crisp architectural square with hover description & CTA' },
  { id: 'split-frame', name: 'Rounded Shape', tagline: 'Smooth rounded-3xl frame with hover description & CTA' },
  { id: 'minimal-monolith', name: 'Full Round', tagline: 'Circular medallion card with centered hover reveal' },
  { id: 'glass-gallery', name: 'Oval Shape', tagline: 'Elegant vertical oval portrait with hover reveal' }
];

export const CategoryTile: React.FC<CategoryTileProps> = ({
  category,
  onClick,
  cardStyle = 'arch-atelier'
}) => {
  // 1. ARCH SHAPE
  if (cardStyle === 'arch-atelier') {
    return (
      <div
        onClick={() => onClick(category.id)}
        className="group cursor-pointer flex flex-col items-center text-center select-none"
      >
        <div className="relative w-full h-[360px] sm:h-[400px] rounded-t-[200px] rounded-b-2xl overflow-hidden shadow-lg border border-[#C9A56A]/25 group-hover:border-[#C9A56A] group-hover:shadow-2xl transition-all duration-500 bg-[#EAE3D5]">
          <img
            src={category.heroImage}
            alt={category.title}
            className="w-full h-full object-cover object-center brightness-105 group-hover:scale-105 group-hover:brightness-90 transition-all duration-700 ease-out"
          />

          <div className="absolute top-6 right-6 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm border border-[#C9A56A]/40 flex items-center justify-center text-[#0F1714] group-hover:bg-[#C9A56A] group-hover:scale-110 transition-all duration-300 shadow-md z-10">
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45" />
          </div>

          <div className="absolute inset-0 bg-gradient-to-t from-[#0F1714]/92 via-[#0F1714]/65 to-[#0F1714]/20 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6 sm:p-7 text-left">
            <p className="text-xs sm:text-[13px] text-[#E9DFD1] font-light leading-relaxed line-clamp-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              {category.description}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#C9A56A] transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
              <span>Explore Collection</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>

        <div className="pt-5 px-2 space-y-1">
          <h3 className="font-serif text-xl sm:text-2xl text-[#0F1714] font-normal group-hover:text-[#9B7A3E] transition-colors">
            {category.title}
          </h3>
          {category.subtitle && (
            <p className="text-xs text-[#6E7A72] font-light line-clamp-1">
              {category.subtitle}
            </p>
          )}
        </div>
      </div>
    );
  }

  // 2. SQUARE SHAPE (Sharp architectural square)
  if (cardStyle === 'editorial-overlay') {
    return (
      <div
        onClick={() => onClick(category.id)}
        className="group cursor-pointer flex flex-col select-none"
      >
        <div className="relative w-full aspect-square rounded-none overflow-hidden border border-[#0F1714]/15 group-hover:border-[#C9A56A] shadow-lg group-hover:shadow-2xl transition-all duration-500 bg-[#EAE3D5]">
          <img
            src={category.heroImage}
            alt={category.title}
            className="w-full h-full object-cover object-center brightness-105 group-hover:scale-105 group-hover:brightness-90 transition-all duration-700"
          />

          <div className="absolute top-4 right-4 w-9 h-9 bg-white/90 backdrop-blur-sm border border-[#C9A56A]/40 flex items-center justify-center text-[#0F1714] group-hover:bg-[#C9A56A] transition-all shadow z-10">
            <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
          </div>

          <div className="absolute inset-0 bg-gradient-to-t from-[#0F1714]/92 via-[#0F1714]/60 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6 text-left">
            <p className="text-xs sm:text-[13px] text-[#E9DFD1] font-light leading-relaxed line-clamp-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              {category.description}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#C9A56A]">
              <span>Explore Collection</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>

        <div className="pt-4 space-y-1">
          <h3 className="font-serif text-xl sm:text-2xl text-[#0F1714] font-normal group-hover:text-[#9B7A3E] transition-colors">
            {category.title}
          </h3>
          {category.subtitle && (
            <p className="text-xs text-[#6E7A72] font-light line-clamp-1">
              {category.subtitle}
            </p>
          )}
        </div>
      </div>
    );
  }

  // 3. ROUNDED SHAPE (Smooth rounded-3xl frame)
  if (cardStyle === 'split-frame') {
    return (
      <div
        onClick={() => onClick(category.id)}
        className="group bg-white rounded-3xl p-3 border border-[#C9A56A]/25 shadow-lg hover:border-[#C9A56A] hover:shadow-2xl transition-all duration-500 cursor-pointer flex flex-col select-none"
      >
        <div className="relative h-[300px] sm:h-[330px] rounded-2xl overflow-hidden bg-[#EAE3D5]">
          <img
            src={category.heroImage}
            alt={category.title}
            className="w-full h-full object-cover object-center brightness-105 group-hover:scale-105 group-hover:brightness-90 transition-all duration-700"
          />

          <div className="absolute inset-0 bg-[#0F1714]/80 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-400 flex flex-col justify-end p-5 text-left">
            <p className="text-xs sm:text-[13px] text-[#E9DFD1] font-light leading-relaxed line-clamp-4 transform translate-y-3 group-hover:translate-y-0 transition-transform duration-400">
              {category.description}
            </p>
            <div className="mt-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#C9A56A]">
              <span>Explore Collection</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>

        <div className="px-3 pt-4 pb-2 flex items-center justify-between gap-3">
          <div>
            <h3 className="font-serif text-xl sm:text-2xl text-[#0F1714] font-normal group-hover:text-[#9B7A3E] transition-colors">
              {category.title}
            </h3>
            {category.subtitle && (
              <p className="text-[11px] text-[#6E7A72] font-light line-clamp-1 mt-0.5">
                {category.subtitle}
              </p>
            )}
          </div>
          <div className="w-9 h-9 rounded-full bg-[#F5EFE6] border border-[#C9A56A]/35 flex items-center justify-center text-[#0F1714] group-hover:bg-[#C9A56A] transition-all shrink-0">
            <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
          </div>
        </div>
      </div>
    );
  }

  // 4. FULL ROUND / CIRCLE SHAPE
  if (cardStyle === 'minimal-monolith') {
    return (
      <div
        onClick={() => onClick(category.id)}
        className="group cursor-pointer flex flex-col items-center text-center select-none"
      >
        <div className="relative w-full aspect-square rounded-full overflow-hidden border-2 border-[#C9A56A]/35 group-hover:border-[#C9A56A] shadow-xl group-hover:shadow-2xl transition-all duration-500 bg-[#EAE3D5]">
          <img
            src={category.heroImage}
            alt={category.title}
            className="w-full h-full object-cover object-center brightness-105 group-hover:scale-105 group-hover:brightness-90 transition-all duration-700"
          />

          <div className="absolute inset-0 rounded-full bg-[#0F1714]/82 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-400 flex flex-col items-center justify-center p-8 text-center space-y-3">
            <p className="text-xs sm:text-[13px] text-[#E9DFD1] font-light leading-relaxed line-clamp-4">
              {category.description}
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#C9A56A] text-[#0F1714] text-[10px] font-bold uppercase tracking-widest shadow-md">
              <span>Explore Collection</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>

        <div className="pt-5 px-2 space-y-1">
          <h3 className="font-serif text-xl sm:text-2xl text-[#0F1714] font-normal group-hover:text-[#9B7A3E] transition-colors">
            {category.title}
          </h3>
          {category.subtitle && (
            <p className="text-xs text-[#6E7A72] font-light line-clamp-1">
              {category.subtitle}
            </p>
          )}
        </div>
      </div>
    );
  }

  // 5. OVAL SHAPE
  return (
    <div
      onClick={() => onClick(category.id)}
      className="group cursor-pointer flex flex-col items-center text-center select-none"
    >
      <div className="relative w-full h-[380px] sm:h-[420px] rounded-[50%] overflow-hidden border-2 border-[#C9A56A]/35 group-hover:border-[#C9A56A] shadow-xl group-hover:shadow-2xl transition-all duration-500 bg-[#EAE3D5]">
        <img
          src={category.heroImage}
          alt={category.title}
          className="w-full h-full object-cover object-center brightness-105 group-hover:scale-105 group-hover:brightness-90 transition-all duration-700"
        />

        <div className="absolute inset-0 rounded-[50%] bg-[#0F1714]/82 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-400 flex flex-col items-center justify-center p-9 text-center space-y-3">
          <p className="text-xs sm:text-[13px] text-[#E9DFD1] font-light leading-relaxed line-clamp-4">
            {category.description}
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#C9A56A] text-[#0F1714] text-[10px] font-bold uppercase tracking-widest shadow-md">
            <span>Explore Collection</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>

      <div className="pt-5 px-2 space-y-1">
        <h3 className="font-serif text-xl sm:text-2xl text-[#0F1714] font-normal group-hover:text-[#9B7A3E] transition-colors">
          {category.title}
        </h3>
        {category.subtitle && (
          <p className="text-xs text-[#6E7A72] font-light line-clamp-1">
            {category.subtitle}
          </p>
        )}
      </div>
    </div>
  );
};
