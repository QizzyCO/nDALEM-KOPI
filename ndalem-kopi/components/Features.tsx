
import React from 'react';
import { FEATURES, POPULAR_FOR } from '../constants';

const Features: React.FC = () => {
  return (
    <section className="py-20 bg-wood text-white overflow-hidden relative">
      {/* Decorative pattern */}
      <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-1/2 -translate-y-1/2">
        <svg width="400" height="400" viewBox="0 0 100 100">
           <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
           <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="1" />
           <path d="M50 15 L50 85 M15 50 L85 50" stroke="currentColor" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Layanan & Fasilitas Kami</h2>
          <div className="h-1 w-20 bg-amber-500 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-8 mb-20">
          {FEATURES.map((feature) => (
            <div key={feature.id} className="flex flex-col items-center group transition-all">
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-4 border border-white/20 group-hover:bg-amber-600 group-hover:border-amber-500 transition-all duration-300">
                {feature.icon}
              </div>
              <p className="text-sm font-medium text-center text-gray-300 group-hover:text-white">{feature.label}</p>
            </div>
          ))}
        </div>

        <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10">
          <h3 className="text-xl font-serif mb-6 text-center italic text-amber-200">Populer Untuk:</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {POPULAR_FOR.map((item) => (
              <span 
                key={item} 
                className="px-4 py-2 bg-white/10 hover:bg-amber-600/30 border border-white/20 rounded-full text-sm font-medium transition-colors cursor-default"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
