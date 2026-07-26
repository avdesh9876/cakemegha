import React from 'react';
import { MessageCircle, Phone, Sparkles, Star, ChevronDown, Award, Heart, Shield, Instagram, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/bakeryData';
import heroCakeImg from '../assets/images/pink_luxury_hero_1785011387592.jpg';

interface HeroProps {
  onOpenOrderModal?: (cakeName?: string) => void;
}

export const Hero: React.FC<HeroProps> = () => {
  return (
    <section id="hero" className="relative min-h-screen pt-16 pb-16 sm:pt-20 lg:pt-24 lg:pb-20 flex items-center justify-center overflow-hidden bg-[#fdf2f5]">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroCakeImg}
          alt="Premium Luxury Pink Celebration Cake - Cake Story By Megha"
          className="w-full h-full object-cover object-center scale-105"
          style={{ backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}
        />
        {/* Soft Pink & Cream Transparent Overlay (No Black Overlay) */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#2c0f18]/85 via-[#3d1a24]/65 to-[#2c0f18]/60 backdrop-brightness-[0.88]" />
        
        {/* Soft Rose Glow Particles Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(#f472b6_1px,transparent_1px)] [background-size:32px_32px] opacity-20 pointer-events-none" />
      </div>

      {/* Floating Decorative Glow */}
      <div className="absolute top-1/4 left-10 w-32 h-32 bg-pink-400/20 rounded-full blur-3xl pointer-events-none animate-float" />
      <div className="absolute bottom-1/3 right-10 w-40 h-40 bg-rose-400/20 rounded-full blur-3xl pointer-events-none animate-float-delayed" />

      {/* Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        
        {/* Official Studio Logo Badge in Hero */}
        <div className="flex justify-center mb-5 sm:mb-6">
          <div className="p-2 sm:p-3 bg-white/95 rounded-full shadow-md border border-pink-200/90 backdrop-blur-md transition-transform duration-300 hover:scale-105">
            <img
              src="/images/logo.png"
              alt="Cake Story By Megha Official Logo"
              className="w-[130px] sm:w-[150px] md:w-[190px] lg:w-[210px] h-auto object-contain rounded-full"
            />
          </div>
        </div>

        {/* Rating Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 border border-pink-200/80 backdrop-blur-md shadow-lg mb-6">
          <div className="flex items-center text-amber-500">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
            ))}
          </div>
          <span className="text-xs font-bold text-[#3d1e28] tracking-wide">
            ⭐ {BUSINESS_INFO.rating} Rating ({BUSINESS_INFO.reviewCount}+ Google Reviews)
          </span>
          <span className="hidden sm:inline-block text-rose-300">•</span>
          <span className="hidden sm:inline-block text-xs font-semibold text-rose-800">
            Dighi, Pune
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-4 leading-tight drop-shadow-md">
          Cake Story <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-200 via-rose-200 to-amber-100 italic">By Megha</span>
        </h1>

        {/* Subtitle */}
        <p className="font-serif text-xl sm:text-2xl md:text-3xl text-pink-100 font-semibold tracking-wide mb-6 max-w-3xl mx-auto drop-shadow-sm">
          Premium Customized Cakes for Every Celebration
        </p>

        {/* Description */}
        <p className="text-sm sm:text-base md:text-lg text-pink-50 max-w-2xl mx-auto mb-9 leading-relaxed font-sans font-medium drop-shadow-sm">
          Freshly baked and beautifully designed cakes for birthdays, anniversaries, weddings, baby showers, engagements, and every special celebration.
        </p>

        {/* Hero Action Buttons (5 Buttons) */}
        <div className="flex flex-wrap items-center justify-center gap-3 max-w-3xl mx-auto mb-12">
          {/* 1. Order on WhatsApp */}
          <a
            href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=Hi%20Cake%20Story%20By%20Megha,%20I%20want%20to%20order%20a%20customized%20cake.`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-emerald-900/30 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 group"
          >
            <MessageCircle className="w-4 h-4 fill-white text-emerald-600 group-hover:rotate-12 transition-transform" />
            <span>Order on WhatsApp</span>
          </a>

          {/* 2. Explore Menu */}
          <a
            href="#menu"
            className="px-6 py-3.5 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-bold text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-rose-900/30 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
          >
            <span>Explore Menu</span>
          </a>

          {/* 3. Call Now */}
          <a
            href={`tel:${BUSINESS_INFO.phone1}`}
            className="px-5 py-3.5 rounded-full bg-white/90 hover:bg-white text-rose-950 font-bold text-xs sm:text-sm uppercase tracking-wider shadow-md hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
          >
            <Phone className="w-4 h-4 text-rose-700" />
            <span>Call Now</span>
          </a>

          {/* 4. Follow on Instagram */}
          <a
            href={BUSINESS_INFO.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3.5 rounded-full bg-gradient-to-r from-purple-600 via-pink-600 to-rose-500 hover:opacity-95 text-white font-bold text-xs sm:text-sm tracking-wider shadow-lg hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
          >
            <Instagram className="w-4 h-4 text-white" />
            <span>Follow on Instagram</span>
          </a>

          {/* 5. Get Directions */}
          <a
            href={BUSINESS_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3.5 rounded-full bg-amber-100 hover:bg-amber-200 text-amber-950 font-bold text-xs sm:text-sm tracking-wider shadow-md hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
          >
            <MapPin className="w-4 h-4 text-amber-800" />
            <span>Get Directions</span>
          </a>
        </div>

        {/* Quick Highlights / Badges Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-4xl mx-auto pt-6 border-t border-rose-300/30 text-white text-xs">
          <div className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-white/15 backdrop-blur-md border border-white/20">
            <Sparkles className="w-4 h-4 text-pink-300 shrink-0" />
            <span className="font-semibold text-pink-50">100% Fresh Cream</span>
          </div>
          <div className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-white/15 backdrop-blur-md border border-white/20">
            <Heart className="w-4 h-4 text-rose-300 shrink-0" />
            <span className="font-semibold text-pink-50">100% Eggless Option</span>
          </div>
          <div className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-white/15 backdrop-blur-md border border-white/20">
            <Award className="w-4 h-4 text-amber-300 shrink-0" />
            <span className="font-semibold text-pink-50">Handcrafted Daily</span>
          </div>
          <div className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-white/15 backdrop-blur-md border border-white/20">
            <Shield className="w-4 h-4 text-pink-300 shrink-0" />
            <span className="font-semibold text-pink-50">On-Time Delivery</span>
          </div>
        </div>

        {/* Down Arrow */}
        <a href="#about" className="inline-block mt-10 text-pink-200 hover:text-white animate-bounce transition-colors">
          <ChevronDown className="w-8 h-8 mx-auto" />
        </a>
      </div>
    </section>
  );
};
