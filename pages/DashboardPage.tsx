
import React, { useContext, useState, useEffect } from 'react';
import { AppContext } from '../App';
import { Icons } from '../constants';
import { Link, useNavigate } from 'react-router-dom';
import { Creation, Transaction, AspectRatio } from '../types';

type DashboardTab = 'dashboard' | 'creations' | 'favorites' | 'history' | 'billing' | 'settings';

const DashboardPage: React.FC = () => {
  const context = useContext(AppContext);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<DashboardTab>('dashboard');
  const [creations, setCreations] = useState<Creation[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Profile Settings States
  const [profileName, setProfileName] = useState(context?.user?.name || '');
  const [profileEmail, setProfileEmail] = useState(context?.user?.email || '');
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');

  useEffect(() => {
    if (context?.isAuthenticated) {
      const savedCreations = JSON.parse(localStorage.getItem('lumina_creations') || '[]');
      const savedTransactions = JSON.parse(localStorage.getItem('lumina_transactions') || '[]');
      setCreations(savedCreations);
      setTransactions(savedTransactions);
    }
  }, [context?.isAuthenticated, activeTab]);

  if (!context?.isAuthenticated) {
    return (
      <div className="h-[100dvh] flex items-center justify-center bg-black text-white text-center p-6">
        <div className="max-w-md space-y-8">
          <Icons.Logo />
          <h1 className="text-4xl font-black uppercase italic">Login Required</h1>
          <p className="text-white/40 uppercase tracking-widest text-xs">Please sign in to access your dashboard.</p>
          <Link to="/login" className="inline-block px-10 py-4 bg-white text-black font-black rounded uppercase text-sm tracking-widest">Sign In</Link>
        </div>
      </div>
    );
  }

  const toggleFavorite = (id: string) => {
    const updated = creations.map(c => c.id === id ? { ...c, isFavorite: !c.isFavorite } : c);
    setCreations(updated);
    localStorage.setItem('lumina_creations', JSON.stringify(updated));
  };

  const deleteCreation = (id: string) => {
    if (window.confirm("Are you sure you want to delete this image?")) {
      const updated = creations.filter(c => c.id !== id);
      setCreations(updated);
      localStorage.setItem('lumina_creations', JSON.stringify(updated));
    }
  };

  const handlePurgeHistory = () => {
    if (window.confirm("WARNING: This will permanently delete your entire image history from this device. Favorites will also be lost. Proceed?")) {
      localStorage.removeItem('lumina_creations');
      setCreations([]);
      alert("Neural cache purged successfully.");
    }
  };

  const handleSaveProfile = () => {
    setSaveStatus('saving');
    setTimeout(() => {
      context.updateProfile(profileName, profileEmail);
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 2000);
    }, 800);
  };

  const getAspectRatioClass = (ratio: AspectRatio) => {
    switch (ratio) {
      case AspectRatio.LANDSCAPE: return 'aspect-video';
      case AspectRatio.PORTRAIT: return 'aspect-[9/16]';
      case AspectRatio.PHOTO: return 'aspect-[4/3]';
      case AspectRatio.TALL: return 'aspect-[3/4]';
      case AspectRatio.SQUARE: default: return 'aspect-square';
    }
  };

  const NavItem = ({ icon, label, id }: { icon: string, label: string, id: DashboardTab }) => (
    <button 
      onClick={() => {
        setActiveTab(id);
        setMobileMenuOpen(false);
      }}
      className={`w-full flex items-center gap-4 px-5 py-4 transition-all duration-300 ${
        activeTab === id ? 'border-l-4 border-white bg-white/10 text-white' : 'text-white/40 hover:text-white hover:bg-white/5'
      }`}
    >
      <span className="material-symbols-outlined !text-2xl">{icon}</span>
      <span className="text-sm font-bold uppercase tracking-widest">{label}</span>
    </button>
  );

  return (
    <div className="flex h-[100dvh] overflow-hidden bg-black text-white font-display">
      {/* Sidebar Navigation - Responsive */}
      <aside className={`fixed inset-0 z-[60] lg:relative lg:inset-auto lg:z-0 lg:w-72 flex flex-col border-r border-white/5 bg-black transition-transform duration-500 transform ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="p-8 lg:p-10 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <Icons.Logo />
            <span className="text-xl font-black uppercase tracking-tighter">MERA AI</span>
          </Link>
          <button onClick={() => setMobileMenuOpen(false)} className="lg:hidden text-white/40">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        
        <nav className="flex-1 px-4 space-y-1 overflow-y-auto custom-scrollbar">
          <NavItem icon="grid_view" label="Overview" id="dashboard" />
          <NavItem icon="gallery_thumbnail" label="My Images" id="creations" />
          <NavItem icon="favorite" label="Favorites" id="favorites" />
          <NavItem icon="history" label="History" id="history" />
          <NavItem icon="credit_card" label="Billing" id="billing" />
          <NavItem icon="settings" label="Account" id="settings" />
          
          {context.user?.role === 'admin' && (
            <div className="pt-4 mt-4 border-t border-white/5">
              <Link 
                to="/admin"
                className="w-full flex items-center gap-4 px-5 py-4 text-white/40 hover:text-white hover:bg-white/5 transition-all group"
              >
                <span className="material-symbols-outlined text-white/40 group-hover:text-white !text-2xl">admin_panel_settings</span>
                <span className="text-sm font-bold uppercase tracking-widest">Admin Panel</span>
              </Link>
            </div>
          )}
        </nav>

        <div className="p-6 pb-safe">
          <Link to="/generate" className="w-full bg-white text-black py-4 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-gray-200 transition-all flex items-center justify-center shadow-lg active:scale-95">Create New Image</Link>
          <button onClick={() => context.logout()} className="w-full mt-4 flex items-center justify-center gap-2 text-white/20 hover:text-red-500 transition-all text-[10px] font-black uppercase tracking-widest py-2">
            <span className="material-symbols-outlined !text-lg">logout</span> Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto custom-scrollbar bg-black relative">
        {/* Overlay for mobile menu */}
        {mobileMenuOpen && <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[55] lg:hidden" onClick={() => setMobileMenuOpen(false)}></div>}

        <header className="flex items-center justify-between px-6 lg:px-10 py-6 lg:py-8 border-b border-white/5 sticky top-0 bg-black/80 backdrop-blur-2xl z-20 pt-safe">
          <div className="flex items-center gap-4">
            <button onClick={() => setMobileMenuOpen(true)} className="lg:hidden p-2 bg-white/5 rounded-lg">
              <span className="material-symbols-outlined">menu</span>
            </button>
            <div>
              <h1 className="text-xl lg:text-3xl font-black italic uppercase">
                {activeTab === 'dashboard' && 'Overview'}
                {activeTab === 'creations' && 'Image Library'}
                {activeTab === 'favorites' && 'Favorites'}
                {activeTab === 'history' && 'History'}
                {activeTab === 'billing' && 'Billing'}
                {activeTab === 'settings' && 'Settings'}
              </h1>
              <p className="text-white/40 text-[9px] lg:text-[10px] mt-1 uppercase tracking-widest font-black">
                {context.user?.credits.toLocaleString()} Credits Available
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 lg:gap-6">
            <div className="hidden sm:flex items-center gap-2 border border-white/10 px-3 py-1.5 rounded bg-white/5">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
              <span className="text-[10px] font-black uppercase tracking-tighter">
                {context.user?.role === 'admin' ? 'Admin Mode' : 'Pro User'}
              </span>
            </div>
            <img className="w-9 h-9 lg:w-11 lg:h-11 rounded-full border border-white/20 grayscale hover:grayscale-0 transition-all" alt="Profile" src={`https://ui-avatars.com/api/?name=${context.user?.name}&background=fff&color=000&bold=true`} />
          </div>
        </header>

        <div className="p-6 lg:p-10 max-w-7xl mx-auto pb-safe">
          {activeTab === 'dashboard' && (
            <div className="space-y-12 animate-fade-in">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                {[
                  { label: "Assets", val: creations.length, icon: 'image' },
                  { label: "Credits", val: context.user?.credits, icon: 'stars' },
                  { label: "Loved", val: creations.filter(c => c.isFavorite).length, icon: 'favorite' },
                  { label: "Status", val: "Pro", icon: 'bolt' }
                ].map((stat, i) => (
                  <div key={i} className="border border-white/5 p-5 lg:p-6 rounded-2xl bg-white/[0.03] hover:bg-white/[0.08] transition-all">
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-white/30 text-[9px] font-black uppercase tracking-widest">{stat.label}</p>
                      <span className="material-symbols-outlined !text-lg text-white/20">{stat.icon}</span>
                    </div>
                    <p className="text-2xl lg:text-4xl font-light tracking-tighter">{stat.val}</p>
                  </div>
                ))}
              </div>

              <section className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm lg:text-xl font-black uppercase italic tracking-widest">Recent Manifests</h2>
                  <button onClick={() => setActiveTab('creations')} className="text-[9px] lg:text-[10px] font-black text-white/40 uppercase hover:text-white flex items-center gap-2 transition-all">View All <span className="material-symbols-outlined !text-sm">arrow_forward</span></button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                  {creations.slice(0, 3).map((item) => (
                    <div key={item.id} className={`group relative rounded-3xl overflow-hidden bg-white/5 ${getAspectRatioClass(item.ratio)} border border-white/10 shadow-2xl transition-all duration-500`}>
                      <img src={item.url} alt="Gen" loading="lazy" className="w-full h-full object-cover grayscale opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-1000" />
                      <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                        <p className="text-[10px] font-black uppercase tracking-widest italic mb-3 line-clamp-1">"{item.prompt}"</p>
                        <div className="flex gap-2">
                          <button onClick={() => toggleFavorite(item.id)} className={`w-10 h-10 flex items-center justify-center rounded-xl bg-white/10 hover:bg-white hover:text-black transition-all ${item.isFavorite ? 'text-white' : 'text-white/30'}`}>
                            <span className="material-symbols-outlined !text-xl" style={{ fontVariationSettings: item.isFavorite ? "'FILL' 1" : "" }}>favorite</span>
                          </button>
                          <a href={item.url} download className="flex-grow flex items-center justify-center gap-2 bg-white text-black rounded-xl text-[10px] font-black uppercase tracking-widest active:scale-95">Download</a>
                        </div>
                      </div>
                    </div>
                  ))}
                  {creations.length === 0 && (
                    <div className="col-span-full py-20 border border-dashed border-white/10 rounded-3xl flex flex-col items-center justify-center text-white/20">
                      <span className="material-symbols-outlined !text-6xl mb-4">auto_awesome</span>
                      <p className="text-xs italic uppercase tracking-[0.3em] font-black">No images manifested yet</p>
                      <Link to="/generate" className="mt-4 text-[10px] text-white font-black uppercase underline underline-offset-4">Manifest now</Link>
                    </div>
                  )}
                </div>
              </section>
            </div>
          )}

          {(activeTab === 'creations' || activeTab === 'favorites') && (
            <div className="space-y-8 animate-fade-in">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-8">
                {(activeTab === 'favorites' ? creations.filter(c => c.isFavorite) : creations).map((item) => (
                  <div key={item.id} className={`group relative rounded-3xl overflow-hidden bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-500 ${getAspectRatioClass(item.ratio)}`}>
                    <img src={item.url} alt="Gen" loading="lazy" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000" />
                    <div className="absolute inset-0 bg-black/90 opacity-0 group-hover:opacity-100 transition-all p-4 lg:p-6 flex flex-col justify-end">
                       <p className="text-[9px] lg:text-[10px] font-black uppercase tracking-widest italic mb-4 line-clamp-2">"{item.prompt}"</p>
                       <div className="flex gap-2">
                          <button onClick={() => toggleFavorite(item.id)} className={`w-9 h-9 lg:w-11 lg:h-11 shrink-0 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 ${item.isFavorite ? 'text-white' : 'text-white/30 hover:text-white'}`}>
                             <span className="material-symbols-outlined !text-lg lg:!text-xl" style={{ fontVariationSettings: item.isFavorite ? "'FILL' 1" : "" }}>favorite</span>
                          </button>
                          <a href={item.url} download className="flex-grow flex items-center justify-center gap-2 bg-white text-black rounded-xl text-[8px] lg:text-[10px] font-black uppercase tracking-widest active:scale-95">Download</a>
                          <button onClick={() => deleteCreation(item.id)} className="w-9 h-9 lg:w-11 lg:h-11 shrink-0 flex items-center justify-center rounded-xl border border-red-500/20 text-red-500 hover:bg-red-500 hover:text-white transition-all"><span className="material-symbols-outlined !text-lg lg:!text-xl">delete</span></button>
                       </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'history' && (
            <div className="space-y-8 animate-fade-in overflow-hidden">
              <div className="border border-white/5 rounded-3xl overflow-x-auto bg-white/[0.01]">
                <table className="w-full text-left min-w-[600px]">
                  <thead className="border-b border-white/5 bg-white/[0.03]">
                    <tr>
                      <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-white/40">Date</th>
                      <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-white/40">Manifestation</th>
                      <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-white/40">Res</th>
                      <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-white/40">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {creations.map((c) => (
                      <tr key={c.id} className="hover:bg-white/[0.02] transition-colors">
                        <td className="px-8 py-6 text-xs text-white/50">{new Date(c.createdAt).toLocaleDateString()}</td>
                        <td className="px-8 py-6 text-sm italic font-medium max-w-xs truncate">"{c.prompt}"</td>
                        <td className="px-8 py-6"><span className="px-3 py-1 bg-white/5 border border-white/10 rounded text-[9px] font-black uppercase">{c.quality}</span></td>
                        <td className="px-8 py-6"><div className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-green-500"></div><span className="text-[10px] font-black uppercase">Stored</span></div></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'billing' && (
            <div className="space-y-12 animate-fade-in">
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
                  <div className="p-8 lg:p-12 rounded-[2.5rem] bg-white text-black shadow-2xl">
                     <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">My Balance</p>
                     <h3 className="text-4xl lg:text-6xl font-black tracking-tighter">{context.user?.credits.toLocaleString()} Credits</h3>
                     <div className="mt-10"><Link to="/pricing" className="inline-block px-10 py-5 bg-black text-white rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] hover:scale-105 active:scale-95 transition-all shadow-xl">Refill Neural Power</Link></div>
                  </div>
                  <div className="p-8 lg:p-12 rounded-[2.5rem] border border-white/10 bg-white/[0.02]">
                     <p className="text-[10px] font-black uppercase tracking-widest text-gray-600 mb-4">Subscription Status</p>
                     <h4 className="text-2xl font-bold italic mb-3">Professional Suite</h4>
                     <p className="text-xs text-gray-500 leading-relaxed uppercase tracking-widest">Global CDN manifest and priority neural routing enabled.</p>
                  </div>
               </div>
               
               <section className="space-y-6">
                  <h3 className="text-sm font-black uppercase tracking-[0.3em] text-white/40 italic">Relay History</h3>
                  <div className="border border-white/5 rounded-3xl overflow-x-auto bg-white/[0.01]">
                    <table className="w-full text-left min-w-[600px]">
                      <thead className="border-b border-white/5 bg-white/[0.03]">
                        <tr>
                          <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-white/40">ID</th>
                          <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-white/40">Engine Pack</th>
                          <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-white/40">Amount</th>
                          <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-white/40">Timestamp</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {transactions.map((t) => (
                          <tr key={t.id} className="hover:bg-white/[0.02] transition-colors">
                            <td className="px-8 py-6 text-[10px] font-mono text-white/40 uppercase">{t.id}</td>
                            <td className="px-8 py-6 text-sm font-bold uppercase tracking-tight">{t.planName}</td>
                            <td className="px-8 py-6 text-sm font-black italic">${t.amountUSD}</td>
                            <td className="px-8 py-6 text-[10px] text-white/40 font-mono">{new Date(t.timestamp).toLocaleString()}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
               </section>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="max-w-xl space-y-12 animate-fade-in">
               <section className="space-y-10">
                  <div className="border-b border-white/5 pb-6">
                    <h3 className="text-xl font-black uppercase italic tracking-widest">Identity Protocol</h3>
                    <p className="text-xs text-gray-600 mt-2">Manage your public identifiers and contact relays.</p>
                  </div>
                  <div className="space-y-8">
                     <div>
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-700 block mb-3 ml-1">Manifest Name</label>
                        <input type="text" value={profileName} onChange={(e) => setProfileName(e.target.value)} className="w-full bg-white/[0.02] border border-white/10 rounded-2xl px-6 py-4 text-sm font-bold focus:border-white outline-none transition-all placeholder:text-gray-900" placeholder="Identity Name" />
                     </div>
                     <div>
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-700 block mb-3 ml-1">Relay Email</label>
                        <input type="email" value={profileEmail} onChange={(e) => setProfileEmail(e.target.value)} className="w-full bg-white/[0.02] border border-white/10 rounded-2xl px-6 py-4 text-sm font-bold focus:border-white outline-none transition-all placeholder:text-gray-900" placeholder="Communication Relay" />
                     </div>
                     
                     <div className="flex flex-col sm:flex-row gap-4">
                       <button onClick={handleSaveProfile} disabled={saveStatus === 'saving'} className={`flex-grow px-12 py-5 rounded-2xl text-[11px] font-black uppercase tracking-[0.3em] transition-all duration-500 shadow-xl ${saveStatus === 'saved' ? 'bg-green-500 text-white shadow-green-500/20' : 'bg-white text-black hover:scale-105 active:scale-95'}`}>
                          {saveStatus === 'saving' ? 'Synchronizing...' : saveStatus === 'saved' ? 'Protocol Updated' : 'Push Changes'}
                       </button>
                       <button onClick={handlePurgeHistory} className="px-8 py-5 rounded-2xl text-[11px] font-black uppercase tracking-[0.3em] text-red-500 border border-red-500/20 hover:bg-red-500 hover:text-white transition-all">
                          Purge Neural Cache
                       </button>
                     </div>
                  </div>
               </section>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
