import React, { useState, useEffect } from 'react';
import { MessageCircle, Phone, Instagram, ArrowUp } from 'lucide-react';
import { BUSINESS_INFO } from '../data/bakeryData';

export const FloatingActions: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-auto">
      
      {/* Scroll To Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="p-3 rounded-full bg-white border border-rose-200 text-[#3d1e28] shadow-md hover:bg-pink-100 transition-all duration-300 animate-fadeIn"
          title="Scroll To Top"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Instagram Floating Action */}
      <a
        href={BUSINESS_INFO.instagram}
        target="_blank"
        rel="noopener noreferrer"
        className="p-3.5 rounded-full bg-gradient-to-tr from-pink-600 to-rose-500 text-white shadow-lg shadow-pink-500/30 hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center"
        title="Instagram Profile"
        aria-label="Visit Instagram"
      >
        <Instagram className="w-5 h-5" />
      </a>

      {/* Phone Call Floating Action */}
      <a
        href={`tel:${BUSINESS_INFO.phone1}`}
        className="p-3.5 rounded-full bg-white border border-rose-200 text-pink-700 shadow-md hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center"
        title="Call Bakery Studio"
        aria-label="Call bakery"
      >
        <Phone className="w-5 h-5" />
      </a>

      {/* WhatsApp Floating Main Action */}
      <a
        href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=Hi%20Cake%20Story%20By%20Megha,%20I%20want%20to%20order%20a%20custom%20cake.`}
        target="_blank"
        rel="noopener noreferrer"
        className="p-4 rounded-full bg-emerald-600 text-white shadow-xl shadow-emerald-600/30 hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center group relative"
        title="Order on WhatsApp"
        aria-label="Order on WhatsApp"
      >
        <MessageCircle className="w-6 h-6 fill-white" />
        <span className="absolute right-full mr-3 px-3 py-1.5 rounded-xl bg-white text-[#3d1e28] text-xs font-bold whitespace-nowrap shadow-xl border border-rose-200 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          Order on WhatsApp
        </span>
      </a>

    </div>
  );
};
