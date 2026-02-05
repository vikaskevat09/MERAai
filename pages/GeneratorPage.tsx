
import React, { useState, useContext, useCallback, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AppContext } from '../App';
import { ImageQuality, AspectRatio, Creation } from '../types';
import { generateImages, enhancePrompt } from '../services/geminiService';
import { Icons, IMAGE_STYLES, ImageStyle } from '../constants';

const MAX_LOCAL_CREATIONS = 30;

const GeneratorPage: React.FC = () => {
  const context = useContext(AppContext);
  const location = useLocation();
  const [prompt, setPrompt] = useState(location.state?.prompt || '');
  const [quality, setQuality] = useState<ImageQuality>(ImageQuality.NORMAL);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>(AspectRatio.SQUARE);
  const [selectedStyle, setSelectedStyle] = useState<ImageStyle>(IMAGE_STYLES[0]);
  const [count, setCount] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [results, setResults] = useState<Creation[]>([]);
  const [error, setError] = useState<string | null>(null);

  if (!context) return null;

  const handleGenerate = useCallback(async () => {
    if (!prompt.trim() || isGenerating) return;
    setError(null);

    if (quality !== ImageQuality.NORMAL && !context.isAuthenticated) {
      setError("Premium Quality requires Identity Authentication.");
      return;
    }

    if (quality !== ImageQuality.NORMAL && context.isAuthenticated) {
      const hasKey = await (window as any).aistudio.hasSelectedApiKey();
      if (!hasKey) {
        setError("Missing Neural API Key. Please link in settings.");
        return;
      }
    }

    const totalCost = (quality === ImageQuality.NORMAL ? 0 : 5) * count;
    if (totalCost > 0 && !context.deductCredits(totalCost)) {
      setError("Insufficient Neural Credits.");
      return;
    }

    setIsGenerating(true);
    const finalPrompt = `${prompt}${selectedStyle.booster ? ', ' + selectedStyle.booster : ''}`;

    try {
      const urls = await generateImages({ prompt: finalPrompt, quality, aspectRatio, count });
      const newItems: Creation[] = urls.map(url => ({
        id: Math.random().toString(36).substr(2, 9),
        url, prompt, ratio: aspectRatio, quality, isFavorite: false, createdAt: new Date().toISOString()
      }));

      // Non-blocking storage update
      setTimeout(() => {
        let existing = JSON.parse(localStorage.getItem('lumina_creations') || '[]');
        localStorage.setItem('lumina_creations', JSON.stringify([...newItems, ...existing].slice(0, MAX_LOCAL_CREATIONS)));
      }, 0);

      setResults(prev => [...newItems, ...prev]);
    } catch (err: any) {
      setError(err.message || "Manifestation failed.");
    } finally {
      setIsGenerating(false);
    }
  }, [prompt, quality, aspectRatio, count, selectedStyle, isGenerating, context]);

  const resultCards = useMemo(() => results.map((item) => (
    <div key={item.id} className={`group relative rounded-[2.5rem] overflow-hidden bg-white/5 border border-white/5 shadow-2xl gpu-accelerated animate-fade-in ${
      item.ratio === AspectRatio.LANDSCAPE ? 'aspect-video' : 
      item.ratio === AspectRatio.PORTRAIT ? 'aspect-[9/16]' : 'aspect-square'
    }`}>
      <img src={item.url} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-8 flex flex-col justify-end">
        <a href={item.url} download className="text-center py-4 bg-white text-black rounded-2xl text-[10px] font-black uppercase tracking-widest active:scale-95 transition-all">Download Manifest</a>
      </div>
    </div>
  )), [results]);

  const currentBalance = context.user ? context.user.credits : context.guestCredits;

  return (
    <div className="pt-24 pb-12 min-h-screen bg-black">
      <div className="container mx-auto px-6 flex flex-col lg:flex-row gap-12 items-start">
        {/* Optimized Sidebar - Added flex-shrink-0 and sticky to fix the "small box" issue */}
        <aside className="w-full lg:w-[380px] lg:flex-shrink-0 lg:sticky lg:top-28 space-y-8 gpu-accelerated self-start">
          <div className="p-8 rounded-[2.5rem] bg-[#050505] border border-white/10 shadow-2xl space-y-10">
            <section>
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-600 mb-6 block italic">Neural Style</label>
              <div className="grid grid-cols-2 gap-3 h-64 overflow-y-auto custom-scrollbar pr-2">
                {IMAGE_STYLES.map(style => (
                  <button 
                    key={style.id} 
                    onClick={() => setSelectedStyle(style)} 
                    className={`flex flex-col items-center justify-center p-4 rounded-3xl border transition-all gap-2 text-center min-h-[90px] ${selectedStyle.id === style.id ? 'bg-white text-black border-white shadow-xl scale-[1.02]' : 'bg-white/5 border-white/5 text-gray-500 hover:border-white/20'}`}
                  >
                    <span className="material-symbols-outlined !text-xl">{style.icon}</span>
                    <span className="text-[9px] font-black uppercase tracking-tighter leading-none">{style.name}</span>
                  </button>
                ))}
              </div>
            </section>
            
            <section>
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-600 mb-6 block italic">Tier</label>
              <div className="grid grid-cols-3 gap-3">
                {[ImageQuality.NORMAL, ImageQuality.TWO_K, ImageQuality.FOUR_K].map(q => (
                  <button 
                    key={q} 
                    onClick={() => setQuality(q)} 
                    className={`py-4 rounded-2xl border text-[10px] font-black uppercase transition-all flex items-center justify-center min-h-[54px] ${quality === q ? 'bg-white text-black border-white' : 'bg-white/5 border-white/5 text-gray-500 hover:border-white/20'}`}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </section>

            <section>
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-600 mb-6 block italic">Aspect</label>
              <div className="grid grid-cols-3 gap-3">
                {Object.values(AspectRatio).map(ratio => (
                  <button 
                    key={ratio} 
                    onClick={() => setAspectRatio(ratio)} 
                    className={`py-4 rounded-2xl border text-[10px] font-black transition-all flex items-center justify-center min-h-[54px] ${aspectRatio === ratio ? 'bg-white text-black border-white' : 'bg-white/5 border-white/5 text-gray-500 hover:border-white/20'}`}
                  >
                    {ratio}
                  </button>
                ))}
              </div>
            </section>
          </div>

          <div className="p-8 rounded-[2.5rem] border border-white/5 bg-white/[0.02] flex items-center justify-between shadow-xl">
            <div className="flex items-center gap-4">
               <Icons.CreditCard />
               <div>
                  <p className="text-[10px] uppercase font-black text-gray-600">Quota</p>
                  <p className="text-lg font-bold italic">{currentBalance} Units</p>
               </div>
            </div>
            <Link to={context.isAuthenticated ? "/pricing" : "/login"} className="text-[10px] font-black uppercase hover:underline tracking-widest">
              {context.isAuthenticated ? "Refill" : "Sign Up"}
            </Link>
          </div>
        </aside>

        {/* Optimized Main Area */}
        <div className="flex-grow w-full space-y-10 gpu-accelerated min-w-0">
          <div className="relative p-8 rounded-[2.5rem] bg-[#050505] border border-white/10 shadow-2xl">
            <textarea 
              placeholder="Describe your manifestation..." 
              className="w-full bg-transparent border-none focus:ring-0 text-xl md:text-2xl italic resize-none placeholder:text-gray-900 min-h-[140px] mb-6 custom-scrollbar" 
              value={prompt} 
              onChange={(e) => setPrompt(e.target.value)} 
            />
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                <span className="px-4 py-2 bg-white/5 rounded-full text-[9px] font-black uppercase italic border border-white/10 text-white/60 tracking-widest">{selectedStyle.name} filter active</span>
              </div>
              <div className="flex gap-4">
                <button 
                  onClick={async () => { setIsEnhancing(true); try { const p = await enhancePrompt(prompt); setPrompt(p); } catch (e) {} setIsEnhancing(false); }} 
                  disabled={isEnhancing || !prompt.trim()} 
                  className="px-8 py-4 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black uppercase hover:bg-white hover:text-black transition-all disabled:opacity-30"
                >
                  {isEnhancing ? 'Improving...' : 'Fix Prompt'}
                </button>
                <button 
                  onClick={handleGenerate} 
                  disabled={isGenerating || !prompt.trim()} 
                  className="px-14 py-4 bg-white text-black font-black uppercase tracking-[0.2em] rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-2xl disabled:opacity-50 text-[11px]"
                >
                  {isGenerating ? 'Manifesting...' : 'Create'}
                </button>
              </div>
            </div>
          </div>

          {error && (
            <div className="p-8 bg-red-500/5 border border-red-500/20 text-red-500 text-[10px] tracking-[0.3em] uppercase rounded-[2rem] text-center font-black animate-fade-in">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 pb-12">
            {resultCards}
            {results.length === 0 && !isGenerating && (
               <div className="col-span-full py-40 flex flex-col items-center justify-center text-gray-900 border border-dashed border-white/5 rounded-[4rem] animate-pulse">
                  <span className="material-symbols-outlined !text-7xl mb-6 opacity-10">temp_preferences_custom</span>
                  <p className="text-[10px] font-black uppercase tracking-[0.5em] italic opacity-20">Awaiting Neural Input</p>
               </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default React.memo(GeneratorPage);
