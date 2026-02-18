
import React, { useState } from 'react';
import { Wand2, Loader2, Sparkles } from 'lucide-react';
import { generateDreamBurger } from '../services/geminiService';

const DreamBurger: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    try {
      const result = await generateDreamBurger(prompt);
      setImage(result);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="custom" className="py-20 bg-zinc-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-600/20 text-orange-500 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
              <Sparkles size={14} /> AI Burger Studio
            </div>
            <h2 className="font-brand text-4xl md:text-5xl mb-6">
              Create the <span className="text-orange-500">Unthinkable</span>
            </h2>
            <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
              Describe your dream burger and let our AI Chef visualize it. From quadruple stacks to alien ingredients, we build your imagination (visually!).
            </p>
            
            <div className="space-y-4">
              <textarea 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="A triple stack burger with melted neon blue cheese and golden glazed buns..."
                className="w-full h-32 p-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-orange-500 text-white placeholder-zinc-600 resize-none"
              />
              <button 
                onClick={handleGenerate}
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-4 bg-orange-600 text-white rounded-2xl font-bold hover:bg-orange-700 transition-all disabled:opacity-50"
              >
                {loading ? <Loader2 size={24} className="animate-spin" /> : <Wand2 size={24} />}
                Generate My Dream Burger
              </button>
            </div>
          </div>

          <div className="relative aspect-square bg-zinc-800 rounded-3xl overflow-hidden border border-white/10 flex items-center justify-center">
            {image ? (
              <img src={image} alt="Generated Burger" className="w-full h-full object-cover animate-in fade-in duration-500" />
            ) : (
              <div className="text-center p-8">
                <div className="w-20 h-20 bg-zinc-700 rounded-2xl flex items-center justify-center mx-auto mb-4 text-zinc-500">
                  <Wand2 size={40} />
                </div>
                <p className="text-zinc-500 font-medium">Your masterpiece will appear here</p>
              </div>
            )}
            {loading && (
              <div className="absolute inset-0 bg-zinc-900/60 backdrop-blur-md flex flex-col items-center justify-center">
                <Loader2 size={48} className="text-orange-600 animate-spin mb-4" />
                <p className="font-bold text-lg">Firing up the grill...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DreamBurger;
