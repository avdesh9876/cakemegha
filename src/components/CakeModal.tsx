import React, { useState, useEffect } from 'react';
import { X, MessageCircle, Sparkles, Check } from 'lucide-react';
import { BUSINESS_INFO } from '../data/bakeryData';

interface CakeModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCakeName?: string;
}

export const CakeModal: React.FC<CakeModalProps> = ({ isOpen, onClose, initialCakeName }) => {
  const [cakeName, setCakeName] = useState('');
  const [weight, setWeight] = useState('500g');
  const [isEggless, setIsEggless] = useState(true);
  const [customText, setCustomText] = useState('');
  const [date, setDate] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (initialCakeName) {
      setCakeName(initialCakeName);
    } else {
      setCakeName('Custom Customized Cake');
    }
  }, [initialCakeName, isOpen]);

  if (!isOpen) return null;

  const handleSendOrder = (e: React.FormEvent) => {
    e.preventDefault();

    const text = `*New Cake Order / Inquiry*%0A` +
      `*Cake Name/Theme:* ${cakeName}%0A` +
      `*Weight:* ${weight}%0A` +
      `*Recipe:* ${isEggless ? '100% Eggless' : 'Regular'}%0A` +
      `*Text on Cake:* ${customText ? `"${customText}"` : 'None'}%0A` +
      `*Preferred Delivery Date:* ${date || 'As soon as possible'}%0A` +
      `*Special Notes:* ${notes || 'None'}`;

    const url = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${text}`;
    window.open(url, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-lg bg-white border border-rose-200 rounded-3xl p-6 sm:p-8 shadow-2xl my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2.5 rounded-full bg-pink-50 border border-pink-200 text-[#3d1e28] hover:bg-pink-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-6">
          <img
            src="/images/logo.png"
            alt="Cake Story By Megha Logo"
            className="w-[120px] h-auto object-contain mb-3"
          />
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-100 border border-pink-200 text-rose-800 text-[10px] uppercase font-bold tracking-widest mb-2">
            <Sparkles className="w-3 h-3 text-pink-600" />
            <span>Direct WhatsApp Order</span>
          </div>

          <h3 className="font-serif text-2xl font-bold text-[#3d1e28]">
            Customize & Order Cake
          </h3>
          <p className="text-xs text-[#5c3542] mt-1">
            Specify your custom requirements below. We will send you instant WhatsApp confirmation!
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSendOrder} className="space-y-4 text-left">
          
          {/* Cake Selection */}
          <div>
            <label className="block text-xs font-bold text-[#3d1e28] uppercase tracking-wider mb-1">
              Cake Name / Theme *
            </label>
            <input
              type="text"
              required
              value={cakeName}
              onChange={(e) => setCakeName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-pink-50/30 border border-rose-200 text-[#3d1e28] text-xs focus:outline-none focus:border-pink-500"
            />
          </div>

          {/* Weight & Recipe Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#3d1e28] uppercase tracking-wider mb-1">
                Weight *
              </label>
              <select
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-pink-50/30 border border-rose-200 text-[#3d1e28] text-xs focus:outline-none focus:border-pink-500"
              >
                <option value="500g">500 Grams (½ kg)</option>
                <option value="1kg">1 KG</option>
                <option value="1.5kg">1.5 KG</option>
                <option value="2kg">2 KG</option>
                <option value="3kg+ Tier">3 KG+ Tier Cake</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#3d1e28] uppercase tracking-wider mb-1">
                Recipe Preference
              </label>
              <button
                type="button"
                onClick={() => setIsEggless(!isEggless)}
                className={`w-full py-2.5 px-3 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                  isEggless
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                    : 'bg-pink-50/30 border-rose-200 text-[#3d1e28]'
                }`}
              >
                <Check className={`w-3.5 h-3.5 ${isEggless ? 'opacity-100 text-emerald-600' : 'opacity-0'}`} />
                <span>100% Eggless</span>
              </button>
            </div>
          </div>

          {/* Custom Message On Cake */}
          <div>
            <label className="block text-xs font-bold text-[#3d1e28] uppercase tracking-wider mb-1">
              Message to Write on Cake
            </label>
            <input
              type="text"
              placeholder='e.g. "Happy Birthday Riya!"'
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-pink-50/30 border border-rose-200 text-[#3d1e28] placeholder-rose-300 text-xs focus:outline-none focus:border-pink-500"
            />
          </div>

          {/* Date */}
          <div>
            <label className="block text-xs font-bold text-[#3d1e28] uppercase tracking-wider mb-1">
              Required Delivery / Pickup Date
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-pink-50/30 border border-rose-200 text-[#3d1e28] text-xs focus:outline-none focus:border-pink-500"
            />
          </div>

          {/* Notes */}
          <div>
            <label className="block text-xs font-bold text-[#3d1e28] uppercase tracking-wider mb-1">
              Design Instructions / Color Theme
            </label>
            <textarea
              rows={3}
              placeholder="Any specific design requests, color palette, or extra toppers..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-pink-50/30 border border-rose-200 text-[#3d1e28] placeholder-rose-300 text-xs focus:outline-none focus:border-pink-500"
            />
          </div>

          {/* Order Action */}
          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-emerald-600/20 hover:scale-[1.01] transition-all flex items-center justify-center gap-2 mt-4"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            <span>Confirm Order on WhatsApp</span>
          </button>
        </form>

      </div>
    </div>
  );
};
