import React, { useState } from 'react';
import { Menu, X, MessageCircle, Instagram, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/bakeryData';

interface NavbarProps {
  onOpenOrderModal?: (cakeName?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenOrderModal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Spotlight Cakes', href: '#spotlight' },
    { name: 'Menu', href: '#menu' },
    { name: 'Custom Cakes', href: '#custom' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 p-4 sm:p-6 pointer-events-none">
      <div className="max-w-7xl mx-auto flex items-center justify-end">
        {/* Hamburger Menu Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="pointer-events-auto p-3.5 rounded-full bg-white/90 hover:bg-white text-rose-900 border border-pink-200/90 backdrop-blur-md shadow-lg shadow-pink-900/10 transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center focus:outline-none"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6 text-rose-800" /> : <Menu className="w-6 h-6 text-rose-800" />}
        </button>
      </div>

      {/* Slide-out / Dropdown Navigation Menu */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto max-w-xs sm:max-w-sm ml-auto mt-3 bg-white/98 backdrop-blur-xl border border-pink-200/90 rounded-3xl p-6 shadow-2xl shadow-rose-900/15 animate-fadeIn">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-rose-100">
            <span className="font-serif text-lg font-bold text-[#3d1e28]">Navigation</span>
            <button 
              onClick={() => setMobileMenuOpen(false)}
              className="p-1 rounded-full text-rose-400 hover:text-rose-700"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-col gap-2 max-h-[60vh] overflow-y-auto pr-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#3d1e28] hover:text-rose-600 py-2 border-b border-rose-50 transition-colors flex items-center justify-between"
              >
                <span>{link.name}</span>
                <span className="text-pink-400 text-xs">→</span>
              </a>
            ))}

            <div className="pt-3 flex flex-col gap-2.5">
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=Hi%20Cake%20Story%20By%20Megha,%20I%20want%20to%20order%20a%20custom%20cake.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-center text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Order on WhatsApp</span>
              </a>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={BUSINESS_INFO.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 rounded-xl bg-pink-50 border border-pink-200 text-rose-900 text-center text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-pink-100 transition-all"
                >
                  <Instagram className="w-3.5 h-3.5 text-pink-600" />
                  <span>Instagram</span>
                </a>
                <a
                  href={`tel:${BUSINESS_INFO.phone1}`}
                  className="py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-center text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-rose-100 transition-all"
                >
                  <Phone className="w-3.5 h-3.5 text-rose-600" />
                  <span>Call Us</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

