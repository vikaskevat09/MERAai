
import React, { useState, useContext, useEffect, useMemo, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AppContext } from '../App';
import { Icons } from '../constants';

interface LoginPageProps {
  mode: 'login' | 'signup';
}

const LoginPage: React.FC<LoginPageProps> = ({ mode }) => {
  const context = useContext(AppContext);
  const navigate = useNavigate();
  const rawAssets = context?.settings.loginPageAssets || [];
  const googleBtnRef = useRef<HTMLDivElement>(null);
  
  const CLIENT_ID = "1049595614573-f2i3vfh95s8c95flk69jvvv3iu4b4r8a.apps.googleusercontent.com";

  const loginAssets = useMemo(() => {
    if (rawAssets.length === 0) return [];
    let combined = [...rawAssets];
    while (combined.length < 12) {
      combined = [...combined, ...rawAssets.map(a => ({ ...a, id: `${a.id}-dup-${Math.random()}` }))];
    }
    return combined;
  }, [rawAssets]);
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [dob, setDob] = useState('');
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (context?.isAuthenticated) {
      navigate('/dashboard');
    }

    const initGoogle = () => {
      if (typeof (window as any).google !== 'undefined') {
        (window as any).google.accounts.id.initialize({
          client_id: CLIENT_ID,
          callback: handleGoogleCredentialResponse,
          auto_select: false,
        });

        if (googleBtnRef.current) {
          (window as any).google.accounts.id.renderButton(googleBtnRef.current, {
            theme: "outline",
            size: "large",
            width: googleBtnRef.current.offsetWidth || 380,
            shape: "pill",
            text: "continue_with",
            logo_alignment: "left"
          });
        }
      } else {
        setTimeout(initGoogle, 300);
      }
    };

    initGoogle();
  }, [context?.isAuthenticated, mode]);

  const handleGoogleCredentialResponse = (response: any) => {
    setIsLoading(true);
    setError(null);
    try {
      const base64Url = response.credential.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
          return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      }).join(''));

      const userObject = JSON.parse(jsonPayload);
      
      setTimeout(() => {
        // Social login check
        const result = context?.login(userObject.email);
        if (result?.success) {
          setIsLoading(false);
          navigate('/dashboard');
        } else {
          // If not found, create it (Social Login standard)
          context?.signup(userObject.email, userObject.name);
          setIsLoading(false);
          navigate('/dashboard');
        }
      }, 800);
    } catch (error) {
      setError("Social Authentication failed. Please use email.");
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (mode === 'signup' && !agreeTerms) {
      setError("Please agree to the Terms and Conditions.");
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      let result;
      if (mode === 'login') {
        result = context?.login(email, password);
      } else {
        const fullName = `${firstName} ${lastName}`.trim();
        result = context?.signup(email, fullName, password);
      }

      if (result?.success) {
        setIsLoading(false);
        navigate('/dashboard');
      } else {
        setError(result?.message || "An authentication error occurred.");
        setIsLoading(false);
      }
    }, 1200);
  };

  const getDriftClass = (index: number) => {
    const variants = ['animate-drift-1', 'animate-drift-2', 'animate-drift-3'];
    return variants[index % 3];
  };

  return (
    <div className="min-h-screen flex bg-[#050505] overflow-hidden">
      <div className="hidden lg:flex lg:w-[60%] relative h-screen border-r border-white/5 bg-black p-10 overflow-hidden">
         <div className="w-full h-full flex flex-col">
            <header className="mb-10 relative z-10 px-4">
               <Link to="/" className="inline-flex items-center gap-4 text-2xl font-black tracking-tighter text-white uppercase group">
                  <Icons.Logo />
                  MERA CORE STUDIO
               </Link>
               <h2 className="text-4xl font-black tracking-tighter mt-8 max-w-md uppercase leading-[0.9] italic">GENERATE PURE REALITY.</h2>
               <p className="text-gray-700 mt-4 max-w-xs text-[9px] uppercase tracking-[0.4em] font-black">Join the world's most sophisticated private generative engine.</p>
            </header>

            <div className="flex-grow overflow-hidden relative">
              <div className="columns-2 gap-10 space-y-10 h-full pb-32 pt-10 px-4">
                {loginAssets.map((asset, idx) => (
                    <div 
                      key={asset.id} 
                      className={`group relative rounded-[3rem] overflow-hidden border border-white/5 bg-white/[0.02] break-inside-avoid transition-all duration-1000 hover:scale-[1.05] hover:z-20 hover:shadow-[0_40px_100px_rgba(255,255,255,0.05)] ${getDriftClass(idx)}`}
                      style={{ animationDelay: `${idx * -0.5}s` }}
                    >
                      <img src={asset.url} alt="Showcase" loading="lazy" className="w-full object-cover transition-all duration-1000" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all p-8 flex flex-col justify-end backdrop-blur-[2px]">
                          <p className="text-[10px] text-white/50 uppercase font-black tracking-widest mb-2 italic">MANIFESTED AS</p>
                          <p className="text-sm text-white leading-relaxed font-bold italic line-clamp-2">"{asset.prompt}"</p>
                      </div>
                    </div>
                ))}
              </div>
              <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-black to-transparent z-10 pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-black to-transparent z-10 pointer-events-none"></div>
            </div>
         </div>
      </div>

      <div className="w-full lg:w-[40%] flex items-center justify-center px-6 lg:px-12 relative bg-[#050505] min-h-screen-ios overflow-y-auto pt-12">
        <div className="w-full max-w-[400px]">
          <div className="p-8 lg:p-10 rounded-[3rem] bg-[#0B0B0B] border border-white/5 shadow-2xl relative overflow-hidden">
            <div className="absolute -top-32 -right-32 w-64 h-64 bg-white/[0.02] rounded-full blur-[80px] pointer-events-none"></div>
            <div className="space-y-8 relative z-10">
              <div className="w-full flex justify-center">
                <div ref={googleBtnRef} className="w-full min-h-[46px]"></div>
              </div>

              <div className="relative flex items-center">
                <div className="flex-grow border-t border-white/5"></div>
                <span className="px-5 text-[8px] uppercase font-black tracking-[0.6em] text-gray-800 italic">OR CONTINUE WITH EMAIL</span>
                <div className="flex-grow border-t border-white/5"></div>
              </div>

              {error && (
                <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-[10px] font-black uppercase tracking-widest text-center animate-shake">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                {mode === 'signup' && (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[9px] uppercase font-black tracking-widest text-gray-700 mb-2.5 ml-1">First Name</label>
                        <input 
                          type="text" placeholder="John" required
                          className="w-full px-5 py-4 rounded-2xl bg-black border border-white/10 text-white focus:border-white transition-all outline-none text-xs font-bold input-glow"
                          value={firstName} onChange={(e) => setFirstName(e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] uppercase font-black tracking-widest text-gray-700 mb-2.5 ml-1">Last Name</label>
                        <input 
                          type="text" placeholder="Doe" required
                          className="w-full px-5 py-4 rounded-2xl bg-black border border-white/10 text-white focus:border-white transition-all outline-none text-xs font-bold input-glow"
                          value={lastName} onChange={(e) => setLastName(e.target.value)}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[9px] uppercase font-black tracking-widest text-gray-700 mb-2.5 ml-1">Date of Birth</label>
                      <input 
                        type="date" required
                        className="w-full px-5 py-4 rounded-2xl bg-black border border-white/10 text-white focus:border-white transition-all outline-none text-xs appearance-none font-bold input-glow"
                        style={{ colorScheme: 'dark' }}
                        value={dob} onChange={(e) => setDob(e.target.value)}
                      />
                    </div>
                  </>
                )}

                <div>
                  <label className="block text-[9px] uppercase font-black tracking-widest text-gray-700 mb-2.5 ml-1">Email Address</label>
                  <input 
                    type="email" placeholder="name@example.com" required
                    className="w-full px-5 py-4 rounded-2xl bg-black border border-white/10 text-white focus:border-white transition-all outline-none text-xs font-bold input-glow"
                    value={email} onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="relative">
                  <label className="block text-[9px] uppercase font-black tracking-widest text-gray-700 mb-2.5 ml-1">Password</label>
                  <div className="relative">
                    <input 
                      type={showPassword ? "text" : "password"} placeholder="••••••••" required
                      className="w-full px-5 py-4 pr-12 rounded-2xl bg-black border border-white/10 text-white focus:border-white transition-all outline-none text-xs font-bold input-glow"
                      value={password} onChange={(e) => setPassword(e.target.value)}
                    />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-white transition-colors">
                      <span className="material-symbols-outlined !text-xl">{showPassword ? 'visibility' : 'visibility_off'}</span>
                    </button>
                  </div>
                </div>

                {mode === 'login' ? (
                  <div className="flex items-center justify-between px-1">
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <div className="relative">
                        <input type="checkbox" className="sr-only" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} />
                        <div className={`w-5 h-5 rounded-md border border-white/10 transition-all flex items-center justify-center ${rememberMe ? 'bg-white border-white' : 'bg-black'}`}>
                          {rememberMe && <span className="material-symbols-outlined !text-black !text-sm font-bold">check</span>}
                        </div>
                      </div>
                      <span className="text-[9px] uppercase font-black tracking-widest text-gray-600 group-hover:text-gray-400 transition-colors">Stay Logged In</span>
                    </label>
                    <button type="button" className="text-[9px] uppercase font-black tracking-widest text-gray-600 hover:text-white transition-colors">Forgot Password?</button>
                  </div>
                ) : (
                  <label className="flex items-start gap-3 cursor-pointer group px-1">
                    <div className="relative mt-0.5">
                      <input type="checkbox" className="sr-only" checked={agreeTerms} onChange={(e) => setAgreeTerms(e.target.checked)} />
                      <div className={`w-5 h-5 rounded-md border border-white/10 transition-all flex items-center justify-center ${agreeTerms ? 'bg-white border-white' : 'bg-black'}`}>
                        {agreeTerms && <span className="material-symbols-outlined !text-black !text-sm font-bold">check</span>}
                      </div>
                    </div>
                    <span className="text-[9px] uppercase font-black tracking-widest text-gray-600 leading-normal group-hover:text-gray-400 transition-colors">
                      I agree to the <Link to="/terms" className="text-white hover:underline">Terms of Service</Link> and Privacy Policy.
                    </span>
                  </label>
                )}

                <button 
                  type="submit" disabled={isLoading}
                  className="w-full py-5 mt-4 bg-white text-black font-black uppercase tracking-[0.4em] rounded-[1.5rem] hover:scale-[1.03] active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed text-[11px] shadow-2xl shadow-white/5 group"
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-black border-t-transparent animate-spin rounded-full"></div>
                  ) : (
                    <>{mode === 'login' ? 'LOGIN' : 'SIGNUP'} <Icons.ArrowRight /></>
                  )}
                </button>
              </form>
            </div>
          </div>

          <div className="mt-8 text-center pb-10">
            {mode === 'login' ? (
              <Link to="/signup" className="text-white text-[11px] font-black uppercase tracking-[0.3em] hover:underline underline-offset-8 transition-all">SIGNUP</Link>
            ) : (
              <Link to="/login" className="text-white text-[11px] font-black uppercase tracking-[0.3em] hover:underline underline-offset-8 transition-all">LOGIN</Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
