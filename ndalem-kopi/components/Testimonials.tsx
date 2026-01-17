
import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h3 className="text-amber-600 font-semibold tracking-widest uppercase text-sm mb-2">Apa Kata Mereka?</h3>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-wood mb-4">Ulasan Pengunjung</h2>
          <div className="flex justify-center text-amber-500 gap-1 mb-6">
            {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={24} />)}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative group hover:-translate-y-2 transition-transform">
              <Quote className="absolute top-6 right-8 text-amber-100 group-hover:text-amber-200" size={48} />
              
              <div className="flex text-amber-400 mb-4">
                {[...Array(t.rating)].map((_, i) => <Star key={i} fill="currentColor" size={14} />)}
              </div>
              
              <p className="text-gray-600 italic mb-6 leading-relaxed relative z-10">
                "{t.comment}"
              </p>
              
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-700 font-bold mr-4">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-wood">{t.name}</h4>
                  <p className="text-xs text-gray-400">Pengunjung Terverifikasi</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-500 text-sm mb-4 italic">Berdasarkan lebih dari 5.500+ ulasan positif di Google</p>
          <div className="flex justify-center gap-4">
            <span className="px-4 py-1 bg-white border border-gray-200 rounded-full text-xs font-semibold text-gray-600">Makanan Enak</span>
            <span className="px-4 py-1 bg-white border border-gray-200 rounded-full text-xs font-semibold text-gray-600">Suasana Nyaman</span>
            <span className="px-4 py-1 bg-white border border-gray-200 rounded-full text-xs font-semibold text-gray-600">Keluarga</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
