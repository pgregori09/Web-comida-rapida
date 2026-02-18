
import React, { useState } from 'react';
import { X, MapPin, Navigation, Loader2 } from 'lucide-react';
import { findClosestStore } from '../services/geminiService';

interface StoreLocatorProps {
  isOpen: boolean;
  onClose: () => void;
}

const StoreLocator: React.FC<StoreLocatorProps> = ({ isOpen, onClose }) => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ text: string; links: any[] } | null>(null);

  const handleLocate = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }

    setLoading(true);
    navigator.geolocation.getCurrentPosition(async (position) => {
      try {
        const response = await findClosestStore(position.coords.latitude, position.coords.longitude);
        setResult(response);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }, (error) => {
      setLoading(false);
      alert("Please enable location services to find nearest stores.");
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-zinc-900/60 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-white w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl">
        <div className="p-6 flex justify-between items-center border-b border-zinc-100">
          <h3 className="font-brand text-2xl flex items-center gap-2">
            <MapPin className="text-orange-600" /> Store Locator
          </h3>
          <button onClick={onClose} className="p-2 hover:bg-zinc-100 rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="p-8">
          {!result && !loading && (
            <div className="text-center">
              <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6 text-orange-600">
                <Navigation size={40} />
              </div>
              <h4 className="text-xl font-bold mb-2">Find your nearest GastroFlash</h4>
              <p className="text-zinc-500 mb-8">We'll use your current location to show you the closest branch for fresh pickup or faster delivery.</p>
              <button 
                onClick={handleLocate}
                className="w-full py-4 bg-zinc-900 text-white rounded-2xl font-bold hover:bg-zinc-800 transition-all"
              >
                Find Nearby
              </button>
            </div>
          )}

          {loading && (
            <div className="text-center py-12">
              <Loader2 size={48} className="text-orange-600 animate-spin mx-auto mb-4" />
              <p className="font-medium text-zinc-600">Locating coordinates...</p>
            </div>
          )}

          {result && (
            <div className="animate-in fade-in duration-300">
              <div className="bg-zinc-50 p-6 rounded-2xl mb-6">
                <p className="text-zinc-700 leading-relaxed mb-4">{result.text}</p>
                {result.links.length > 0 && (
                  <div className="space-y-3">
                    <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Sources & Places</p>
                    {result.links.map((link: any, idx: number) => (
                      <a 
                        key={idx} 
                        href={link.maps?.uri} 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex items-center gap-2 text-orange-600 font-bold hover:underline"
                      >
                        <MapPin size={16} /> {link.maps?.title || "View on Google Maps"}
                      </a>
                    ))}
                  </div>
                )}
              </div>
              <button 
                onClick={() => setResult(null)}
                className="w-full py-3 text-zinc-500 font-bold hover:text-zinc-700 transition-colors"
              >
                Search Again
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StoreLocator;
