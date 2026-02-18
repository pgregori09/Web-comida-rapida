
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import MenuGrid from './components/MenuGrid';
import DreamBurger from './components/DreamBurger';
import AIChefModal from './components/AIChefModal';
import CartDrawer from './components/CartDrawer';
import StoreLocator from './components/StoreLocator';
import { MenuItem, CartItem } from './types';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isAIChefOpen, setIsAIChefOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLocatorOpen, setIsLocatorOpen] = useState(false);

  const handleAddToCart = useCallback((item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setIsCartOpen(true);
  }, []);

  const handleUpdateQuantity = useCallback((id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  }, []);

  const handleRemoveItem = useCallback((id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAI={() => setIsAIChefOpen(true)}
        onOpenLocator={() => setIsLocatorOpen(true)}
      />
      
      <main className="flex-grow">
        <Hero />
        <MenuGrid onAddToCart={handleAddToCart} />
        <DreamBurger />
        
        {/* Features Section */}
        <section className="py-20 bg-zinc-50 border-y border-zinc-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <div>
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm">
                  <span className="text-3xl">🔥</span>
                </div>
                <h3 className="font-bold text-xl mb-3">Freshly Prepared</h3>
                <p className="text-zinc-500">Every order is cooked on demand with premium local ingredients.</p>
              </div>
              <div>
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm">
                  <span className="text-3xl">🚀</span>
                </div>
                <h3 className="font-bold text-xl mb-3">Lightning Fast</h3>
                <p className="text-zinc-500">Optimized delivery routes powered by AI for the hottest meals.</p>
              </div>
              <div>
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm">
                  <span className="text-3xl">🍕</span>
                </div>
                <h3 className="font-bold text-xl mb-3">Artisanal Dough</h3>
                <p className="text-zinc-500">48-hour fermented dough for that perfect airy crust.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-zinc-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center text-white">
                <span className="font-bold text-xs">GF</span>
              </div>
              <span className="font-brand text-lg tracking-tighter text-zinc-900">
                GASTRO<span className="text-orange-600">FLASH</span>
              </span>
            </div>
            <p className="text-zinc-400 text-sm">© 2024 GastroFlash Industries. All rights reserved.</p>
            <div className="flex gap-6 text-zinc-400">
              <a href="#" className="hover:text-orange-600 transition-colors">Privacy</a>
              <a href="#" className="hover:text-orange-600 transition-colors">Terms</a>
              <a href="#" className="hover:text-orange-600 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>

      <AIChefModal 
        isOpen={isAIChefOpen} 
        onClose={() => setIsAIChefOpen(false)} 
      />
      
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemove={handleRemoveItem}
      />

      <StoreLocator 
        isOpen={isLocatorOpen}
        onClose={() => setIsLocatorOpen(false)}
      />
    </div>
  );
};

export default App;
