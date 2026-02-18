
import React from 'react';
import { ShoppingCart, Menu, Sparkles, MapPin } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenAI: () => void;
  onOpenLocator: () => void;
}

const Header: React.FC<HeaderProps> = ({ cartCount, onOpenCart, onOpenAI, onOpenLocator }) => {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center text-white">
              <Sparkles size={24} />
            </div>
            <span className="font-brand text-xl tracking-tighter text-zinc-900 hidden sm:block">
              GASTRO<span className="text-orange-600">FLASH</span>
            </span>
          </div>

          <nav className="hidden md:flex space-x-8 font-semibold text-zinc-600">
            <a href="#menu" className="hover:text-orange-600 transition-colors">Menu</a>
            <a href="#custom" className="hover:text-orange-600 transition-colors">Dream Burger</a>
            <button onClick={onOpenLocator} className="hover:text-orange-600 transition-colors flex items-center gap-1">
              <MapPin size={18} /> Locations
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <button 
              onClick={onOpenAI}
              className="flex items-center gap-2 px-4 py-2 bg-orange-100 text-orange-700 rounded-full font-bold hover:bg-orange-200 transition-colors"
            >
              <Sparkles size={18} />
              <span className="hidden sm:inline">AI Chef</span>
            </button>
            <button 
              onClick={onOpenCart}
              className="relative p-2 text-zinc-600 hover:text-orange-600 transition-colors"
            >
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-orange-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
            <button className="md:hidden p-2 text-zinc-600">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
