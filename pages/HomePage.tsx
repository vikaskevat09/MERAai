
import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../App';
import { Icons, PLANS } from '../constants';

const HomePage: React.FC = () => {
  const context = useContext(AppContext);
  const assets = context?.settings.homepageAssets || [];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-gradient-to-b from-white/5 to-transparent pointer-events-none -z-10"></div>
        <div className="container mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-[10px] font-black uppercase tracking-[0.25em] text-gray-400 mb-8 animate-fade-in shadow-2xl">
            <Icons.Logo /> MERA CORE ENGINE v4.5
          </div>
          <h1 className="text-6xl md:text-9xl font-black tracking-tighter mb-8 max-w-5xl mx-auto leading-none uppercase">
            {context?.settings.homepageHeroText}
          </h1>
          <div className="text-xl text-gray-500 mb-12 max-w-2xl mx-auto leading-relaxed italic">
            {context?.settings.homepageHeroSubtext}
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              to="/generate" 
              className="px-10 py-5 bg-white text-black font-black uppercase tracking-widest rounded-2xl text-[12px] hover:scale-105 transition-all shadow-2xl shadow-white/20 active:scale-95"
            >
              Enter Manifest Studio
            </Link>
            <Link 
              to="/pricing" 
              className="px-10 py-5 bg-black border border-white/20 text-white font-black uppercase tracking-widest rounded-2xl text-[12px] hover:bg-white/5 transition-all active:scale-95"
            >
              Professional Plans
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-24 bg-[#0B0B0B]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-12 rounded-[3rem] border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all group shadow-2xl">
              <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-8 group-hover:bg-white/10 transition-all">
                <Icons.Sparkles />
              </div>
              <h3 className="text-2xl font-black uppercase tracking-tight mb-4">Infinite Flux</h3>
              <p className="text-gray-500 leading-relaxed font-medium">
                Generate as many 1K resolution images as your mind manifests. Zero boundaries. Always free for the community.
              </p>
            </div>
            <div className="p-12 rounded-[3rem] border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all group shadow-2xl">
              <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-8 group-hover:bg-white/10 transition-all">
                <Icons.Layout />
              </div>
              <h3 className="text-2xl font-black uppercase tracking-tight mb-4">Neural High-Def</h3>
              <p className="text-gray-500 leading-relaxed font-medium">
                Unlock 4K ultra-resolution and expert-mode controls. Engineered for architects, designers, and professional creators.
              </p>
            </div>
            <div className="p-12 rounded-[3rem] border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all group shadow-2xl">
              <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-8 group-hover:bg-white/10 transition-all">
                <Icons.Lock />
              </div>
              <h3 className="text-2xl font-black uppercase tracking-tight mb-4">Vault Privacy</h3>
              <p className="text-gray-500 leading-relaxed font-medium">
                Your prompts are your property. MERA operates on a Zero-Knowledge architecture, ensuring your data remains private.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Showcase */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter mb-4 italic">Pure Synthesis</h2>
            <p className="text-[10px] uppercase font-black tracking-[0.5em] text-gray-700">Production Results from MERA AI v4.5</p>
          </div>
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
            {assets.map((asset) => (
              <div key={asset.id} className="relative group overflow-hidden rounded-[2rem] bg-white/5 break-inside-avoid shadow-2xl border border-white/5">
                <img 
                  src={asset.url} 
                  alt="MERA Manifestation" 
                  className="w-full transition-all duration-1000 ease-in-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                  <p className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-2">MANIFESTED VIA MERA</p>
                  <p className="text-sm font-bold text-white italic leading-relaxed">"{asset.prompt}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
