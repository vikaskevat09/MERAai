
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { User, AdminSettings } from './types';
import { DEFAULT_SETTINGS, Icons, INITIAL_GUEST_CREDITS } from './constants';
import HomePage from './pages/HomePage';
import GeneratorPage from './pages/GeneratorPage';
import PricingPage from './pages/PricingPage';
import DashboardPage from './pages/DashboardPage';
import AdminPanel from './pages/AdminPanel';
import LoginPage from './pages/LoginPage';
import TermsPage from './pages/TermsPage';
import PrivacyPage from './pages/PrivacyPage';
import ContactPage from './pages/ContactPage';
import HelpPage from './pages/HelpPage';
import CheckoutPage from './pages/CheckoutPage';

interface AppState {
  user: User | null;
  guestCredits: number;
  settings: AdminSettings;
  isAuthenticated: boolean;
  login: (email: string, password?: string) => { success: boolean; message?: string };
  signup: (email: string, name: string, password?: string) => { success: boolean; message?: string };
  logout: () => void;
  deductCredits: (amount: number) => boolean;
  addCredits: (amount: number) => void;
  updateSettings: (newSettings: AdminSettings) => void;
  updateProfile: (name: string, email: string) => void;
}

export const AppContext = React.createContext<AppState | null>(null);

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('mera_user_session');
    return saved ? JSON.parse(saved) : null;
  });

  const [guestCredits, setGuestCredits] = useState<number>(() => {
    const saved = localStorage.getItem('mera_guest_credits');
    return saved ? parseInt(saved) : INITIAL_GUEST_CREDITS;
  });

  const [settings, setSettings] = useState<AdminSettings>(() => {
    const saved = localStorage.getItem('admin_settings');
    if (saved) {
      const parsed = JSON.parse(saved);
      return { ...DEFAULT_SETTINGS, ...parsed };
    }
    return DEFAULT_SETTINGS;
  });

  useEffect(() => {
    localStorage.setItem('mera_guest_credits', guestCredits.toString());
  }, [guestCredits]);

  useEffect(() => {
    localStorage.setItem('admin_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('mera_user_session', JSON.stringify(user));
    } else {
      localStorage.removeItem('mera_user_session');
    }
  }, [user]);

  const login = useCallback((email: string, password?: string) => {
    const storageKey = `mera_user_data_${email}`;
    const existingData = localStorage.getItem(storageKey);
    
    if (existingData) {
      const userData = JSON.parse(existingData);
      if (password && userData.password && userData.password !== password) {
        return { success: false, message: "Incorrect password." };
      }
      setUser(userData);
      return { success: true };
    }
    return { success: false, message: "Account not found." };
  }, []);

  const signup = useCallback((email: string, name: string, password?: string) => {
    const storageKey = `mera_user_data_${email}`;
    if (localStorage.getItem(storageKey)) {
      return { success: false, message: "Email already exists." };
    }
    const isAdmin = email === 'vikaskevat2005@gmail.com';
    const userData: User & { password?: string } = {
      id: Math.random().toString(36).substr(2, 9),
      email, name, password,
      credits: isAdmin ? 999999 : INITIAL_GUEST_CREDITS,
      role: isAdmin ? 'admin' : 'user',
      createdAt: new Date().toISOString()
    };
    localStorage.setItem(storageKey, JSON.stringify(userData));
    setUser(userData);
    return { success: true };
  }, []);

  const logout = useCallback(() => setUser(null), []);

  const deductCredits = useCallback((amount: number): boolean => {
    if (amount <= 0) return true;
    if (user) {
      if (user.credits >= amount) {
        const updatedUser = { ...user, credits: user.credits - amount };
        setUser(updatedUser);
        localStorage.setItem(`mera_user_data_${user.email}`, JSON.stringify(updatedUser));
        return true;
      }
    } else if (guestCredits >= amount) {
      setGuestCredits(prev => prev - amount);
      return true;
    }
    return false;
  }, [user, guestCredits]);

  const addCredits = useCallback((amount: number) => {
    if (user) {
      const updatedUser = { ...user, credits: user.credits + amount };
      setUser(updatedUser);
      localStorage.setItem(`mera_user_data_${user.email}`, JSON.stringify(updatedUser));
    } else {
      setGuestCredits(prev => prev + amount);
    }
  }, [user]);

  const updateProfile = useCallback((name: string, email: string) => {
    if (user) {
      const updatedUser = { ...user, name, email };
      setUser(updatedUser);
      localStorage.setItem(`mera_user_data_${user.email}`, JSON.stringify(updatedUser));
    }
  }, [user]);

  const updateSettings = useCallback((newSettings: AdminSettings) => setSettings(newSettings), []);

  const contextValue = useMemo(() => ({
    user, guestCredits, settings, isAuthenticated: !!user,
    login, signup, logout, deductCredits, addCredits, updateSettings, updateProfile
  }), [user, guestCredits, settings, login, signup, logout, deductCredits, addCredits, updateSettings, updateProfile]);

  return (
    <AppContext.Provider value={contextValue}>
      <HashRouter>
        <ScrollToTop />
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/generate" element={<GeneratorPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/checkout/:planId" element={<CheckoutPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/login" element={<LoginPage mode="login" />} />
            <Route path="/signup" element={<LoginPage mode="signup" />} />
            <Route path="/admin/*" element={<AdminPanel />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/help" element={<HelpPage />} />
          </Routes>
        </Layout>
      </HashRouter>
    </AppContext.Provider>
  );
};

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const context = React.useContext(AppContext);
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith('/admin');
  const isDashboardPage = location.pathname === '/dashboard';
  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup';
  
  const hideUI = isAdminPage || isAuthPage || location.pathname.startsWith('/checkout') || isDashboardPage;

  return (
    <div className={`flex flex-col min-h-screen-ios gpu-accelerated ${isDashboardPage ? 'h-[100dvh] overflow-hidden' : ''}`}>
      {!hideUI && <Navbar />}
      <main className="flex-grow pt-safe">{children}</main>
      {!hideUI && <Footer />}
    </div>
  );
};

const Navbar: React.FC = React.memo(() => {
  const context = React.useContext(AppContext);
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 15);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const displayCredits = context?.user ? context.user.credits : context?.guestCredits || 0;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 pt-safe will-change-[padding,background-color] ${
      scrolled 
        ? 'bg-black/95 backdrop-blur-3xl py-2 shadow-[0_1px_0_0_rgba(255,255,255,0.03)]' 
        : 'bg-transparent py-5'
    }`}>
      <div className="w-full px-6 md:px-12 flex items-center justify-between h-14 -mt-3 max-w-[2560px] mx-auto">
        {/* Left: Branding - Pushed to Left Corner */}
        <div className="flex-shrink-0 flex items-center">
          <Link to="/" className="inline-flex items-center gap-4 group">
            <div className="transition-transform duration-500 group-hover:scale-110 group-active:scale-95">
              <Icons.Logo />
            </div>
            <span className="font-black uppercase tracking-[-0.05em] text-lg hidden lg:inline group-hover:text-white/80 transition-colors">MERA <span className="text-gray-600 font-light">AI</span></span>
          </Link>
        </div>

        {/* Center: Essential Navigation - Remains Centered */}
        <div className="hidden md:flex items-center justify-center gap-12 text-[10px] font-black uppercase tracking-[0.25em] text-gray-400 absolute left-1/2 -translate-x-1/2">
          <Link to="/generate" className={`nav-link-underline transition-all duration-500 relative py-2 ${location.pathname === '/generate' ? 'text-white nav-link-active' : 'hover:text-white'}`}>
            Generate
          </Link>
          <Link to="/pricing" className={`nav-link-underline transition-all duration-500 relative py-2 ${location.pathname === '/pricing' ? 'text-white nav-link-active' : 'hover:text-white'}`}>
            Refill
          </Link>
          <Link to="/contact" className={`nav-link-underline transition-all duration-500 relative py-2 ${location.pathname === '/contact' ? 'text-white nav-link-active' : 'hover:text-white'}`}>
            Support
          </Link>
        </div>

        {/* Right: Actions & Quota - Pushed to Right Corner */}
        <div className="flex-shrink-0 flex items-center justify-end gap-4 lg:gap-6">
          {/* Quota Module */}
          <div className="hidden sm:flex items-center px-5 py-2 bg-[#080808] rounded-[1.2rem] min-w-[110px] transition-all hover:bg-white/[0.04] group border border-white/[0.03] shadow-inner animate-fade-in">
            <div className="flex flex-col items-start leading-none w-full">
              <span className="text-[8px] text-gray-600 uppercase font-black tracking-[0.25em] mb-1 opacity-60 group-hover:opacity-100 transition-opacity">Quota</span>
              <div className="flex items-center justify-between w-full pr-1">
                <span className="text-sm font-black text-white">{displayCredits}</span>
                <div className="w-1.5 h-1.5 rounded-full bg-zinc-700 shadow-[0_0_8px_rgba(255,255,255,0.08)] group-hover:bg-white group-hover:shadow-[0_0_10px_white] transition-all duration-500"></div>
              </div>
            </div>
          </div>
          
          {context?.isAuthenticated ? (
            <Link to="/dashboard" className="w-10 h-10 flex items-center justify-center rounded-[1rem] bg-white/5 hover:bg-white/10 border border-white/10 transition-all hover:scale-[1.05] active:scale-95 shadow-xl">
              <span className="material-symbols-outlined !text-xl text-gray-300">dashboard</span>
            </Link>
          ) : (
            <Link to="/login" className="px-7 py-2.5 bg-white text-black font-black uppercase text-[10px] tracking-[0.2em] rounded-[1.2rem] hover:scale-[1.05] active:scale-95 transition-all shadow-2xl shadow-white/5">Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
});

const Footer: React.FC = React.memo(() => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-black border-t border-white/5 pt-12 pb-8 pb-safe overflow-hidden relative">
      {/* Decorative Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      
      <div className="container mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand Identity */}
          <div className="col-span-1 md:col-span-2 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3 text-2xl font-bold">
              <Icons.Logo />
              <span className="font-black uppercase tracking-tighter">MERA AI</span>
            </Link>
            <p className="text-gray-500 text-xs max-w-sm leading-relaxed font-medium italic">
              A private generative laboratory specializing in high-fidelity neural image synthesis. Engineered for precision and privacy.
            </p>
            
            {/* Direct Connects */}
            <div className="flex items-center gap-4 pt-1">
              {[
                { icon: <Icons.X />, link: "https://x.com/" },
                { icon: <Icons.Discord />, link: "https://discord.com/" },
                { icon: <Icons.Instagram />, link: "https://instagram.com/" },
                { icon: <Icons.Github />, link: "https://github.com/vikaskevat2005" }
              ].map((social, i) => (
                <a key={i} href={social.link} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-gray-500 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all duration-500 shadow-lg group">
                  <div className="transition-transform duration-500 group-hover:scale-110">
                    {social.icon}
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Directory */}
          <div className="space-y-4">
            <h4 className="text-[8px] font-black uppercase tracking-[0.4em] text-white/30 italic">Interface</h4>
            <ul className="space-y-2 text-[10px] font-bold uppercase tracking-widest text-gray-600">
              <li><Link to="/generate" className="hover:text-white transition-all duration-300 flex items-center gap-2 group"><div className="w-1 h-1 rounded-full bg-white/0 group-hover:bg-white transition-all"></div> Studio</Link></li>
              <li><Link to="/pricing" className="hover:text-white transition-all duration-300 flex items-center gap-2 group"><div className="w-1 h-1 rounded-full bg-white/0 group-hover:bg-white transition-all"></div> Credits</Link></li>
              <li><Link to="/help" className="hover:text-white transition-all duration-300 flex items-center gap-2 group"><div className="w-1 h-1 rounded-full bg-white/0 group-hover:bg-white transition-all"></div> Support</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-all duration-300 flex items-center gap-2 group"><div className="w-1 h-1 rounded-full bg-white/0 group-hover:bg-white transition-all"></div> Direct</Link></li>
            </ul>
          </div>

          {/* Governance */}
          <div className="space-y-4">
            <h4 className="text-[8px] font-black uppercase tracking-[0.4em] text-white/30 italic">Governance</h4>
            <ul className="space-y-2 text-[10px] font-bold uppercase tracking-widest text-gray-600">
              <li><Link to="/terms" className="hover:text-white transition-all duration-300 flex items-center gap-2 group"><div className="w-1 h-1 rounded-full bg-white/0 group-hover:bg-white transition-all"></div> Legal</Link></li>
              <li><Link to="/privacy" className="hover:text-white transition-all duration-300 flex items-center gap-2 group"><div className="w-1 h-1 rounded-full bg-white/0 group-hover:bg-white transition-all"></div> Privacy</Link></li>
              <li><Link to="/terms" className="hover:text-white transition-all duration-300 flex items-center gap-2 group"><div className="w-1 h-1 rounded-full bg-white/0 group-hover:bg-white transition-all"></div> Compliance</Link></li>
            </ul>
          </div>
        </div>

        {/* Global Status Bar */}
        <div className="pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <p className="text-[8px] font-black uppercase tracking-[0.5em] text-gray-800">
              &copy; {currentYear} MERA TECHNOLOGIES. ALL RIGHTS RESERVED.
            </p>
          </div>
          
          <div className="flex items-center gap-4">
             <div className="px-3 py-1 bg-white/[0.02] border border-white/5 rounded-full flex items-center gap-2">
                <div className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse"></div>
                <span className="text-[8px] font-black uppercase tracking-widest text-gray-500">Node Status: Operational</span>
             </div>
             <span className="text-[8px] font-black uppercase tracking-[0.2em] text-gray-700">v4.5.2-rev</span>
          </div>
        </div>
      </div>
    </footer>
  );
});

export default App;
