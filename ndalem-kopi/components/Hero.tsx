
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0 transition-transform duration-[10000ms] scale-110 animate-fade-in"
        style={{ 
          backgroundImage: 'url("https://lh3.googleusercontent.com/gps-cs-s/AG0ilSxF6tayTjtO8xctNQvF7rrv8D_HpV7nOTfBVj2lQflAFj4p2VABcrlzpiqz4jR-ZLoAGKWnr9z3MBM5dfA7aRFTddy6PkrjLKe-E6MC_yp3FbJbDixFN9FfXh4YSoGk5VvhuooS=w800")' 
        }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 z-10" />

      <div className="relative z-20 text-center px-4 sm:px-6 lg:px-8 max-w-4xl">
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif text-white font-bold leading-tight mb-6 opacity-0 animate-fade-in-up">
          Rasakan Cita Rasa Jawa Asli di <span className="text-amber-500 italic block mt-2">nDalem KOPI</span>
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl mx-auto font-light leading-relaxed opacity-0 animate-fade-in-up delay-200">
          Kuliner tradisional, kopi nikmat, dan suasana Joglo yang hangat di jantung Karanganyar.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-fade-in-up delay-500">
          <a 
            href="https://gofood.co.id/solo/restaurant/ndalem-kopi-solo-anyar-wonorejo-37b87bbb-3ac2-4c64-ae70-f976fe291866?as=gmaps" 
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-10 py-4 bg-amber-600 hover:bg-amber-700 text-white rounded-full font-bold text-lg shadow-xl transition-all transform hover:-translate-y-2 active:scale-95"
          >
            Pesan Online
          </a>
          <a 
            href="#menu" 
            className="w-full sm:w-auto px-10 py-4 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white border border-white/30 rounded-full font-bold text-lg transition-all transform hover:-translate-y-2 active:scale-95"
          >
            Lihat Menu
          </a>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-float">
        <a href="#about" className="text-white/70 hover:text-white transition-colors flex flex-col items-center gap-2">
          <span className="text-xs uppercase tracking-[0.2em] font-medium">Scroll</span>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </a>
      </div>
    </section>
  );
};

export default Hero;
