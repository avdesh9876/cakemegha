import React, { useState } from 'react';
import { Sparkles, Heart, Eye, X, ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';
import { GALLERY_PHOTOS, BUSINESS_INFO } from '../data/bakeryData';

interface GalleryProps {
  onOpenOrderModal: (cakeName?: string) => void;
}

export const Gallery: React.FC<GalleryProps> = ({ onOpenOrderModal }) => {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const tabs = [
    { id: 'all', label: 'All Creations' },
    { id: 'birthday', label: 'Birthday Wonders' },
    { id: 'wedding', label: 'Wedding & Anniversary' },
    { id: 'theme', label: 'Kids & Custom Themes' },
    { id: 'fondant', label: '3D Fondant Art' },
  ];

  const filteredPhotos = GALLERY_PHOTOS.filter((photo) => {
    if (activeTab === 'all') return true;
    return photo.category === activeTab;
  });

  const currentPhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  const handleNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length);
    }
  };

  const handlePrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length);
    }
  };

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-[#fdf2f5] text-[#3d1e28] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100 border border-pink-200 text-rose-800 text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5 text-pink-600" />
            <span>Visual Showcase</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-extrabold text-[#3d1e28] tracking-tight mb-4">
            Photo <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-pink-600 to-amber-600 italic">Gallery</span>
          </h2>

          <p className="text-[#4a2830] text-sm sm:text-base leading-relaxed">
            Real customer cakes baked fresh at Cake Story By Megha. Click any photo to expand in full high-definition lightbox preview.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-300 border ${
                activeTab === tab.id
                  ? 'bg-pink-500 text-white border-pink-500 shadow-md'
                  : 'bg-white border-rose-200 text-[#4a2830] hover:bg-rose-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Masonry / Grid Container */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {filteredPhotos.map((photo, idx) => (
            <div
              key={photo.id}
              onClick={() => setLightboxIndex(idx)}
              className="group relative rounded-2xl bg-white overflow-hidden border border-rose-200 hover:border-pink-300 transition-all duration-500 cursor-pointer shadow-sm hover:shadow-xl hover:shadow-pink-200/30"
            >
              <div className="h-[160px] sm:h-[180px] md:h-[210px] overflow-hidden bg-rose-50/80 flex items-center justify-center p-2">
                <img
                  src={photo.image}
                  alt={photo.title}
                  className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-end">
                <h4 className="font-serif text-sm font-bold text-white mb-1">
                  {photo.title}
                </h4>
                <div className="flex items-center justify-between text-xs text-rose-200">
                  <span className="inline-flex items-center gap-1 text-pink-300 font-medium">
                    <Heart className="w-3.5 h-3.5 fill-pink-400 text-pink-400" />
                    {photo.likes}
                  </span>
                  <span className="inline-flex items-center gap-1 text-white font-semibold">
                    <Eye className="w-3.5 h-3.5" />
                    Preview
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {currentPhoto && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
          
          {/* Close Button */}
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-6 right-6 p-3 rounded-full bg-white/90 border border-rose-200 text-[#3d1e28] hover:bg-white transition-colors z-50 shadow-md"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Prev Button */}
          <button
            onClick={handlePrev}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/90 border border-rose-200 text-[#3d1e28] hover:bg-white transition-colors z-50 shadow-md"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Next Button */}
          <button
            onClick={handleNext}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/90 border border-rose-200 text-[#3d1e28] hover:bg-white transition-colors z-50 shadow-md"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Modal Content Card */}
          <div className="max-w-4xl w-full bg-white rounded-3xl border border-rose-200 overflow-hidden shadow-2xl flex flex-col md:flex-row">
            
            {/* Image Section */}
            <div className="md:w-3/5 bg-rose-50 max-h-[70vh] md:max-h-[80vh] overflow-hidden flex items-center justify-center">
              <img
                src={currentPhoto.image}
                alt={currentPhoto.title}
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Info Section */}
            <div className="md:w-2/5 p-6 sm:p-8 flex flex-col justify-between border-t md:border-t-0 md:border-l border-rose-100">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-pink-100 border border-pink-200 text-rose-800 text-[10px] uppercase font-bold tracking-widest mb-3">
                  {currentPhoto.category}
                </span>

                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#3d1e28] mb-4">
                  {currentPhoto.title}
                </h3>

                <p className="text-xs text-[#5c3542] leading-relaxed mb-6">
                  Handcrafted custom cake designed with 100% fresh cream and premium ingredients by Cake Story By Megha in Dighi, Pune.
                </p>

                <div className="flex items-center gap-3 text-xs text-rose-800 font-bold mb-6">
                  <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
                  <span>{currentPhoto.likes} people loved this design</span>
                </div>
              </div>

              {/* Order Similar Cake Button */}
              <button
                onClick={() => {
                  const cakeTitle = currentPhoto.title;
                  setLightboxIndex(null);
                  onOpenOrderModal(`Order similar design to: ${cakeTitle}`);
                }}
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider shadow-md shadow-emerald-600/20 hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Order This Design</span>
              </button>
            </div>

          </div>

        </div>
      )}
    </section>
  );
};
