
import React, { useState } from 'react';
import { MENU_ITEMS } from '../constants';
import { MenuCategory } from '../types';
import { Download, ChevronRight } from 'lucide-react';

const Menu: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<MenuCategory | 'Semua'>('Semua');

  const categories = ['Semua', ...Object.values(MenuCategory)];

  const filteredItems = activeCategory === 'Semua' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 reveal">
          <div className="max-w-xl stagger-item">
            <h3 className="text-amber-600 font-semibold tracking-widest uppercase text-sm mb-2">Daftar Rasa</h3>
            <h2 className="text-4xl font-serif font-bold text-wood mb-4">Menu Pilihan Kami</h2>
            <p className="text-gray-600">
              Dari resep warisan leluhur hingga racikan kopi modern, kami menyajikan yang terbaik untuk lidah Anda. Setiap hidangan disiapkan dengan bahan segar pilihan.
            </p>
          </div>
          <div className="flex gap-4 stagger-item">
            <button className="flex items-center gap-2 bg-wood text-white px-6 py-3 rounded-full hover:bg-amber-900 transition-all hover:-translate-y-1 shadow-lg active:scale-95 self-start md:self-auto">
              <Download size={18} />
              Full Menu (PDF)
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex overflow-x-auto pb-4 mb-10 no-scrollbar gap-2 -mx-4 px-4 reveal">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat as any)}
              className={`whitespace-nowrap px-6 py-2.5 rounded-full text-sm font-semibold transition-all border stagger-item ${
                activeCategory === cat 
                ? 'bg-amber-600 text-white border-amber-600 shadow-md transform scale-105' 
                : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-amber-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 reveal">
          {filteredItems.map((item, idx) => (
            <div 
              key={item.id} 
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 group flex flex-col h-full hover:-translate-y-2"
              style={{ transitionDelay: `${idx * 50}ms` }}
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={item.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=400'} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                {item.isPopular && (
                  <div className="absolute top-4 left-4">
                    <span className="bg-amber-500 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-lg">
                      Favorit
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                   <p className="text-white text-xs font-medium">Klik untuk detail</p>
                </div>
              </div>
              
              <div className="p-6 flex-grow flex flex-col">
                <div className="flex justify-between items-start mb-3">
                  <h4 className="text-lg font-bold text-wood group-hover:text-amber-700 transition-colors leading-tight">{item.name}</h4>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed mb-4 flex-grow">
                  {item.description}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                  <span className="text-amber-600 font-bold text-lg">{item.price}</span>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{item.category}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center reveal">
          <button className="inline-flex items-center gap-2 text-wood font-bold border-b-2 border-amber-500 pb-1 hover:text-amber-600 transition-all group stagger-item">
            Lihat Seluruh Menu Digital <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Menu;
