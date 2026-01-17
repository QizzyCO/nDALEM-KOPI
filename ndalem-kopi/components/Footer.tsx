
import React from 'react';
import { Facebook, Instagram, MessageCircle } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

const Footer: React.FC = () => {
  const joinLink = "https://api.whatsapp.com/send/?phone=6285725602118&text=Halo%2C+saya+ingin+bergabung+dengan+nDalem+Kopi+dan+melampirkan+lamaran.&type=phone_number&app_absent=0";

  return (
    <footer className="bg-wood text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <a href="#home" className="text-3xl font-serif font-bold mb-6 block">
              nDalem <span className="text-amber-600">KOPI</span>
            </a>
            <p className="text-gray-400 max-w-sm mb-8 leading-relaxed">
              Destinasi kuliner Solo dengan konsep masakan Jawa prasmanan autentik dan pusat oleh-oleh terlengkap. Rasakan kehangatan tradisi dalam setiap hidangan.
            </p>
            <div className="flex space-x-5">
              <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-amber-600 transition-colors">
                <Facebook size={20} />
              </a>
              <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-amber-600 transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-serif font-bold mb-6 text-amber-500">Tautan</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#home" className="hover:text-white transition-colors">Beranda</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">Tentang Kami</a></li>
              <li><a href="#menu" className="hover:text-white transition-colors">Menu Pilihan</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Lokasi & Kontak</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-serif font-bold mb-6 text-amber-500">Tagline</h4>
            <p className="text-gray-400 italic font-serif text-lg leading-snug mb-8">
              "Traditional Javanese Taste & Coffee Experience"
            </p>
            <div className="pt-2">
              <a 
                href={joinLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all transform hover:-translate-y-1 shadow-lg active:scale-95"
              >
                <MessageCircle size={16} />
                ingin bergabung? gabung sekarang
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-center items-center gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} nDalem KOPI. Hak Cipta Dilindungi.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
