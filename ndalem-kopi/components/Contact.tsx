
import React from 'react';
import { MapPin, Phone, Clock, ExternalLink } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <h3 className="text-amber-600 font-semibold tracking-widest uppercase text-sm mb-2">Kunjungi Kami</h3>
            <h2 className="text-4xl font-serif font-bold text-wood mb-8">Lokasi & Kontak</h2>
            
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-700">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-wood text-lg mb-1">Alamat</h4>
                  <p className="text-gray-600 leading-relaxed">
                    Jl. Raya Sanggrahan No.39, Watuburik, Wonorejo, Gondangrejo, Karanganyar, Jawa Tengah 57188
                  </p>
                  <a 
                    href="https://www.google.com/maps/search/?api=1&query=nDalem+KOPI+Karanganyar" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center text-amber-700 font-semibold hover:text-amber-800 transition-colors"
                  >
                    Buka di Google Maps <ExternalLink size={16} className="ml-1" />
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-700">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-wood text-lg mb-1">Jam Operasional</h4>
                  <p className="text-gray-600">Setiap Hari: 07.00 – 21.00 WIB</p>
                  <p className="text-xs text-gray-400 mt-1">*Buka selama hari libur nasional</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-700">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-wood text-lg mb-1">Hubungi Kami</h4>
                  <p className="text-gray-600 mb-2">WhatsApp: 0813-2827-7457</p>
                  <div className="flex flex-wrap gap-3">
                    <a 
                      href="https://wa.me/6281328277457" 
                      className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-full text-sm font-bold shadow-md transition-all"
                    >
                      WhatsApp Kami
                    </a>
                    <a 
                      href="https://gofood.co.id/solo/restaurant/ndalem-kopi-solo-anyar-wonorejo-37b87bbb-3ac2-4c64-ae70-f976fe291866?as=gmaps"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-full text-sm font-bold shadow-md transition-all"
                    >
                      Pesan via GoFood
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="h-[450px] rounded-3xl overflow-hidden shadow-2xl border-8 border-gray-50">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3955.449724267333!2d110.8283153!3d-7.5258267!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a13f3b2d7be63%3A0x93bf7f27beaa07b8!2snDalem%20Kopi!5e0!3m2!1sid!2sid!4v1768586781139!5m2!1sid!2sid" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="nDalem KOPI Location"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
