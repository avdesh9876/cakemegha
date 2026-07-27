import React, { useState } from 'react';
import { Search, MessageCircle, Sparkles } from 'lucide-react';
import { MENU_ITEMS, BUSINESS_INFO } from '../data/bakeryData';

interface MenuProps {
  onOpenOrderModal: (cakeName?: string) => void;
}

export const MenuSection: React.FC<MenuProps> = ({ onOpenOrderModal }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedWeight, setSelectedWeight] = useState<'500g' | '1kg'>('500g');

  const categories = [
    { id: 'all', label: 'All Flavors' },
    { id: 'chocolate', label: 'Rich Chocolates' },
    { id: 'fruit', label: 'Fresh Fruits' },
    { id: 'fusion', label: 'Indian Fusion & Kulfi' },
    { id: 'classic', label: 'Classic Favorites' },
    { id: 'special', label: 'Specialty Delights' },
  ];

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="menu" className="py-20 lg:py-28 bg-[#fef6f8] text-[#3d1e28] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100 border border-pink-200 text-rose-800 text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5 text-pink-600" />
            <span>Handcrafted Flavors</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-extrabold text-[#3d1e28] tracking-tight mb-4">
            Our Luxury <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-pink-600 to-amber-600 italic">Cake Menu</span>
          </h2>

          <p className="text-[#4a2830] text-sm sm:text-base leading-relaxed">
            All cakes are available in 100% Eggless recipes, baked fresh with 100% fresh cream and premium ingredients.
          </p>
        </div>

        {/* Search & Weight Switcher Controls */}
        <div className="max-w-4xl mx-auto mb-10 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Search Box */}
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-rose-500 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search cake flavor (e.g. Rasmalai, Truffle, Mango)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white border border-rose-200 text-[#3d1e28] placeholder-rose-400 text-xs focus:outline-none focus:border-pink-400 transition-colors shadow-sm"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-pink-600 font-bold hover:text-rose-800"
              >
                Clear
              </button>
            )}
          </div>

          {/* Weight Price Toggle */}
          <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-white border border-rose-200 shadow-sm">
            <span className="text-xs text-[#5c3542] font-bold px-2">Select Weight:</span>
            <button
              onClick={() => setSelectedWeight('500g')}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedWeight === '500g'
                  ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-md'
                  : 'text-[#5c3542] hover:text-[#3d1e28]'
              }`}
            >
              500 Grams (½ kg)
            </button>
            <button
              onClick={() => setSelectedWeight('1kg')}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedWeight === '1kg'
                  ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-md'
                  : 'text-[#5c3542] hover:text-[#3d1e28]'
              }`}
            >
              1 KG
            </button>
          </div>

        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-start md:justify-center gap-2 overflow-x-auto pb-4 mb-12 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-300 border ${
                selectedCategory === cat.id
                  ? 'bg-pink-500 text-white border-pink-500 shadow-md'
                  : 'bg-white border-rose-200 text-[#4a2830] hover:bg-rose-50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-rose-200 shadow-sm">
            <p className="text-[#3d1e28] font-serif text-lg mb-2">No cakes found matching "{searchQuery}"</p>
            <p className="text-xs text-[#5c3542] mb-4">Try searching another flavor or category!</p>
            <button
              onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
              className="px-4 py-2 rounded-xl bg-pink-100 text-rose-900 border border-pink-200 text-xs font-bold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {filteredItems.map((item) => {
              const currentPrice = selectedWeight === '500g' ? item.price500g : item.price1kg;

              return (
                <div
                  key={item.id}
                  className="group rounded-2xl bg-white border border-rose-200 overflow-hidden hover:border-pink-300 transition-all duration-500 hover:shadow-xl hover:shadow-pink-200/30 flex flex-col justify-between shadow-sm h-full"
                >
                  {/* Large Cake Image */}
                  <div className="relative h-[160px] sm:h-[180px] md:h-[210px] overflow-hidden bg-rose-50/80 flex items-center justify-center p-2">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />

                    {/* Eggless Badge */}
                    <div className="absolute top-2 left-2 z-10 px-1.5 py-0.5 rounded bg-white/90 border border-emerald-500 text-[9px] sm:text-[10px] text-emerald-800 font-bold flex items-center gap-1 backdrop-blur-sm shadow-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                      <span>100% Eggless</span>
                    </div>

                    {/* Popular / Tags */}
                    {item.popular && (
                      <div className="absolute top-2 right-2 z-10 px-1.5 py-0.5 rounded bg-gradient-to-r from-rose-500 to-pink-500 text-white text-[9px] sm:text-[10px] font-extrabold uppercase tracking-widest shadow-md">
                        Popular
                      </div>
                    )}
                  </div>

                  {/* Cake Details */}
                  <div className="p-3 sm:p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif text-sm sm:text-base md:text-lg font-bold text-[#3d1e28] group-hover:text-rose-700 transition-colors mb-1 line-clamp-1 sm:line-clamp-2">
                        {item.name}
                      </h3>

                      <p className="text-[11px] sm:text-xs text-[#5c3542] leading-tight sm:leading-relaxed mb-3 line-clamp-2">
                        {item.description}
                      </p>
                    </div>

                    {/* Price Breakdown & WhatsApp CTA */}
                    <div className="pt-2 sm:pt-3 border-t border-rose-100">
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-2 sm:mb-3 gap-1">
                        <div>
                          <span className="text-[10px] sm:text-[11px] text-[#7a4c5a] font-bold">Price ({selectedWeight}):</span>
                          <div className="text-sm sm:text-lg font-serif font-extrabold text-rose-800">
                            ₹{currentPrice}
                          </div>
                        </div>

                        {/* Dual Price Hint */}
                        <div className="text-[9px] sm:text-[11px] text-pink-700 font-mono font-semibold flex sm:block gap-2">
                          <span>500g: ₹{item.price500g}</span>
                          <span>1kg: ₹{item.price1kg}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => onOpenOrderModal(`${item.name} (${selectedWeight} - ₹${currentPrice})`)}
                        className="w-full py-2 sm:py-2.5 px-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] sm:text-xs uppercase tracking-wider transition-all duration-300 shadow-md shadow-emerald-600/20 active:scale-95 flex items-center justify-center gap-1 sm:gap-2"
                      >
                        <MessageCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-white text-emerald-600 shrink-0" />
                        <span className="truncate">Order on WhatsApp</span>
                      </button>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        )}

        {/* Note on Customization */}
        <div className="mt-12 p-6 rounded-2xl bg-white border border-rose-200 shadow-sm text-center max-w-3xl mx-auto">
          <p className="text-xs sm:text-sm text-rose-900 font-serif leading-relaxed font-semibold">
            ✨ Don't see your specific flavor or need a multi-tiered combination? We create customized flavor profiles and bespoke tier combinations. Contact us directly on WhatsApp!
          </p>
        </div>

      </div>
    </section>
  );
};
