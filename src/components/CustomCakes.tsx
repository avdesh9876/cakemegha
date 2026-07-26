import React from 'react';
import { Sparkles, MessageCircle, Info } from 'lucide-react';
import { SPECIAL_CUSTOM_CAKES } from '../data/bakeryData';

interface CustomCakesProps {
  onOpenOrderModal: (serviceName?: string) => void;
}

export const CustomCakes: React.FC<CustomCakesProps> = ({ onOpenOrderModal }) => {
  return (
    <section id="custom" className="py-20 lg:py-28 bg-[#fdf2f5] text-[#3d1e28] relative overflow-hidden">
      {/* Background Soft Glow */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-pink-200/30 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100 border border-pink-200 text-rose-800 text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5 text-pink-600" />
            <span>Bespoke Cake Artistry</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-extrabold text-[#3d1e28] tracking-tight mb-4">
            Special <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-pink-600 to-amber-600 italic">Custom Cakes</span>
          </h2>

          <p className="text-[#4a2830] text-sm sm:text-base leading-relaxed">
            From 3D fondant structures and edible photo prints to grand multi-tier wedding cakes—we turn your unique theme ideas into edible reality.
          </p>
        </div>

        {/* Important Disclosure Banner */}
        <div className="mb-12 p-4 sm:p-5 rounded-2xl bg-white border border-rose-200 text-rose-950 flex items-center justify-center gap-3 text-center text-xs sm:text-sm font-semibold shadow-sm">
          <Info className="w-5 h-5 text-pink-600 shrink-0 hidden sm:block" />
          <span>
            💡 <strong>Note:</strong> Theme Cakes and Fondant Cakes are fully customized. Final pricing depends on design complexity, weight, and intricate handcrafted detailing.
          </span>
        </div>

        {/* 12 Custom Service Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {SPECIAL_CUSTOM_CAKES.map((service) => (
            <div
              key={service.id}
              className="group rounded-2xl bg-white border border-rose-200 overflow-hidden hover:border-pink-300 transition-all duration-500 hover:shadow-xl hover:shadow-pink-200/30 flex flex-col justify-between shadow-sm"
            >
              {/* Image Container */}
              <div className="relative h-48 overflow-hidden bg-rose-50">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

                {service.badge && (
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white text-[10px] font-extrabold uppercase tracking-widest shadow-md">
                    {service.badge}
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#3d1e28] group-hover:text-rose-700 transition-colors mb-2">
                    {service.title}
                  </h3>

                  <p className="text-xs text-[#5c3542] leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <button
                  onClick={() => onOpenOrderModal(`Custom Theme Inquiry: ${service.title}`)}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-sm flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-white" />
                  <span>Inquire {service.title}</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
