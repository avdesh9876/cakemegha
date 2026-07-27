import React from 'react';
import { MessageCircle, Star, Sparkles, ArrowRight } from 'lucide-react';
import { FEATURED_CAKES, BUSINESS_INFO } from '../data/bakeryData';

interface SpotlightProps {
  onOpenOrderModal: (cakeName?: string) => void;
}

export const SpotlightCakes: React.FC<SpotlightProps> = ({ onOpenOrderModal }) => {
  return (
    <section id="spotlight" className="py-20 lg:py-28 bg-[#fdf2f5] text-[#3d1e28] relative overflow-hidden">
      {/* Background Decorative Soft Lights */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-pink-200/40 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-rose-200/40 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-100 border border-rose-200 text-rose-800 text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5 text-pink-600" />
            <span>Masterpiece Creations</span>
          </div>
          
          <h2 className="font-serif text-3xl sm:text-5xl font-extrabold text-[#3d1e28] tracking-tight mb-4">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-pink-600 to-amber-600 italic">Signature Cakes</span>
          </h2>
          
          <p className="text-[#4a2830] text-sm sm:text-base leading-relaxed">
            Our most requested luxury spotlight cakes, handcrafted with artisan precision, rich cocoa, and 100% fresh cream for unforgettable celebrations.
          </p>
        </div>

        {/* Spotlight Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3 md:gap-4 lg:gap-6">
          {FEATURED_CAKES.map((cake) => (
            <div
              key={cake.id}
              className="group relative rounded-2xl bg-white border border-rose-200 overflow-hidden hover:border-pink-300 transition-all duration-500 hover:shadow-xl hover:shadow-pink-200/30 flex flex-col justify-between shadow-sm h-full"
            >
              {/* Image & Badges Container */}
              <div className="relative h-[160px] sm:h-[175px] md:h-[195px] lg:h-[210px] overflow-hidden bg-rose-50/80 flex items-center justify-center p-2">
                <img
                  src={cake.image}
                  alt={cake.name}
                  className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                  referrerPolicy="no-referrer"
                />
                
                {/* Image Soft Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />

                {/* Premium Ribbon Badge */}
                {cake.ribbonText && (
                  <div className="absolute top-2 left-2 z-10">
                    <span className="inline-block px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white text-[9px] sm:text-[10px] lg:text-[11px] font-extrabold uppercase tracking-widest shadow-md">
                      {cake.ribbonText}
                    </span>
                  </div>
                )}

                {/* Rating Badge */}
                <div className="absolute top-2 right-2 z-10 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full bg-white/95 border border-pink-200 backdrop-blur-md flex items-center gap-1 text-[10px] sm:text-xs text-[#3d1e28] font-bold shadow-sm">
                  <Star className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-amber-400 text-amber-400" />
                  <span>{cake.rating.toFixed(1)}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-2.5 sm:p-4 lg:p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-sm sm:text-base lg:text-lg font-bold text-[#3d1e28] group-hover:text-rose-700 transition-colors mb-1 line-clamp-1 sm:line-clamp-2">
                    {cake.name}
                  </h3>

                  <p className="text-[11px] sm:text-xs text-[#5c3542] leading-tight sm:leading-relaxed mb-3 line-clamp-2">
                    {cake.description}
                  </p>
                </div>

                {/* Footer: Price & CTA */}
                <div className="pt-2 border-t border-rose-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1.5 sm:gap-2">
                  <div>
                    <span className="block text-[8px] sm:text-[9px] lg:text-[10px] text-[#7a4c5a] uppercase tracking-widest font-bold">Starting Price</span>
                    <span className="font-serif text-sm sm:text-base lg:text-lg font-extrabold text-rose-800">
                      ₹{cake.startingPrice} <span className="text-[9px] sm:text-[10px] font-sans text-[#7a4c5a] font-normal">/ 500g</span>
                    </span>
                  </div>

                  <button
                    onClick={() => onOpenOrderModal(cake.name)}
                    className="w-full sm:w-auto px-2 sm:px-3 lg:px-4 py-1.5 sm:py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] sm:text-xs uppercase tracking-wider shadow-md shadow-emerald-600/20 transition-all duration-300 active:scale-95 flex items-center justify-center gap-1 shrink-0"
                  >
                    <MessageCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-white text-emerald-600 shrink-0" />
                    <span className="truncate">Order Now</span>
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Bottom CTA Banner */}
        <div className="mt-16 text-center">
          <p className="text-sm text-[#5c3542] mb-4">
            Looking for something uniquely tailored to your party theme?
          </p>
          <a
            href="#custom"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-rose-300 text-rose-900 hover:bg-rose-50 text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-sm"
          >
            <span>Explore Special Custom Theme Cakes</span>
            <ArrowRight className="w-4 h-4 text-rose-600" />
          </a>
        </div>

      </div>
    </section>
  );
};
