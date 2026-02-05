
import React, { useContext, useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AppContext } from '../App';
import { Icons, PLANS } from '../constants';
import { User, Transaction, Coupon, ImageQuality, HomepageAsset, AdminSettings } from '../types';

type AdminTab = 'dashboard' | 'users' | 'vouchers' | 'payments' | 'login_branding' | 'pricing' | 'gallery' | 'settings';

const AdminPanel: React.FC = () => {
  const context = useContext(AppContext);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [users, setUsers] = useState<User[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  
  // State for adding items
  const [isAddingCoupon, setIsAddingCoupon] = useState(false);
  const [newCoupon, setNewCoupon] = useState<Partial<Coupon>>({
    code: '',
    discountPercent: 10,
    type: 'percentage',
    usageLimit: 100,
    expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  });

  const [isAddingAsset, setIsAddingAsset] = useState(false);
  const [newAsset, setNewAsset] = useState<Partial<HomepageAsset>>({ url: '', prompt: '' });
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    refreshData();
  }, [activeTab]);

  const refreshData = () => {
    const savedTransactions = JSON.parse(localStorage.getItem('lumina_transactions') || '[]');
    const savedCoupons = context?.settings.coupons || [];
    
    const allUsers: User[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith('mera_user_data_')) {
        try {
          const u = JSON.parse(localStorage.getItem(key)!);
          allUsers.push(u);
        } catch (e) {}
      }
    }
    
    setUsers(allUsers);
    setTransactions(savedTransactions);
    setCoupons(savedCoupons);
  };

  const handleUpdateUserCredits = (email: string, amount: number) => {
    const key = `mera_user_data_${email}`;
    const userData = localStorage.getItem(key);
    if (userData) {
      const parsed = JSON.parse(userData);
      parsed.credits = Math.max(0, parsed.credits + amount);
      localStorage.setItem(key, JSON.stringify(parsed));
      refreshData();
    }
  };

  const handleSaveSettings = (updates: Partial<AdminSettings>) => {
    if (context) {
      context.updateSettings({ ...context.settings, ...updates });
    }
  };

  const handleAddCoupon = () => {
    if (!newCoupon.code || !context) return;
    const updatedCoupons = [
      ...context.settings.coupons,
      {
        id: Math.random().toString(36).substr(2, 9),
        code: newCoupon.code.toUpperCase(),
        discountPercent: newCoupon.discountPercent || 0,
        type: 'percentage',
        usageLimit: newCoupon.usageLimit || 0,
        usedCount: 0,
        expiryDate: newCoupon.expiryDate || '',
        status: 'active'
      } as Coupon
    ];
    handleSaveSettings({ coupons: updatedCoupons });
    setIsAddingCoupon(false);
    setNewCoupon({ code: '', discountPercent: 10 });
  };

  const deleteCoupon = (id: string) => {
    if (context) {
      const updated = context.settings.coupons.filter(c => c.id !== id);
      handleSaveSettings({ coupons: updated });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setPreviewImage(base64String);
        setNewAsset(prev => ({ ...prev, url: base64String }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddAsset = (target: 'homepage' | 'login') => {
    if (!newAsset.url || !newAsset.prompt || !context) {
        alert("Please provide both an image and a prompt description.");
        return;
    }
    const asset = {
      id: Math.random().toString(36).substr(2, 9),
      url: newAsset.url,
      prompt: newAsset.prompt
    };
    
    if (target === 'homepage') {
      handleSaveSettings({ homepageAssets: [...context.settings.homepageAssets, asset] });
    } else {
      handleSaveSettings({ loginPageAssets: [...context.settings.loginPageAssets, asset] });
    }
    
    // Reset state
    setNewAsset({ url: '', prompt: '' });
    setPreviewImage(null);
    setIsAddingAsset(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const deleteAsset = (id: string, target: 'homepage' | 'login') => {
    if (!context) return;
    if (target === 'homepage') {
      handleSaveSettings({ homepageAssets: context.settings.homepageAssets.filter(a => a.id !== id) });
    } else {
      handleSaveSettings({ loginPageAssets: context.settings.loginPageAssets.filter(a => a.id !== id) });
    }
  };

  const SidebarItem = ({ id, label, icon: Icon }: { id: AdminTab, label: string, icon: any }) => (
    <button 
      onClick={() => {
          setActiveTab(id);
          setIsAddingAsset(false);
          setPreviewImage(null);
      }}
      className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all group ${
        activeTab === id ? 'bg-white text-black shadow-xl' : 'text-gray-500 hover:text-white hover:bg-white/5'
      }`}
    >
      <Icon />
      <span className="text-[10px] font-black uppercase tracking-widest">{label}</span>
    </button>
  );

  return (
    <div className="flex h-screen bg-[#050505] text-white overflow-hidden font-display">
      {/* Sidebar */}
      <aside className="w-80 border-r border-white/5 p-8 flex flex-col gap-8 bg-black">
        <div className="flex items-center gap-4 px-2">
          <Icons.Logo />
          <div>
            <h2 className="text-lg font-black tracking-tighter text-white">MERA ADMIN</h2>
            <p className="text-[9px] text-gray-600 font-mono">SYSTEM v4.5</p>
          </div>
        </div>

        <Link to="/" className="flex items-center gap-4 px-6 py-4 rounded-2xl border border-white/5 bg-white/5 text-gray-400 hover:text-white transition-all">
          <div className="rotate-180"><Icons.ArrowRight /></div>
          <span className="text-[10px] font-black uppercase tracking-widest">Exit to Studio</span>
        </Link>

        <nav className="flex-grow space-y-2 overflow-y-auto no-scrollbar">
          <SidebarItem id="dashboard" label="Command Center" icon={Icons.Layout} />
          <SidebarItem id="users" label="User Identities" icon={Icons.User} />
          <SidebarItem id="payments" label="Financial Relays" icon={Icons.CreditCard} />
          <SidebarItem id="login_branding" label="Brand Identity" icon={Icons.User} />
          <SidebarItem id="gallery" label="Public Manifest" icon={Icons.Sparkles} />
          <SidebarItem id="pricing" label="Tier Engine" icon={Icons.Tag} />
          <SidebarItem id="vouchers" label="Neural Subsidy" icon={Icons.Tag} />
          <SidebarItem id="settings" label="System Logic" icon={Icons.Settings} />
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-grow overflow-y-auto no-scrollbar p-12">
        <header className="mb-12 border-b border-white/5 pb-8 flex items-center justify-between">
          <h1 className="text-4xl font-black uppercase italic tracking-tighter">
            {activeTab.replace('_', ' ')}
          </h1>
          {activeTab === 'dashboard' && (
              <div className="flex items-center gap-3">
                  <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">System Online</span>
              </div>
          )}
        </header>

        {/* Command Center */}
        {activeTab === 'dashboard' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-fade-in">
            <div className="p-10 rounded-[2.5rem] bg-white text-black shadow-2xl">
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Total Revenue (Estimated)</p>
              <h3 className="text-5xl font-black">₹{transactions.reduce((acc, t) => acc + (parseFloat(t.amountUSD) || 0) * 84, 0).toLocaleString()}</h3>
            </div>
            <div className="p-10 rounded-[2.5rem] border border-white/5 bg-white/[0.02]">
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-600 mb-2">Active Identities</p>
              <h3 className="text-5xl font-black">{users.length}</h3>
            </div>
            <div className="p-10 rounded-[2.5rem] border border-white/5 bg-white/[0.02]">
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-600 mb-2">Successful Manifests</p>
              <h3 className="text-5xl font-black">{JSON.parse(localStorage.getItem('lumina_creations') || '[]').length}</h3>
            </div>
          </div>
        )}

        {/* User Identities */}
        {activeTab === 'users' && (
          <div className="space-y-8 animate-fade-in">
            <div className="border border-white/5 rounded-[2rem] overflow-hidden bg-white/[0.01]">
              <table className="w-full text-left">
                <thead className="bg-white/5 text-[10px] font-black uppercase tracking-widest text-gray-400 border-b border-white/5">
                  <tr>
                    <th className="px-8 py-5">Identity</th>
                    <th className="px-8 py-5">Role</th>
                    <th className="px-8 py-5">Credits</th>
                    <th className="px-8 py-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {users.map(u => (
                    <tr key={u.email} className="hover:bg-white/[0.02] transition-colors">
                      <td className="px-8 py-6">
                        <div className="font-bold text-white">{u.name}</div>
                        <div className="text-[10px] text-gray-500 font-mono">{u.email}</div>
                      </td>
                      <td className="px-8 py-6">
                          <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${u.role === 'admin' ? 'bg-white text-black' : 'bg-white/5 text-gray-400'}`}>
                              {u.role}
                          </span>
                      </td>
                      <td className="px-8 py-6 font-mono text-white/60 font-bold">{u.credits.toLocaleString()}</td>
                      <td className="px-8 py-6 text-right space-x-2">
                        <button onClick={() => handleUpdateUserCredits(u.email, 100)} className="px-4 py-2 bg-white/5 hover:bg-white hover:text-black rounded-lg text-[9px] font-black transition-all">+100</button>
                        <button onClick={() => handleUpdateUserCredits(u.email, -100)} className="px-4 py-2 bg-white/5 hover:bg-white hover:text-black rounded-lg text-[9px] font-black transition-all">-100</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Financial Relays */}
        {activeTab === 'payments' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade-in">
            {[
              { label: 'Razorpay', enabled: 'razorpayEnabled', key: 'razorpayKey', secret: 'razorpaySecret' }
            ].map(gw => (
              <div key={gw.label} className="p-10 rounded-[3rem] border border-white/5 bg-white/[0.01]">
                <div className="flex justify-between items-center mb-8 pb-8 border-b border-white/5">
                  <h3 className="text-xl font-bold italic uppercase">{gw.label}</h3>
                  <button 
                    onClick={() => handleSaveSettings({ [gw.enabled]: !context?.settings[gw.enabled as keyof AdminSettings] })}
                    className={`px-4 py-2 rounded-full text-[9px] font-black uppercase transition-all ${context?.settings[gw.enabled as keyof AdminSettings] ? 'bg-green-500 text-white shadow-[0_0_15px_rgba(34,197,94,0.4)]' : 'bg-gray-800 text-gray-400'}`}
                  >
                    {context?.settings[gw.enabled as keyof AdminSettings] ? 'Active' : 'Offline'}
                  </button>
                </div>
                <div className="space-y-6">
                  <div>
                    <label className="text-[10px] uppercase font-black text-gray-600 block mb-2">App ID / Key</label>
                    <input 
                      type="text" 
                      defaultValue={context?.settings[gw.key as keyof AdminSettings] as string} 
                      onBlur={(e) => handleSaveSettings({ [gw.key]: e.target.value })}
                      className="w-full bg-black border border-white/10 rounded-xl px-5 py-3 text-xs text-white focus:border-white transition-all outline-none" 
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-black text-gray-600 block mb-2">Secret Key</label>
                    <input 
                      type="password" 
                      defaultValue={context?.settings[gw.secret as keyof AdminSettings] as string} 
                      onBlur={(e) => handleSaveSettings({ [gw.secret]: e.target.value })}
                      className="w-full bg-black border border-white/10 rounded-xl px-5 py-3 text-xs text-white focus:border-white transition-all outline-none" 
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Brand Identity & Public Manifest Managers */}
        {(activeTab === 'login_branding' || activeTab === 'gallery') && (
          <div className="space-y-10 animate-fade-in">
            <div className="flex justify-between items-center bg-white/[0.02] border border-white/5 p-8 rounded-[2rem]">
              <div>
                  <p className="text-[10px] uppercase font-black text-gray-500 tracking-widest italic mb-1">Asset Control</p>
                  <h3 className="text-xl font-black uppercase">
                      {activeTab === 'login_branding' ? 'Login Branding Assets' : 'Public Gallery Assets'}
                  </h3>
              </div>
              {!isAddingAsset && (
                  <button onClick={() => setIsAddingAsset(true)} className="px-8 py-4 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-xl">
                      Add New Asset
                  </button>
              )}
            </div>

            {isAddingAsset && (
              <div className="p-10 rounded-[3rem] border border-white/10 bg-[#0B0B0B] shadow-2xl space-y-8 animate-fade-in">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    <div className="space-y-6">
                        <div>
                            <label className="text-[10px] uppercase font-black text-gray-600 block mb-3 ml-1">Upload Local Image</label>
                            <div 
                                onClick={() => fileInputRef.current?.click()}
                                className="w-full aspect-video rounded-3xl border-2 border-dashed border-white/10 bg-black flex flex-col items-center justify-center cursor-pointer hover:border-white/30 transition-all group overflow-hidden relative"
                            >
                                {previewImage ? (
                                    <img src={previewImage} className="w-full h-full object-cover" />
                                ) : (
                                    <>
                                        <span className="material-symbols-outlined !text-4xl text-white/20 group-hover:text-white transition-colors mb-2">upload_file</span>
                                        <p className="text-[10px] font-black uppercase text-white/40 group-hover:text-white transition-colors">Select from your device</p>
                                    </>
                                )}
                                <input 
                                    type="file" 
                                    ref={fileInputRef} 
                                    className="hidden" 
                                    accept="image/*"
                                    onChange={handleFileChange} 
                                />
                            </div>
                        </div>

                        <div>
                            <label className="text-[10px] uppercase font-black text-gray-600 block mb-3 ml-1">Or Provide Image URL</label>
                            <input 
                                type="text" 
                                placeholder="https://example.com/image.jpg" 
                                value={newAsset.url} 
                                onChange={e => {
                                    setNewAsset({...newAsset, url: e.target.value});
                                    setPreviewImage(e.target.value);
                                }} 
                                className="w-full bg-black border border-white/10 p-5 rounded-2xl text-xs text-white focus:border-white outline-none transition-all" 
                            />
                        </div>
                    </div>

                    <div className="space-y-6 flex flex-col justify-between">
                        <div>
                            <label className="text-[10px] uppercase font-black text-gray-600 block mb-3 ml-1">Creative Prompt / Description</label>
                            <textarea 
                                placeholder="Describe this asset (e.g. Minimalist architectural landscape...)" 
                                value={newAsset.prompt} 
                                onChange={e => setNewAsset({...newAsset, prompt: e.target.value})} 
                                className="w-full bg-black border border-white/10 p-5 rounded-3xl text-xs text-white h-40 resize-none focus:border-white outline-none transition-all"
                            />
                        </div>

                        <div className="flex gap-4">
                          <button 
                            onClick={() => handleAddAsset(activeTab === 'login_branding' ? 'login' : 'homepage')} 
                            className="flex-grow py-5 bg-white text-black text-[11px] font-black uppercase tracking-[0.2em] rounded-2xl shadow-xl hover:scale-[1.02] active:scale-95 transition-all"
                          >
                            Publish Asset
                          </button>
                          <button 
                            onClick={() => {
                                setIsAddingAsset(false);
                                setPreviewImage(null);
                            }} 
                            className="px-10 py-5 bg-white/5 border border-white/10 text-[11px] font-black uppercase rounded-2xl hover:bg-white/10 transition-all"
                          >
                            Cancel
                          </button>
                        </div>
                    </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {(activeTab === 'login_branding' ? context?.settings.loginPageAssets : context?.settings.homepageAssets)?.map(asset => (
                <div key={asset.id} className="relative aspect-[3/4] rounded-3xl overflow-hidden border border-white/10 group bg-white/5 shadow-xl transition-all hover:scale-[1.03]">
                  <img src={asset.url} className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all p-6 flex flex-col justify-end backdrop-blur-[2px]">
                      <p className="text-[8px] font-black uppercase text-white/50 tracking-widest mb-1">PROMPT</p>
                      <p className="text-[10px] font-bold text-white italic line-clamp-2">"{asset.prompt}"</p>
                  </div>
                  <button 
                    onClick={() => {
                        if(confirm("Confirm asset removal?")) {
                            deleteAsset(asset.id, activeTab === 'login_branding' ? 'login' : 'homepage');
                        }
                    }}
                    className="absolute top-4 right-4 p-3 bg-red-500 text-white rounded-xl opacity-0 group-hover:opacity-100 transition-all shadow-2xl hover:scale-110 active:scale-90"
                  >
                    <Icons.Trash />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tier Engine */}
        {activeTab === 'pricing' && (
          <div className="max-w-xl space-y-12 animate-fade-in">
            <div className="p-12 rounded-[3.5rem] border border-white/5 bg-white/[0.01] space-y-10 shadow-2xl">
              <div>
                  <h3 className="text-xl font-black uppercase italic tracking-widest mb-2">Computational Costing</h3>
                  <p className="text-xs text-gray-600">Configure how many neural credits are consumed for high-resolution generations.</p>
              </div>
              <div className="space-y-8 pt-6 border-t border-white/5">
                <div className="flex items-center justify-between p-6 bg-black rounded-3xl border border-white/5 group hover:border-white/20 transition-all">
                  <div>
                      <label className="text-[10px] font-black uppercase text-gray-500 block mb-1">2K Resolution Render</label>
                      <p className="text-[8px] uppercase tracking-widest text-gray-700">Cost per unique manifest</p>
                  </div>
                  <div className="flex items-center gap-4">
                      <input 
                        type="number" 
                        defaultValue={context?.settings.cost2K} 
                        onBlur={(e) => handleSaveSettings({ cost2K: parseInt(e.target.value) })}
                        className="w-20 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-center font-bold text-white focus:border-white transition-all outline-none" 
                      />
                      <span className="text-[10px] font-black text-gray-500 uppercase">Credits</span>
                  </div>
                </div>
                <div className="flex items-center justify-between p-6 bg-black rounded-3xl border border-white/5 group hover:border-white/20 transition-all">
                  <div>
                      <label className="text-[10px] font-black uppercase text-gray-500 block mb-1">4K Resolution Render</label>
                      <p className="text-[8px] uppercase tracking-widest text-gray-700">Cost per unique manifest</p>
                  </div>
                  <div className="flex items-center gap-4">
                      <input 
                        type="number" 
                        defaultValue={context?.settings.cost4K} 
                        onBlur={(e) => handleSaveSettings({ cost4K: parseInt(e.target.value) })}
                        className="w-20 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-center font-bold text-white focus:border-white transition-all outline-none" 
                      />
                      <span className="text-[10px] font-black text-gray-500 uppercase">Credits</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Neural Subsidy (Vouchers) */}
        {activeTab === 'vouchers' && (
          <div className="space-y-10 animate-fade-in">
            <div className="flex justify-between items-center bg-white/[0.02] border border-white/5 p-8 rounded-[2rem]">
               <div>
                   <h3 className="text-xl font-black uppercase">Active neural subsidies</h3>
                   <p className="text-[10px] uppercase font-black text-gray-500 tracking-widest italic">Voucher Configuration</p>
               </div>
               <button onClick={() => setIsAddingCoupon(true)} className="px-8 py-4 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-xl">
                   Generate Code
               </button>
            </div>

            {isAddingCoupon && (
              <div className="p-10 rounded-[3rem] border border-white/10 bg-[#0B0B0B] shadow-2xl animate-fade-in">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    <div>
                        <label className="text-[10px] font-black uppercase text-gray-600 block mb-3 ml-1">Subsidy Code</label>
                        <input type="text" placeholder="E.G. MERA50" value={newCoupon.code} onChange={e => setNewCoupon({...newCoupon, code: e.target.value})} className="w-full bg-black border border-white/10 p-5 rounded-2xl text-xs text-white uppercase font-bold focus:border-white outline-none transition-all" />
                    </div>
                    <div>
                        <label className="text-[10px] font-black uppercase text-gray-600 block mb-3 ml-1">Reduction Percentage (%)</label>
                        <input type="number" placeholder="50" value={newCoupon.discountPercent} onChange={e => setNewCoupon({...newCoupon, discountPercent: parseInt(e.target.value)})} className="w-full bg-black border border-white/10 p-5 rounded-2xl text-xs text-white font-bold focus:border-white outline-none transition-all" />
                    </div>
                </div>
                <div className="flex gap-4">
                    <button onClick={handleAddCoupon} className="flex-grow py-5 bg-white text-black text-[11px] font-black uppercase tracking-widest rounded-2xl hover:scale-[1.02] active:scale-95 transition-all shadow-xl">Initialize Protocol</button>
                    <button onClick={() => setIsAddingCoupon(false)} className="px-10 py-5 bg-white/5 border border-white/10 text-[11px] font-black uppercase rounded-2xl hover:bg-white/10 transition-all">Cancel</button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {context?.settings.coupons.map(c => (
                <div key={c.id} className="p-8 rounded-[2.5rem] border border-white/5 bg-white/[0.01] flex items-center justify-between hover:bg-white/[0.03] transition-all group">
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-white text-black rounded-2xl flex items-center justify-center font-black text-xl italic shadow-2xl">
                        {c.discountPercent}%
                    </div>
                    <div>
                      <div className="font-mono font-bold text-white text-lg uppercase tracking-widest">{c.code}</div>
                      <div className="text-[8px] text-gray-600 uppercase font-black tracking-widest mt-1 italic">Authorized neural voucher</div>
                    </div>
                  </div>
                  <button onClick={() => deleteCoupon(c.id)} className="p-4 text-red-500 bg-red-500/5 hover:bg-red-500 hover:text-white rounded-2xl transition-all shadow-xl"><Icons.Trash /></button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* System Settings Tab (Placeholder functionality for consistency) */}
        {activeTab === 'settings' && (
            <div className="max-w-2xl space-y-12 animate-fade-in">
                <div className="p-12 rounded-[3.5rem] border border-white/5 bg-white/[0.01] space-y-10 shadow-2xl">
                    <div className="border-b border-white/5 pb-8">
                        <h3 className="text-xl font-black uppercase italic tracking-widest mb-2">Core System Logic</h3>
                        <p className="text-xs text-gray-600">Global toggles for maintenance and model access.</p>
                    </div>
                    
                    <div className="space-y-8">
                        <div className="flex items-center justify-between p-6 bg-black rounded-3xl border border-white/5">
                            <div>
                                <p className="text-[10px] font-black uppercase text-white mb-1">Maintenance Mode</p>
                                <p className="text-[8px] uppercase tracking-widest text-gray-700 italic">Disables all public endpoints</p>
                            </div>
                            <button 
                                onClick={() => handleSaveSettings({ maintenanceMode: !context?.settings.maintenanceMode })}
                                className={`w-14 h-8 rounded-full transition-all relative ${context?.settings.maintenanceMode ? 'bg-red-500' : 'bg-gray-800'}`}
                            >
                                <div className={`absolute top-1 w-6 h-6 rounded-full bg-white transition-all ${context?.settings.maintenanceMode ? 'left-7' : 'left-1'}`}></div>
                            </button>
                        </div>

                        <div className="flex items-center justify-between p-6 bg-black rounded-3xl border border-white/5">
                            <div>
                                <p className="text-[10px] font-black uppercase text-white mb-1">Neural Engine Relay</p>
                                <p className="text-[8px] uppercase tracking-widest text-gray-700 italic">Global AI generation state</p>
                            </div>
                            <button 
                                onClick={() => handleSaveSettings({ aiProviderEnabled: !context?.settings.aiProviderEnabled })}
                                className={`w-14 h-8 rounded-full transition-all relative ${context?.settings.aiProviderEnabled ? 'bg-green-500' : 'bg-gray-800'}`}
                            >
                                <div className={`absolute top-1 w-6 h-6 rounded-full bg-white transition-all ${context?.settings.aiProviderEnabled ? 'left-7' : 'left-1'}`}></div>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        )}
      </main>
    </div>
  );
};

export default AdminPanel;
