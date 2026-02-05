
import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../App';
import { PLANS, Icons } from '../constants';

const PricingPage: React.FC = () => {
  const context = useContext(AppContext);
  const navigate = useNavigate();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [emailInput, setEmailInput] = useState('');

  const handleBuyClick = (planId: string) => {
    if (!context?.isAuthenticated) {
      setShowLoginModal(true);
      return;
    }
    navigate(`/checkout/${planId}`);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.includes('@')) return;
    context?.login(emailInput);
    setShowLoginModal(false);
  };

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-5xl font-bold mb-6 tracking-tight">Refill Your Credits</h1>
          <p className="text-xl text-gray-500 leading-relaxed">
            Standard quality images are <span className="text-white font-bold underline underline-offset-4">FREE</span>. 
            High-quality 2K and 4K images use credits.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {PLANS.map((plan) => (
            <div 
              key={plan.id} 
              className={`relative p-10 rounded-[3rem] border transition-all duration-500 hover:translate-y-[-8px] ${
                plan.isPopular 
                  ? 'border-white bg-white/[0.03] scale-105 shadow-[0_20px_40px_rgba(255,255,255,0.05)]' 
                  : 'border-white/5 bg-[#111]'
              }`}
            >
              {plan.isPopular && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-white text-black text-[10px] font-bold px-6 py-2 rounded-full uppercase tracking-widest">
                  Best Value
                </div>
              )}
              
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-2 mb-8">
                <span className="text-5xl font-bold">${plan.price}</span>
                <span className="text-gray-500 uppercase text-xs font-bold tracking-widest">One-time</span>
              </div>

              <div className="space-y-4 mb-10">
                <div className="flex items-center gap-3 text-gray-300">
                  <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                    <Icons.Check />
                  </div>
                  <span className="font-medium">{plan.credits} HQ Credits</span>
                </div>
                <div className="flex items-center gap-3 text-gray-300">
                  <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                    <Icons.Check />
                  </div>
                  <span className="font-medium">Priority Queue</span>
                </div>
                <div className="flex items-center gap-3 text-gray-300">
                  <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                    <Icons.Check />
                  </div>
                  <span className="font-medium">Commercial License</span>
                </div>
              </div>

              <button 
                onClick={() => handleBuyClick(plan.id)}
                className={`w-full py-4 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-2 ${
                  plan.isPopular 
                    ? 'bg-white text-black hover:bg-gray-200 shadow-xl' 
                    : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'
                }`}
              >
                Buy Credits <Icons.ArrowRight />
              </button>
            </div>
          ))}
        </div>

        <div className="mt-24 p-12 rounded-[3rem] border border-white/5 bg-white/[0.01] text-center">
          <h3 className="text-2xl font-bold mb-4">Need More?</h3>
          <p className="text-gray-500 mb-8 max-w-xl mx-auto">For bulk orders or business accounts, please contact our support team.</p>
          <a href="mailto:support@mera.ai" className="inline-flex items-center gap-3 text-white font-bold hover:underline underline-offset-8">
            Contact Support <Icons.ArrowRight />
          </a>
        </div>
      </div>

      {/* Auth Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/95 backdrop-blur-xl">
          <div className="w-full max-w-md p-10 rounded-[2.5rem] bg-[#111] border border-white/10 shadow-2xl relative">
            <button 
              onClick={() => setShowLoginModal(false)}
              className="absolute top-8 right-8 text-gray-500 hover:text-white transition-colors"
            >
              <Icons.Close />
            </button>
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-2">Login Required</h2>
              <p className="text-gray-500 text-sm">Please login to continue with your purchase.</p>
            </div>
            <form onSubmit={handleLogin} className="space-y-4">
              <input 
                type="email" 
                placeholder="Enter email address" 
                required
                className="w-full px-6 py-4 rounded-2xl bg-black border border-white/10 text-white focus:border-white transition-all outline-none"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
              />
              <button 
                type="submit" 
                className="w-full py-4 bg-white text-black font-bold rounded-2xl hover:bg-gray-200 transition-all flex items-center justify-center gap-2"
              >
                Login <Icons.ArrowRight />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default PricingPage;
