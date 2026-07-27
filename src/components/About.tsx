import React from 'react';
import { Sparkles, CheckCircle2, ChefHat } from 'lucide-react';
import { BUSINESS_INFO } from '../data/bakeryData';

export const About: React.FC = () => {
  const highlights = [
    "Fresh Ingredients",
    "Premium Quality",
    "Customized Cakes",
    "Handcrafted Designs",
    "Fresh Cream",
    "Luxury Decoration",
    "Home-style Taste",
    "Made with Love",
    "Affordable Luxury"
  ];

  return (
    <section id="about" className="py-20 lg:py-28 bg-[#fef6f8] text-[#3d1e28] relative overflow-hidden">
      {/* Background Accent Soft Glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-pink-200/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-rose-200/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image Stack / Artisan Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Rose Gold Border Frame Accent */}
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-pink-300 via-rose-200 to-amber-200 blur-sm" />
              
              <div className="relative rounded-2xl overflow-hidden border border-rose-200 bg-rose-50/80 shadow-xl flex items-center justify-center h-[450px] p-2">
                <img
                  src="/images/custom-craft-cake.jpg"
                  alt="Crafting Custom Cakes By Megha"
                  className="w-full h-full object-contain object-center transform hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3d1e28]/50 via-transparent to-transparent pointer-events-none" />
                
                {/* Floating Artisan Badge */}
                <div className="absolute bottom-6 left-6 right-6 p-3 rounded-xl bg-white/95 border border-pink-200/80 backdrop-blur-md flex items-center gap-3 shadow-lg">
                  <div className="w-12 h-12 rounded-full p-0.5 bg-rose-100 border border-rose-200 flex items-center justify-center shrink-0">
                    <img src="/images/logo.png" alt="Cake Story By Megha Logo" className="w-full h-full object-contain rounded-full" />
                  </div>
                  <div>
                    <h4 className="font-serif text-[#3d1e28] font-bold text-base">Megha</h4>
                    <p className="text-xs text-rose-600 uppercase tracking-widest font-bold">Master Cake Artist & Founder</p>
                  </div>
                </div>
              </div>

              {/* Top-Right Experience Badge */}
              <div className="absolute -top-5 -right-5 bg-gradient-to-br from-pink-500 to-rose-500 text-white rounded-2xl p-4 shadow-xl border border-pink-200 hidden sm:block">
                <div className="flex items-center gap-1 text-white font-bold text-2xl font-serif">
                  <span>⭐ 4.8</span>
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-pink-100">
                  Google Verified
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Story & Highlights */}
          <div className="lg:col-span-7">
            
            {/* Eyebrow Label */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-100 border border-pink-200 text-rose-800 text-xs font-bold uppercase tracking-widest mb-4">
              <Sparkles className="w-3.5 h-3.5 text-pink-600" />
              <span>Our Artisanal Journey</span>
            </div>

            {/* Title */}
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#3d1e28] tracking-tight mb-6 leading-tight">
              Crafting Edible Memories with <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-pink-600 to-amber-600 italic">Passion & Love</span>
            </h2>

            {/* Narrative Body */}
            <div className="space-y-4 text-[#4a2830] text-base leading-relaxed mb-8">
              <p>
                Welcome to <strong className="text-rose-900 font-bold">{BUSINESS_INFO.name}</strong>, Pune’s boutique destination for luxury handcrafted customized cakes. Founded by passion-driven baker Megha, our studio transforms your sweetest dreams into centerpiece cake creations that taste as heavenly as they look.
              </p>
              <p>
                We believe that every milestone—whether a 1st birthday, a golden anniversary, a dream wedding, or an intimate weekend gathering—deserves a cake made with absolute perfection. From choosing the finest Belgian chocolate to whipping 100% fresh cream daily, we compromise on nothing.
              </p>
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
              {highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-rose-200/80 hover:border-pink-300 transition-all duration-300 shadow-sm group"
                >
                  <CheckCircle2 className="w-4 h-4 text-pink-500 shrink-0 group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-bold text-[#3d1e28] transition-colors">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Bottom Quote Box */}
            <div className="p-5 rounded-2xl bg-white border border-rose-200 shadow-md relative">
              <p className="font-serif italic text-rose-900 text-sm sm:text-base leading-relaxed">
                "{BUSINESS_INFO.tagline} We combine five-star international cake aesthetics with the comforting warmth of home-style baking."
              </p>
              <p className="text-xs text-pink-700 font-bold uppercase tracking-wider mt-2 text-right">
                — Cake Story By Megha
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
