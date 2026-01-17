
import React from 'react';
import { AMBIANCE_IMAGES } from '../constants';

const Ambiance: React.FC = () => {
  return (
    <section id="ambiance" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
          <div className="order-2 lg:order-1">
            <h3 className="text-amber-600 font-semibold tracking-widest uppercase text-sm mb-2">Filosofi & Ruang</h3>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-wood mb-6">Cerita & Suasana Kami</h2>
            <p className="text-gray-600 leading-relaxed text-lg mb-6">
              Di nDalem KOPI, kami percaya bahwa pengalaman kuliner yang sempurna lahir dari keseimbangan antara rasa, tradisi, dan ketenangan. Terinspirasi oleh arsitektur Joglo yang agung, setiap sudut restoran kami dirancang untuk membawa Anda kembali ke akar budaya Jawa yang hangat.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg mb-6">
              Baik Anda mencari tempat yang romantis untuk pasangan, atau area terbuka yang luas dan aman untuk kumpul keluarga besar, nDalem KOPI menyediakan ruang yang inklusif bagi semua. Taman kami yang asri menjadi pelarian sempurna dari hiruk-pikuk kota, tempat di mana percakapan mengalir sama nikmatnya dengan kopi kami.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
              <div>
                <h4 className="font-bold text-wood">Keluarga</h4>
                <p className="text-sm text-gray-500">Area bermain luas & ramah anak.</p>
              </div>
              <div>
                <h4 className="font-bold text-wood">Pasangan</h4>
                <p className="text-sm text-gray-500">Sudut romantis dengan lampu temaram.</p>
              </div>
            </div>
          </div>
          
          <div className="order-1 lg:order-2 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <img src={AMBIANCE_IMAGES[0].url} alt={AMBIANCE_IMAGES[0].title} className="w-full h-48 sm:h-64 object-cover rounded-2xl shadow-lg transform -rotate-1" />
              <img src={AMBIANCE_IMAGES[1].url} alt={AMBIANCE_IMAGES[1].title} className="w-full h-48 sm:h-80 object-cover rounded-2xl shadow-lg transform rotate-2" />
            </div>
            <div className="space-y-4 pt-8">
              <img src={AMBIANCE_IMAGES[2].url} alt={AMBIANCE_IMAGES[2].title} className="w-full h-48 sm:h-80 object-cover rounded-2xl shadow-lg transform rotate-1" />
              <img src={AMBIANCE_IMAGES[3].url} alt={AMBIANCE_IMAGES[3].title} className="w-full h-48 sm:h-64 object-cover rounded-2xl shadow-lg transform -rotate-2" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Ambiance;
