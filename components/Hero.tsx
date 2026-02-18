
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-[80vh] flex items-center overflow-hidden bg-zinc-900">
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=1920" 
          className="w-full h-full object-cover opacity-50"
          alt="Hero Food"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-900 via-zinc-900/40 to-transparent"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
        <div className="max-w-2xl">
          <h1 className="font-brand text-5xl md:text-7xl mb-6 leading-tight">
            BURGER <span className="text-orange-500">BLISS</span> & <br />PIZZA <span className="text-orange-500">PERFECTION</span>
          </h1>
          <p className="text-lg md:text-xl text-zinc-300 mb-8 leading-relaxed">
            Experience the fusion of artisanal stone-baked pizzas and juicy flame-grilled burgers. 
            Fresh ingredients, bold flavors, and a sprinkle of AI magic.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#menu" className="px-8 py-4 bg-orange-600 text-white font-bold rounded-xl hover:bg-orange-700 transition-all transform hover:scale-105">
              Explore Menu
            </a>
            <button className="px-8 py-4 bg-white/10 backdrop-blur-md text-white border border-white/20 font-bold rounded-xl hover:bg-white/20 transition-all">
              Track Order
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
