import React from 'react';
import { ChefHat, Star, Heart, MapPin, Phone, Instagram, Navigation } from 'lucide-react';
import { BUSINESS_INFO } from '../data/bakeryData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#3d1e28] text-rose-100 border-t border-rose-300/30 pt-16 pb-8 relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-64 bg-pink-500/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-rose-900/50">
          
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-block p-2 bg-white rounded-2xl shadow-md border border-rose-200">
              <img
                src="/images/logo.png"
                alt="Cake Story By Megha Official Logo"
                className="w-[150px] sm:w-[170px] h-auto object-contain"
              />
            </div>

            <p className="text-xs text-rose-200/80 leading-relaxed max-w-sm">
              "{BUSINESS_INFO.tagline}" Pune’s premier cake studio specializing in 100% fresh cream, custom theme cakes, and luxury handcrafted wedding desserts.
            </p>

            <div className="flex items-center gap-2 text-xs text-rose-200">
              <div className="flex text-amber-300">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-300" />
                ))}
              </div>
              <span className="font-semibold text-white">⭐ {BUSINESS_INFO.rating} Rating ({BUSINESS_INFO.reviewCount}+ Google Reviews)</span>
            </div>

            {/* Quick Action Buttons in Footer */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <a
                href={BUSINESS_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-pink-500/20 border border-pink-400/40 text-pink-200 text-xs font-bold hover:bg-pink-500/30 transition-all"
              >
                <Instagram className="w-3.5 h-3.5 text-pink-300" />
                <span>Instagram</span>
              </a>
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-200 text-xs font-bold hover:bg-amber-500/30 transition-all"
              >
                <Navigation className="w-3.5 h-3.5 text-amber-300" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-serif font-bold text-white text-sm uppercase tracking-wider">Quick Navigation</h4>
            <ul className="space-y-2 text-xs text-rose-200/80">
              <li><a href="#hero" className="hover:text-pink-300 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-pink-300 transition-colors">About Story</a></li>
              <li><a href="#spotlight" className="hover:text-pink-300 transition-colors">Spotlight Cakes</a></li>
              <li><a href="#menu" className="hover:text-pink-300 transition-colors">Full Menu</a></li>
              <li><a href="#custom" className="hover:text-pink-300 transition-colors">Custom Themes</a></li>
              <li><a href="#gallery" className="hover:text-pink-300 transition-colors">Photo Gallery</a></li>
              <li><a href="#reviews" className="hover:text-pink-300 transition-colors">Customer Reviews</a></li>
              <li><a href="#faq" className="hover:text-pink-300 transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Flavors */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif font-bold text-white text-sm uppercase tracking-wider">Popular Flavors</h4>
            <ul className="space-y-2 text-xs text-rose-200/80">
              <li className="flex items-center gap-1.5"><span className="text-pink-400">•</span> Rasmalai Cake</li>
              <li className="flex items-center gap-1.5"><span className="text-pink-400">•</span> Chocolate Truffle</li>
              <li className="flex items-center gap-1.5"><span className="text-pink-400">•</span> Red Velvet Deluxe</li>
              <li className="flex items-center gap-1.5"><span className="text-pink-400">•</span> Nutella & Walnut</li>
              <li className="flex items-center gap-1.5"><span className="text-pink-400">•</span> Blueberry & Fruitella</li>
              <li className="flex items-center gap-1.5"><span className="text-pink-400">•</span> Kulfi Faluda & Mava</li>
            </ul>
          </div>

          {/* Studio Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif font-bold text-white text-sm uppercase tracking-wider">Bakery Location</h4>
            <div className="space-y-2.5 text-xs text-rose-200/90">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-pink-300 shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-pink-300 shrink-0" />
                <span>{BUSINESS_INFO.phone1} / {BUSINESS_INFO.phone2}</span>
              </p>
              <p className="flex items-center gap-2">
                <Instagram className="w-4 h-4 text-pink-300 shrink-0" />
                <a href={BUSINESS_INFO.instagram} target="_blank" rel="noopener noreferrer" className="hover:underline text-pink-200 font-bold">
                  {BUSINESS_INFO.instagramHandle}
                </a>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-rose-300/70 gap-4">
          <p>© {new Date().getFullYear()} {BUSINESS_INFO.name}. All Rights Reserved. Crafted with care in Dighi, Pune.</p>
          <p className="flex items-center gap-1">
            <span>Handcrafted with</span>
            <Heart className="w-3.5 h-3.5 text-pink-400 fill-pink-400" />
            <span>for your sweet celebrations</span>
          </p>
        </div>

      </div>
    </footer>
  );
};
