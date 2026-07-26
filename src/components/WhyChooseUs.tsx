import React from 'react';
import { 
  Sparkles, Crown, ShieldCheck, Palette, Tag, Truck, 
  Heart, Wand2, Clock, ThumbsUp 
} from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/bakeryData';

export const WhyChooseUs: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-pink-600" />;
      case 'Crown': return <Crown className="w-6 h-6 text-pink-600" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-pink-600" />;
      case 'Palette': return <Palette className="w-6 h-6 text-pink-600" />;
      case 'Tag': return <Tag className="w-6 h-6 text-pink-600" />;
      case 'Truck': return <Truck className="w-6 h-6 text-pink-600" />;
      case 'Heart': return <Heart className="w-6 h-6 text-pink-600" />;
      case 'Wand2': return <Wand2 className="w-6 h-6 text-pink-600" />;
      case 'Clock': return <Clock className="w-6 h-6 text-pink-600" />;
      case 'ThumbsUp': return <ThumbsUp className="w-6 h-6 text-pink-600" />;
      default: return <Sparkles className="w-6 h-6 text-pink-600" />;
    }
  };

  return (
    <section id="why-us" className="py-20 lg:py-28 bg-[#fef6f8] text-[#3d1e28] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100 border border-pink-200 text-rose-800 text-xs font-bold uppercase tracking-widest mb-4">
            <Crown className="w-3.5 h-3.5 text-pink-600" />
            <span>The Gold Standard</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-extrabold text-[#3d1e28] tracking-tight mb-4">
            Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-pink-600 to-amber-600 italic">Cake Story By Megha</span>
          </h2>

          <p className="text-[#4a2830] text-sm sm:text-base leading-relaxed">
            We don't just bake cakes—we craft luxurious centerpiece art that delights every guest and makes your special milestone unforgettable.
          </p>
        </div>

        {/* 10 Feature Icon Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {WHY_CHOOSE_US.map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-white border border-rose-200 hover:border-pink-300 transition-all duration-300 hover:shadow-xl hover:shadow-pink-200/30 hover:-translate-y-1.5 group flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-pink-50 border border-pink-200 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-pink-100 transition-all">
                  {getIcon(item.icon)}
                </div>

                <h3 className="font-serif text-base font-bold text-[#3d1e28] group-hover:text-rose-700 transition-colors mb-2">
                  {item.title}
                </h3>

                <p className="text-xs text-[#5c3542] leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-rose-100 text-[10px] uppercase font-mono tracking-widest text-pink-700 font-bold">
                Guaranteed Quality
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
