
import React, { useState } from 'react';
import { Plus, Flame, Heart } from 'lucide-react';
import { MENU_ITEMS } from '../constants';
import { MenuItem } from '../types';

interface MenuGridProps {
  onAddToCart: (item: MenuItem) => void;
}

type MenuTab = 'Comida' | 'Bebida' | 'Postres';

const MenuGrid: React.FC<MenuGridProps> = ({ onAddToCart }) => {
  const [activeTab, setActiveTab] = useState<MenuTab>('Comida');

  const filteredItems = MENU_ITEMS.filter(item => {
    if (activeTab === 'Comida') return item.category === 'Pizza' || item.category === 'Burger';
    if (activeTab === 'Bebida') return item.category === 'Drink';
    if (activeTab === 'Postres') return item.category === 'Dessert';
    return false;
  });

  const tabs: MenuTab[] = ['Comida', 'Bebida', 'Postres'];

  return (
    <section id="menu" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <h2 className="font-brand text-4xl text-zinc-900 mb-4">Our Delicious Menu</h2>
          <p className="text-zinc-500 max-w-md">Browse our selected artisanal meals, refreshing drinks, and decadent desserts.</p>
        </div>
        
        <div className="flex bg-zinc-100 p-1 rounded-xl overflow-x-auto max-w-full">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-8 py-3 rounded-lg font-bold transition-all whitespace-nowrap min-w-[120px] ${
                activeTab === tab 
                  ? 'bg-white text-orange-600 shadow-sm' 
                  : 'text-zinc-500 hover:text-zinc-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredItems.map((item) => (
          <div key={item.id} className="group bg-white rounded-2xl overflow-hidden border border-zinc-100 hover:border-orange-200 transition-all hover:shadow-xl hover:-translate-y-1">
            <div className="relative h-48 overflow-hidden">
              <img 
                src={item.image} 
                alt={item.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                {item.badges?.map((badge, i) => (
                  <span key={i} className="px-2 py-1 bg-white/90 backdrop-blur-sm text-[10px] font-black uppercase tracking-wider rounded-md text-zinc-900 flex items-center gap-1">
                    {badge.toLowerCase().includes('spicy') && <Flame size={12} className="text-orange-600" />}
                    {badge}
                  </span>
                ))}
              </div>
              <button className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full text-zinc-400 hover:text-red-500 transition-colors">
                <Heart size={18} />
              </button>
            </div>
            
            <div className="p-5">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg text-zinc-900 leading-tight">{item.name}</h3>
                <span className="text-orange-600 font-brand text-lg">${item.price}</span>
              </div>
              <p className="text-zinc-500 text-sm mb-6 line-clamp-2">
                {item.description}
              </p>
              <button 
                onClick={() => onAddToCart(item)}
                className="w-full flex items-center justify-center gap-2 py-3 bg-zinc-900 text-white rounded-xl font-bold hover:bg-orange-600 transition-all"
              >
                <Plus size={20} />
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MenuGrid;
