import React from 'react';
import { Instagram, Heart, MessageCircle, ExternalLink } from 'lucide-react';
import { INSTAGRAM_POSTS, BUSINESS_INFO } from '../data/bakeryData';

export const InstagramSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-[#fdf2f5] text-[#3d1e28] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100 border border-pink-200 text-rose-800 text-xs font-bold uppercase tracking-widest mb-4">
            <Instagram className="w-3.5 h-3.5 text-pink-600" />
            <span>Follow Us On Instagram</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-extrabold text-[#3d1e28] tracking-tight mb-4">
            @cakestory<span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-pink-600 to-amber-600 italic">_by_megha</span>
          </h2>

          <p className="text-[#4a2830] text-sm sm:text-base leading-relaxed mb-8">
            Daily cake decorating reels, behind-the-scenes baking stories, and customer party celebrations!
          </p>

          <a
            href={BUSINESS_INFO.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-pink-600 via-rose-500 to-amber-500 text-white font-bold text-xs uppercase tracking-widest shadow-lg shadow-pink-500/20 hover:scale-105 active:scale-95 transition-all duration-300"
          >
            <Instagram className="w-4 h-4" />
            <span>Follow {BUSINESS_INFO.instagramHandle}</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80" />
          </a>
        </div>

        {/* Instagram Feed Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {INSTAGRAM_POSTS.map((post) => (
            <a
              key={post.id}
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative rounded-2xl bg-white overflow-hidden border border-rose-200 hover:border-pink-300 transition-all duration-500 hover:shadow-xl hover:shadow-pink-200/30 shadow-sm"
            >
              <div className="h-[160px] sm:h-[180px] md:h-[210px] overflow-hidden bg-rose-50/80 flex items-center justify-center p-2">
                <img
                  src={post.image}
                  alt="Cake Story Instagram Post"
                  className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300 p-6 flex flex-col justify-between">
                <p className="text-xs text-white font-sans line-clamp-4 leading-relaxed">
                  {post.caption}
                </p>

                <div className="flex items-center justify-between text-xs text-pink-300 font-semibold pt-4 border-t border-white/20">
                  <span className="flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5 fill-pink-500 text-pink-500" />
                    {post.likes}
                  </span>
                  <span className="flex items-center gap-1 text-white">
                    <MessageCircle className="w-3.5 h-3.5" />
                    {post.comments}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
};
