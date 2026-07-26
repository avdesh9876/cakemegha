import React from 'react';
import { Star, CheckCircle2, Sparkles, ThumbsUp } from 'lucide-react';
import { TESTIMONIALS, BUSINESS_INFO } from '../data/bakeryData';

export const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="py-20 lg:py-28 bg-[#fef6f8] text-[#3d1e28] relative overflow-hidden">
      {/* Glow Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose-200/30 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100 border border-pink-200 text-rose-800 text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5 text-pink-600" />
            <span>Verified Google Reviews</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-extrabold text-[#3d1e28] tracking-tight mb-4">
            Loved by Happy <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-pink-600 to-amber-600 italic">Families & Couples</span>
          </h2>

          {/* Rating Summary Bar */}
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-white border border-rose-200 shadow-md mt-2">
            <span className="font-serif text-3xl font-extrabold text-rose-800">4.8</span>
            <div className="text-left">
              <div className="flex items-center text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <span className="text-xs text-[#5c3542] font-semibold">
                Based on {BUSINESS_INFO.reviewCount}+ Google Reviews in Pune
              </span>
            </div>
          </div>
        </div>

        {/* Key Customer Quotes Highlights Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-12">
          {[
            "Delivery was on time.",
            "The cake taste was amazing.",
            "Decoration was beautiful.",
            "Affordable pricing & premium quality."
          ].map((phrase, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl bg-white border border-rose-200 text-center text-xs font-bold text-rose-900 flex items-center justify-center gap-2 shadow-sm"
            >
              <ThumbsUp className="w-3.5 h-3.5 text-pink-600 shrink-0" />
              <span>"{phrase}"</span>
            </div>
          ))}
        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((review) => (
            <div
              key={review.id}
              className="p-6 rounded-2xl bg-white border border-rose-200 hover:border-pink-300 transition-all duration-300 hover:shadow-xl hover:shadow-pink-200/30 flex flex-col justify-between shadow-sm"
            >
              <div>
                {/* Top Row: Stars & Google Icon */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center text-amber-400 gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>

                  <span className="text-[10px] text-rose-800 font-bold uppercase bg-pink-50 px-2.5 py-0.5 rounded-full border border-pink-200">
                    Google Review
                  </span>
                </div>

                {/* Comment */}
                <p className="text-xs sm:text-sm text-[#4a2830] leading-relaxed italic mb-6">
                  "{review.comment}"
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-4 border-t border-rose-100 flex items-center justify-between">
                <div>
                  <h4 className="font-serif font-bold text-sm text-[#3d1e28] flex items-center gap-1.5">
                    <span>{review.name}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  </h4>
                  <p className="text-[10px] text-[#7a4c5a] uppercase font-bold tracking-wider">
                    {review.occasion} • {review.date}
                  </p>
                </div>

                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-pink-500 to-rose-500 text-white font-bold text-xs flex items-center justify-center font-serif shadow-sm">
                  {review.name.charAt(0)}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
