
import React, { useState } from 'react';
import { X, Send, Sparkles, Loader2 } from 'lucide-react';
import { getFoodRecommendation } from '../services/geminiService';

interface AIChefModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AIChefModal: React.FC<AIChefModalProps> = ({ isOpen, onClose }) => {
  const [input, setInput] = useState('');
  const [recommendation, setRecommendation] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleRecommend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    try {
      const result = await getFoodRecommendation(input);
      setRecommendation(result || 'Something went wrong, please try again.');
    } catch (error) {
      setRecommendation('I had a brain freeze! Can you try asking again?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-zinc-900/60 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-white w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
        <div className="bg-orange-600 p-6 text-white flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
              <Sparkles size={24} />
            </div>
            <div>
              <h3 className="font-brand text-xl">AI Sous Chef</h3>
              <p className="text-xs text-orange-100">Tell me how you're feeling!</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full">
            <X size={24} />
          </button>
        </div>

        <div className="p-6">
          <div className="mb-6 h-48 overflow-y-auto bg-zinc-50 rounded-2xl p-4 border border-zinc-100">
            {recommendation ? (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 shrink-0">
                  <Sparkles size={16} />
                </div>
                <p className="text-zinc-700 text-sm italic">"{recommendation}"</p>
              </div>
            ) : (
              <p className="text-zinc-400 text-sm text-center pt-12">
                "I'm super hungry but I want something spicy..." <br/>
                "Suggest something light for a hot day."
              </p>
            )}
          </div>

          <form onSubmit={handleRecommend} className="relative">
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="e.g. Feeling adventurous and hungry"
              className="w-full pl-4 pr-12 py-4 bg-zinc-100 border-none rounded-2xl focus:ring-2 focus:ring-orange-500 font-medium"
            />
            <button 
              disabled={loading}
              className="absolute right-2 top-2 bottom-2 px-4 bg-orange-600 text-white rounded-xl hover:bg-orange-700 disabled:opacity-50 transition-all"
            >
              {loading ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AIChefModal;
