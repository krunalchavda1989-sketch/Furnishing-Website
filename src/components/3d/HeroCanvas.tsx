import React, { useState } from 'react';
import { Sparkles, Eye, MapPin, ChevronRight, CheckCircle2 } from 'lucide-react';
import type { FurnishingScene } from '../../types';
import { DEFAULT_HERO_SLIDES } from '../../lib/supabase';

interface HeroCanvasProps {
  slides?: FurnishingScene[];
  children?: React.ReactNode;
}

export const HeroCanvas: React.FC<HeroCanvasProps> = ({ slides, children }) => {
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState<number | null>(0);

  const rawScenes = slides && slides.length > 0 ? slides : DEFAULT_HERO_SLIDES;
  const scenes = rawScenes.filter((s) => s.isVisible !== false);
  const validScenes = scenes.length > 0 ? scenes : DEFAULT_HERO_SLIDES;

  const safeIndex = activeSceneIndex < validScenes.length ? activeSceneIndex : 0;
  const currentScene = validScenes[safeIndex];

  return (
    <div className="relative w-full min-h-[640px] sm:min-h-[700px] lg:min-h-[780px] overflow-hidden bg-[#0F1714] flex items-center">
      {/* Full-Width Background Furnishing Image */}
      <img
        key={currentScene.id}
        src={currentScene.image}
        alt={currentScene.title}
        className="absolute inset-0 w-full h-full object-cover object-center brightness-105 animate-in fade-in duration-700"
      />

      {/* Light Directional Gradient Overlays for Left Text Legibility Only */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0F1714]/80 via-[#0F1714]/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0F1714]/45 via-transparent to-transparent" />

      {/* Interactive Material Hotspot Pins (Positioned over Right Showcase Area on Desktop) */}
      <div className="hidden lg:block absolute inset-y-0 right-0 w-1/2 pointer-events-none z-30">
        {currentScene.hotspots &&
          currentScene.hotspots.map((spot, idx) => {
            const isActive = activeHotspot === idx;
            return (
              <div
                key={spot.id || idx}
                style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 pointer-events-auto z-30"
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveHotspot(isActive ? null : idx);
                  }}
                  className="relative p-1.5 flex items-center justify-center focus:outline-none cursor-pointer"
                  aria-label={`Inspect ${spot.label}`}
                >
                  <span className="pointer-events-none absolute w-8 h-8 rounded-full bg-[#C9A56A]/40 animate-ping" />
                  <span
                    className={`w-7 h-7 rounded-full border-2 border-[#E9DFD1] flex items-center justify-center shadow-2xl transition-all duration-300 ${
                      isActive ? 'bg-[#C9A56A] scale-125' : 'bg-[#0F1714]/85 hover:bg-[#C9A56A]'
                    }`}
                  >
                    <Eye className={`w-3.5 h-3.5 ${isActive ? 'text-[#0F1714]' : 'text-[#C9A56A]'}`} />
                  </span>
                </button>

                {isActive && (
                  <div className="pointer-events-none z-40 absolute left-1/2 bottom-full mb-3 transform -translate-x-1/2 w-60 glass-panel-dark rounded-2xl p-3.5 border border-[#C9A56A]/40 shadow-2xl animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <div className="flex items-center justify-between pb-1.5 border-b border-white/10 mb-1.5">
                      <span className="text-[10px] uppercase tracking-widest text-[#C9A56A] font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-[#C9A56A]" /> {spot.origin}
                      </span>
                    </div>
                    <h5 className="font-serif text-sm font-semibold text-[#E9DFD1]">{spot.label}</h5>
                    <p className="text-[11px] text-[#B3C0B8] mt-1 font-light leading-relaxed">
                      {spot.detail}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
      </div>

      {/* Foreground Content Container */}
      <div className="relative z-20 pointer-events-none w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-7 pointer-events-auto">{children}</div>

          {/* Right Scene Switcher & Location Info */}
          <div className="lg:col-span-5 pointer-events-none flex flex-col items-start lg:items-end justify-end space-y-4">
            {validScenes.length > 1 && (
              <div className="pointer-events-auto flex items-center space-x-1.5 glass-panel-dark p-1.5 rounded-full border border-white/15 shadow-xl max-w-full overflow-x-auto">
                <span className="hidden sm:inline-flex items-center gap-1 pl-2.5 pr-1 text-[10px] uppercase tracking-widest text-[#C9A56A] font-semibold">
                  <Sparkles className="w-3 h-3" />
                </span>
                {validScenes.map((scene, idx) => (
                  <button
                    key={scene.id}
                    onClick={() => {
                      setActiveSceneIndex(idx);
                      setActiveHotspot(0);
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-[11px] font-semibold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                      safeIndex === idx
                        ? 'bg-[#C9A56A] text-[#0F1714] shadow-md'
                        : 'text-[#E9DFD1] hover:text-[#C9A56A] hover:bg-white/10'
                    }`}
                  >
                    {scene.title.split(' ')[0]}
                  </button>
                ))}
              </div>
            )}

            <div className="pointer-events-auto w-full sm:w-auto lg:max-w-sm glass-panel-dark rounded-2xl p-4 sm:p-5 border border-[#C9A56A]/35 shadow-2xl flex items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center space-x-1.5 text-[10px] text-[#C9A56A] uppercase tracking-widest font-semibold">
                  <MapPin className="w-3 h-3" />
                  <span>{currentScene.location}</span>
                </div>
                <h4 className="font-serif text-lg sm:text-xl text-[#E9DFD1] font-normal leading-snug">
                  {currentScene.title}
                </h4>
                <p className="text-[11px] text-[#B3C0B8] font-light line-clamp-2">
                  {currentScene.tagline}
                </p>
              </div>
              {validScenes.length > 1 && (
                <button
                  onClick={() => {
                    setActiveSceneIndex((safeIndex + 1) % validScenes.length);
                    setActiveHotspot(0);
                  }}
                  className="w-9 h-9 rounded-full bg-[#C9A56A] text-[#0F1714] flex items-center justify-center hover:bg-[#E6C894] transition-all cursor-pointer shadow-lg shrink-0"
                  title="Next Scene"
                  aria-label="Next Hero Scene"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
