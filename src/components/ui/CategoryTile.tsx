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
  { id: 'arch-atelier', name: 'Arch Atelier', tagline: 'Arched gallery frame with clean title below & hover reveal' },
  { id: 'editorial-overlay', name: 'Editorial Overlay', tagline: 'Full-bleed bright photo with rising glass drawer on hover' },
  { id: 'split-frame', name: 'Split Frame', tagline: 'Porcelain border frame with alabaster title & hover drawer' },
  { id: 'minimal-monolith', name: 'Minimal Monolith', tagline: 'Crisp museum card with gold-accented hover reveal' },
  { id: 'glass-gallery', name: 'Glass Gallery', tagline: 'Soft rounded gallery card with centered frosted hover card' }
];

export const CategoryTile: React.FC<CategoryTileProps> = ({
  category,
  onClick,
  cardStyle = 'arch-atelier'
}) => {
  // 1. ARCH ATELIER (Default — inspired by arched gallery reference)
  if (cardStyle === 'arch-atelier') {
    return (
      <div
        onClick={() => onClick(category.id)}
        className="group cursor-pointer flex flex-col items-center text-center select-none"
      >
        <div className="relative w-full h-[380px] sm:h-[420px] rounded-t-[200px] rounded-b-2xl overflow-hidden shadow-lg border border-[#C9A56A]/25 group-hover:border-[#C9A56A] group-hover:shadow-2xl transition-all duration-500 bg-[#EAE3D5]">
          <img
            src={category.heroImage}
            alt={category.title}
            className="w-full h-full object-cover object-center brightness-105 group-hover:scale-105 group-hover:brightness-90 transition-all duration-700 ease-out"
          />

          {/* Subtle top-right action badge */}
          <div className="absolute top-6 right-6 w-9 h-9 rounded-full bg-white/85 backdrop-blur-sm border border-[#C9A56A]/40 flex items-center justify-center text-[#0F1714] group-hover:bg-[#C9A56A] group-hover:scale-110 transition-all duration-300 shadow-md z-10">
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45" />
          </div>

          {/* Hover Reveal Overlay: Description & CTA */}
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

        {/* Clean Title & Subtitle Below Arch */}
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

  // 2. EDITORIAL OVERLAY (Bright full-bleed photo, rising dark glass on hover)
  if (cardStyle === 'editorial-overlay') {
    return (
      <div
        onClick={() => onClick(category.id)}
        className="group relative h-[400px] sm:h-[440px] rounded-3xl overflow-hidden cursor-pointer border border-[#C9A56A]/25 shadow-lg hover:border-[#C9A56A]/80 hover:shadow-2xl transition-all duration-500 flex flex-col justify-between select-none"
      >
        <img
          src={category.heroImage}
          alt={category.title}
          className="absolute inset-0 w-full h-full object-cover object-center brightness-105 group-hover:scale-105 group-hover:brightness-90 transition-all duration-700 ease-out"
        />

        {/* Light bottom legibility gradient at rest; richer on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F1714]/75 via-transparent to-transparent group-hover:from-[#0F1714]/95 group-hover:via-[#0F1714]/55 transition-all duration-500" />

        <div className="relative p-5 sm:p-6 flex items-center justify-end z-10">
          <div className="w-9 h-9 rounded-full bg-white/85 backdrop-blur-sm border border-[#C9A56A]/40 flex items-center justify-center text-[#0F1714] group-hover:bg-[#C9A56A] transition-all transform group-hover:rotate-45 shadow">
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>

        <div className="relative p-6 sm:p-7 z-10">
          <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal leading-tight group-hover:text-[#C9A56A] transition-colors drop-shadow">
            {category.title}
          </h3>

          {/* Hover-only Description & CTA */}
          <div className="max-h-0 overflow-hidden opacity-0 group-hover:max-h-44 group-hover:opacity-100 group-hover:mt-3 transition-all duration-500 space-y-3">
            <p className="text-xs sm:text-[13px] text-[#E9DFD1] font-light leading-relaxed line-clamp-3">
              {category.description}
            </p>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#C9A56A]">
              <span>Explore Collection</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 3. SPLIT FRAME (Framed bright photo + crisp alabaster footer strip)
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

          {/* Hover Description & CTA inside image frame */}
          <div className="absolute inset-0 bg-[#0F1714]/75 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-400 flex flex-col justify-end p-5 text-left">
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

  // 4. MINIMAL MONOLITH (Sharp architectural card with gold bottom drawer on hover)
  if (cardStyle === 'minimal-monolith') {
    return (
      <div
        onClick={() => onClick(category.id)}
        className="group relative h-[410px] sm:h-[450px] rounded-xl overflow-hidden cursor-pointer border border-[#0F1714]/15 shadow-lg hover:border-[#C9A56A] hover:shadow-2xl transition-all duration-500 flex flex-col justify-end select-none"
      >
        <img
          src={category.heroImage}
          alt={category.title}
          className="absolute inset-0 w-full h-full object-cover object-center brightness-105 group-hover:scale-105 group-hover:brightness-90 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent group-hover:from-[#0F1714]/90 transition-all duration-500" />

        <div className="relative z-10 p-6 border-t border-white/0 group-hover:border-[#C9A56A]/40 group-hover:bg-[#0F1714]/85 group-hover:backdrop-blur-md transition-all duration-500">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-serif text-2xl text-white font-normal group-hover:text-[#C9A56A] transition-colors">
              {category.title}
            </h3>
            <ArrowUpRight className="w-4 h-4 text-[#C9A56A] opacity-80 group-hover:opacity-100 group-hover:rotate-45 transition-all shrink-0" />
          </div>

          <div className="max-h-0 overflow-hidden opacity-0 group-hover:max-h-40 group-hover:opacity-100 group-hover:mt-3 transition-all duration-500 space-y-2.5">
            <p className="text-xs text-[#D4DDD8] font-light leading-relaxed line-clamp-3">
              {category.description}
            </p>
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-[#C9A56A]">
              <span>Explore Collection</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </span>
          </div>
        </div>
      </div>
    );
  }

  // 5. GLASS GALLERY (Soft rounded card with centered frosted glass panel on hover)
  return (
    <div
      onClick={() => onClick(category.id)}
      className="group relative h-[400px] sm:h-[440px] rounded-[2rem] overflow-hidden cursor-pointer border border-[#C9A56A]/30 shadow-lg hover:shadow-2xl transition-all duration-500 select-none"
    >
      <img
        src={category.heroImage}
        alt={category.title}
        className="w-full h-full object-cover object-center brightness-105 group-hover:scale-105 group-hover:brightness-90 transition-all duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0F1714]/65 via-transparent to-transparent group-hover:opacity-0 transition-opacity duration-300" />

      {/* Resting Title Pill */}
      <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between px-4 py-3 rounded-2xl bg-white/90 backdrop-blur-md border border-[#C9A56A]/30 shadow-md group-hover:opacity-0 group-hover:translate-y-2 transition-all duration-300">
        <h3 className="font-serif text-lg sm:text-xl text-[#0F1714] font-normal truncate">
          {category.title}
        </h3>
        <ArrowUpRight className="w-4 h-4 text-[#9B7A3E] shrink-0" />
      </div>

      {/* Hover Centered Frosted Glass Card */}
      <div className="absolute inset-4 rounded-2xl bg-[#0F1714]/82 backdrop-blur-md border border-[#C9A56A]/50 p-6 flex flex-col justify-center items-center text-center opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-400 space-y-3">
        <h3 className="font-serif text-2xl text-[#C9A56A] font-normal">
          {category.title}
        </h3>
        <p className="text-xs sm:text-[13px] text-[#E9DFD1] font-light leading-relaxed line-clamp-4">
          {category.description}
        </p>
        <div className="pt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C9A56A] text-[#0F1714] text-[11px] font-bold uppercase tracking-widest shadow-lg">
          <span>Explore Collection</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </div>
      </div>
    </div>
  );
};
