import React, { useState } from 'react';
import { MapPin, Phone, MessageCircle, Instagram, Clock, Sparkles, CheckCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/bakeryData';

export const ContactSection: React.FC = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    occasion: 'Birthday',
    weight: '500g',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);

    // Pre-fill WhatsApp message
    const waText = `*New Website Cake Order Inquiry*%0A` +
      `*Name:* ${formData.name}%0A` +
      `*Phone:* ${formData.phone}%0A` +
      `*Event Date:* ${formData.date}%0A` +
      `*Occasion:* ${formData.occasion}%0A` +
      `*Weight:* ${formData.weight}%0A` +
      `*Details/Theme:* ${formData.message}`;

    const waUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${waText}`;

    setTimeout(() => {
      window.open(waUrl, '_blank');
    }, 500);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#fef6f8] text-[#3d1e28] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex justify-center mb-4">
            <div className="p-2 bg-white rounded-full shadow-md border border-rose-200">
              <img
                src="/images/logo.png"
                alt="Cake Story By Megha Official Logo"
                className="w-[150px] sm:w-[170px] h-auto object-contain rounded-full"
              />
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100 border border-pink-200 text-rose-800 text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5 text-pink-600" />
            <span>Connect & Order</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-extrabold text-[#3d1e28] tracking-tight mb-4">
            Visit & Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-pink-600 to-amber-600 italic">Our Studio</span>
          </h2>

          <p className="text-[#4a2830] text-sm sm:text-base leading-relaxed">
            Have a custom cake design in mind or want to reserve your event date? Get in touch with Megha directly via phone, WhatsApp, or form!
          </p>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Contact Cards & Info */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Contact Cards */}
            <div className="p-6 rounded-2xl bg-white border border-rose-200 shadow-sm hover:border-pink-300 transition-colors">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-pink-50 border border-pink-200 text-pink-700 shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-base text-[#3d1e28] mb-1">Bakery Studio Location</h3>
                  <p className="text-xs text-[#4a2830] leading-relaxed font-sans mb-3">
                    {BUSINESS_INFO.address}
                  </p>
                  <a
                    href="https://maps.google.com/?q=A607+Gaikwad+Nagar+Dighi+Pune"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-rose-800 underline font-bold hover:text-pink-600"
                  >
                    Open in Google Maps →
                  </a>
                </div>
              </div>
            </div>

            {/* Phone & WhatsApp Card */}
            <div className="p-6 rounded-2xl bg-white border border-rose-200 shadow-sm hover:border-pink-300 transition-colors">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-pink-50 border border-pink-200 text-pink-700 shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-serif font-bold text-base text-[#3d1e28] mb-2">Direct Phone Numbers</h3>
                  <div className="space-y-2">
                    <a
                      href={`tel:${BUSINESS_INFO.phone1}`}
                      className="block text-xs text-[#3d1e28] font-mono font-bold hover:underline flex items-center justify-between p-2 rounded-lg bg-pink-50/50 border border-pink-200"
                    >
                      <span>Primary: {BUSINESS_INFO.phone1}</span>
                      <span className="text-[10px] uppercase text-rose-900 font-bold bg-pink-200/60 px-2 py-0.5 rounded">Call</span>
                    </a>
                    <a
                      href={`tel:${BUSINESS_INFO.phone2}`}
                      className="block text-xs text-[#3d1e28] font-mono font-bold hover:underline flex items-center justify-between p-2 rounded-lg bg-pink-50/50 border border-pink-200"
                    >
                      <span>Alternate: {BUSINESS_INFO.phone2}</span>
                      <span className="text-[10px] uppercase text-rose-900 font-bold bg-pink-200/60 px-2 py-0.5 rounded">Call</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Social & Hours */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-white border border-rose-200 shadow-sm flex items-center gap-3">
                <Clock className="w-5 h-5 text-pink-600 shrink-0" />
                <div>
                  <h4 className="font-serif font-bold text-xs text-[#3d1e28]">Working Hours</h4>
                  <p className="text-[11px] text-[#5c3542]">{BUSINESS_INFO.workingHours}</p>
                </div>
              </div>

              <a
                href={BUSINESS_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-white border border-rose-200 shadow-sm hover:border-pink-400 flex items-center gap-3 transition-colors group"
              >
                <Instagram className="w-5 h-5 text-pink-600 group-hover:scale-110 transition-transform shrink-0" />
                <div>
                  <h4 className="font-serif font-bold text-xs text-[#3d1e28]">Instagram Studio</h4>
                  <p className="text-[11px] text-pink-700 font-bold">{BUSINESS_INFO.instagramHandle}</p>
                </div>
              </a>
            </div>

            {/* Google Map Embed */}
            <div className="rounded-2xl overflow-hidden border border-rose-200 shadow-sm h-64 bg-white">
              <iframe
                title="Cake Story By Megha Location Map"
                src={BUSINESS_INFO.googleMapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="transition-all duration-500"
              />
            </div>

          </div>

          {/* Right Column: Custom Order Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-rose-200 shadow-md relative">
              
              <h3 className="font-serif text-2xl font-bold text-[#3d1e28] mb-2">
                Send Custom Cake Inquiry
              </h3>

              <p className="text-xs text-[#5c3542] leading-relaxed mb-8">
                Fill out your party details below and hit send—your order inquiry will open directly on WhatsApp with pre-filled details for instant response!
              </p>

              {formSubmitted && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>Inquiry formatted! Opening WhatsApp directly...</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#3d1e28] uppercase tracking-wider mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Priya Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-pink-50/30 border border-rose-200 text-[#3d1e28] placeholder-rose-300 text-xs focus:outline-none focus:border-pink-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#3d1e28] uppercase tracking-wider mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +91 9876543210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-pink-50/30 border border-rose-200 text-[#3d1e28] placeholder-rose-300 text-xs focus:outline-none focus:border-pink-500 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#3d1e28] uppercase tracking-wider mb-1.5">
                      Event Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-pink-50/30 border border-rose-200 text-[#3d1e28] text-xs focus:outline-none focus:border-pink-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#3d1e28] uppercase tracking-wider mb-1.5">
                      Occasion
                    </label>
                    <select
                      value={formData.occasion}
                      onChange={(e) => setFormData({ ...formData, occasion: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-pink-50/30 border border-rose-200 text-[#3d1e28] text-xs focus:outline-none focus:border-pink-500 transition-colors"
                    >
                      <option value="Birthday">Birthday</option>
                      <option value="Wedding">Wedding</option>
                      <option value="Anniversary">Anniversary</option>
                      <option value="Baby Shower">Baby Shower</option>
                      <option value="Engagement">Engagement</option>
                      <option value="Corporate Event">Corporate Event</option>
                      <option value="Custom Theme">Custom Theme</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#3d1e28] uppercase tracking-wider mb-1.5">
                      Weight
                    </label>
                    <select
                      value={formData.weight}
                      onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-pink-50/30 border border-rose-200 text-[#3d1e28] text-xs focus:outline-none focus:border-pink-500 transition-colors"
                    >
                      <option value="500g">500 Grams (½ kg)</option>
                      <option value="1kg">1 KG</option>
                      <option value="2kg">2 KG</option>
                      <option value="3kg+ Multi-tier">3 KG+ Multi-tier</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#3d1e28] uppercase tracking-wider mb-1.5">
                    Describe Design / Theme / Flavor Preference
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Describe your design idea, favorite color theme, photo print requests, or reference link..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-pink-50/30 border border-rose-200 text-[#3d1e28] placeholder-rose-300 text-xs focus:outline-none focus:border-pink-500 transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-emerald-600/20 hover:scale-[1.01] active:scale-95 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Send Inquiry via WhatsApp</span>
                </button>
              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
