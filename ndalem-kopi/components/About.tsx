
import React from 'react';
import { Star, ShieldCheck, CheckCircle2 } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-cream overflow-hidden scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative group reveal">
            <div className="absolute -inset-4 bg-amber-100 rounded-2xl rotate-2 group-hover:rotate-1 transition-transform duration-500" />
            <img 
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLzdowdQWvkdsca4wFEY9_moNrVZzcMf3cWw&s" 
              alt="nDalem KOPI Harmoni Tradisi" 
              className="relative rounded-xl shadow-2xl object-cover h-[500px] w-full transition-transform duration-700 group-hover:scale-[1.02]"
            />
          </div>

          <div className="space-y-8 reveal">
            <div>
              <h3 className="text-amber-600 font-semibold tracking-widest uppercase text-sm mb-2 stagger-item">Cerita Kami</h3>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-wood mb-6 stagger-item">Harmoni Tradisi & Cita Rasa Solo</h2>
              <p className="text-gray-600 leading-relaxed text-lg stagger-item">
                nDalem Kopi adalah destinasi kuliner khas Solo yang menghadirkan pengalaman makan autentik dengan konsep masakan Jawa prasmanan. Kami menyajikan beragam hidangan tradisional seperti tengkleng, nasi liwet, serabi, serta aneka sayur, oseng-oseng, dan lauk khas Jawa yang kaya rasa. 
              </p>
              <p className="text-gray-600 leading-relaxed text-lg mt-4 font-medium italic stagger-item">
                Menu tradisional disajikan di tempat santai di paviliun genting & teras taman.
              </p>
              <p className="text-gray-600 leading-relaxed text-lg mt-4 stagger-item">
                Selain tempat makan, nDalem Kopi juga merupakan one-stop shopping untuk berbagai oleh-oleh khas Solo. Dengan suasana yang nyaman dan nuansa khas Jawa, nDalem Kopi menjadi pilihan tepat untuk menikmati hidangan lezat sekaligus membawa pulang kenangan dari Kota Solo.
              </p>
            </div>

            <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100 stagger-item">
              <h4 className="text-wood font-bold mb-3 flex items-center gap-2">
                <CheckCircle2 size={20} className="text-amber-600" />
                Opsi Layanan
              </h4>
              <p className="text-amber-900 font-medium">
                Tempat duduk di area terbuka · Ruang makan pribadi · Musik live
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 stagger-item">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:shadow-md transition-shadow">
                <div className="flex text-amber-500 mb-2">
                  <Star fill="currentColor" size={20} />
                  <span className="ml-1 text-2xl font-bold text-wood">4.3</span>
                </div>
                <p className="text-sm text-gray-500 font-medium">5.550+ ulasan Google</p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:shadow-md transition-shadow">
                <p className="text-sm font-semibold text-gray-400 mb-1">Rentang Harga</p>
                <p className="text-xl font-bold text-wood">Rp 25k – 50k</p>
                <p className="text-xs text-gray-400">per orang</p>
              </div>
            </div>

            <div className="flex items-center space-x-4 bg-accent/5 p-4 rounded-lg border border-accent/10 stagger-item">
              <ShieldCheck className="text-accent animate-pulse" size={32} />
              <div>
                <p className="font-bold text-accent">100% Halal Certified</p>
                <p className="text-sm text-accent/80">Kami menjamin seluruh bahan dan proses pengolahan sesuai syariat.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
