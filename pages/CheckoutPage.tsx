
import React, { useContext, useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { AppContext } from '../App';
import { PLANS, Icons } from '../constants';

const TAX_RATE = 0.18; // 18% standard tax
const PLATFORM_FEE_RATE = 0.01; // 1% platform fee
const USD_TO_INR = 84; // Fixed conversion rate for processing

const COUNTRY_CODES = [
  { code: '+91', country: 'India', flag: '🇮🇳' },
  { code: '+1', country: 'USA', flag: '🇺🇸' },
  { code: '+44', country: 'UK', flag: '🇬🇧' },
  { code: '+61', country: 'Australia', flag: '🇦🇺' },
  { code: '+1', country: 'Canada', flag: '🇨🇦' },
  { code: '+971', country: 'UAE', flag: '🇦🇪' },
  { code: '+65', country: 'Singapore', flag: '🇸🇬' },
  { code: '+49', country: 'Germany', flag: '🇩🇪' },
  { code: '+33', country: 'France', flag: '🇫🇷' },
  { code: '+81', country: 'Japan', flag: '🇮🇹' },
  { code: '+86', country: 'China', flag: '🇨🇳' },
  { code: '+7', country: 'Russia', flag: '🇷🇺' },
  { code: '+55', country: 'Brazil', flag: '🇧🇷' },
  { code: '+27', country: 'South Africa', flag: '🇿🇦' },
  { code: '+39', country: 'Italy', flag: '🇮🇹' },
  { code: '+34', country: 'Spain', flag: '🇪🇸' },
  { code: '+82', country: 'South Korea', flag: '🇰🇷' },
  { code: '+62', country: 'Indonesia', flag: '🇮🇩' },
  { code: '+60', country: 'Malaysia', flag: '🇲🇾' },
  { code: '+66', country: 'Thailand', flag: '🇹🇭' },
  { code: '+84', country: 'Vietnam', flag: '🇻🇳' },
  { code: '+92', country: 'Pakistan', flag: '🇵🇰' },
  { code: '+880', country: 'Bangladesh', flag: '🇧🇩' },
  { code: '+94', country: 'Sri Lanka', flag: '🇱🇰' },
];

const CheckoutPage: React.FC = () => {
  const { planId } = useParams<{ planId: string }>();
  const context = useContext(AppContext);
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  
  // Checkout Billing States
  const [firstName, setFirstName] = useState('');
  const [surname, setSurname] = useState('');
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [phoneNumber, setPhoneNumber] = useState('');
  
  // Coupon State
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number } | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);

  const plan = PLANS.find(p => p.id === planId);

  useEffect(() => {
    if (!context?.isAuthenticated) {
      navigate('/login');
    }
    if (!plan) {
      navigate('/pricing');
    } else {
      setFirstName(context?.user?.name || '');
      setEmail(context?.user?.email || '');
    }
  }, [context, plan, navigate]);

  if (!plan || !context) return null;

  const handleApplyCoupon = () => {
    setCouponError(null);
    const code = couponInput.toUpperCase().trim();
    if (!code) return;

    const coupon = context.settings.coupons.find(c => c.code === code && c.status === 'active');
    if (coupon) {
      setAppliedCoupon({ code: coupon.code, discount: coupon.discountPercent });
      setCouponInput('');
    } else {
      setCouponError('Invalid or expired discount code');
      setTimeout(() => setCouponError(null), 3000);
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  const calculateBreakdown = () => {
    const subtotal = plan.price;
    const discountAmount = appliedCoupon ? (subtotal * appliedCoupon.discount) / 100 : 0;
    const discountedPrice = subtotal - discountAmount;
    const taxAmount = discountedPrice * TAX_RATE;
    const platformFee = discountedPrice * PLATFORM_FEE_RATE;
    const finalTotal = discountedPrice + taxAmount + platformFee;

    return {
      subtotal,
      discountAmount,
      taxAmount,
      platformFee,
      finalTotal
    };
  };

  const breakdown = calculateBreakdown();

  const handlePayment = async () => {
    if (!plan) return;
    
    // Validation
    if (!firstName.trim()) {
      alert("Please enter your name.");
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      alert("Please enter a valid email address.");
      return;
    }
    if (!phoneNumber || phoneNumber.length < 10) {
      alert("Please enter a valid mobile number.");
      return;
    }
    
    setIsProcessing(true);
    const amountInINR = Math.round(breakdown.finalTotal * USD_TO_INR);
    
    setStatusMessage('Opening Razorpay Secure Window...');
    
    const rzpKeyId = context.settings.razorpayKey;
    
    if (!rzpKeyId) {
      alert("Razorpay Key ID is not configured in Admin Panel.");
      setIsProcessing(false);
      return;
    }

    const options = {
      key: rzpKeyId,
      amount: amountInINR * 100, // Amount in paise
      currency: "INR",
      name: "MERA AI Studio",
      description: `Neural Credits: ${plan.credits} Units`,
      image: "https://lumina.ai/favicon.ico",
      handler: function (response: any) {
        setStatusMessage('Verifying Transaction...');
        completePurchase('Razorpay Payment', response.razorpay_payment_id);
      },
      prefill: {
        name: `${firstName} ${surname}`,
        email: email,
        contact: `${countryCode}${phoneNumber}`,
      },
      theme: { color: "#000000" },
      modal: { 
        ondismiss: () => {
          setIsProcessing(false);
          setStatusMessage('');
        }
      }
    };

    try {
      if (!(window as any).Razorpay) {
        alert("Payment gateway script failed to load. Please refresh.");
        setIsProcessing(false);
        return;
      }
      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error("Razorpay error:", err);
      alert("Failed to initialize payment gateway.");
      setIsProcessing(false);
    }
  };

  const completePurchase = (gateway: string, txId?: string) => {
    const transaction = {
      id: txId || `TXN-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      userEmail: context.user?.email || 'unknown',
      customerName: `${firstName} ${surname}`,
      customerEmail: email,
      customerPhone: `${countryCode}${phoneNumber}`,
      planName: plan.name,
      amountUSD: breakdown.finalTotal.toFixed(2),
      credits: plan.credits,
      couponUsed: appliedCoupon?.code || null,
      taxIncludedUSD: breakdown.taxAmount.toFixed(2),
      platformFeeUSD: breakdown.platformFee.toFixed(2),
      gateway: gateway,
      timestamp: new Date().toISOString()
    };

    const savedTransactions = JSON.parse(localStorage.getItem('lumina_transactions') || '[]');
    localStorage.setItem('lumina_transactions', JSON.stringify([transaction, ...savedTransactions]));

    context.addCredits(plan.credits);
    setIsProcessing(false);
    navigate('/dashboard', { state: { paymentSuccess: true } });
  };

  return (
    <div className="pt-20 pb-20 min-h-screen bg-[#050505]">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="mb-6 animate-fade-in opacity-0" style={{ animationDelay: '100ms', animationFillMode: 'forwards' }}>
          <Link to="/pricing" className="text-gray-600 hover:text-white flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest transition-colors group">
            <div className="rotate-180 group-hover:-translate-x-1 transition-transform"><Icons.ArrowRight /></div>
            Change Plan
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-8 animate-fade-in opacity-0" style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}>
            <div className="p-10 rounded-[2.5rem] bg-[#0B0B0B] border border-white/5 shadow-2xl">
              <h3 className="text-lg font-black uppercase tracking-widest border-b border-white/5 pb-6 italic">Secure Relay</h3>
              
              <div className="space-y-6 pt-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest block mb-2 ml-1">First Name</label>
                    <input 
                      type="text" 
                      placeholder="Enter name"
                      className="w-full bg-black border border-white/10 rounded-2xl px-5 py-3.5 text-xs text-white focus:border-white outline-none transition-all font-bold italic" 
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest block mb-2 ml-1">Last Name</label>
                    <input 
                      type="text" 
                      placeholder="Optional"
                      className="w-full bg-black border border-white/10 rounded-2xl px-5 py-3.5 text-xs text-white focus:border-white outline-none transition-all font-bold italic" 
                      value={surname}
                      onChange={(e) => setSurname(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest block mb-2 ml-1">Relay Email</label>
                  <input 
                    type="email" 
                    placeholder="name@example.com"
                    className="w-full bg-black border border-white/10 rounded-2xl px-5 py-3.5 text-xs text-white focus:border-white outline-none transition-all font-bold" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div>
                  <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest block mb-2 ml-1">Contact Relay</label>
                  <div className="flex bg-black border border-white/10 rounded-2xl overflow-hidden focus-within:border-white transition-all">
                    <select 
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                      className="bg-transparent px-3 text-xs text-white outline-none appearance-none cursor-pointer border-r border-white/10 font-bold"
                    >
                      {COUNTRY_CODES.map((c, idx) => (
                        <option key={idx} value={c.code} className="bg-[#0B0B0B]">
                          {c.flag} {c.code}
                        </option>
                      ))}
                    </select>
                    <input 
                      type="tel" 
                      placeholder="10 digit number"
                      className="flex-grow bg-transparent px-5 py-3.5 text-xs text-white outline-none font-bold tracking-widest" 
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value.replace(/[^0-9]/g, '').slice(0, 10))}
                    />
                  </div>
                </div>

                <div className="pt-8 border-t border-white/5">
                   <div className="flex items-center gap-4 p-6 rounded-3xl bg-white text-black shadow-xl">
                      <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-black/5">
                        <Icons.CreditCard />
                      </div>
                      <div>
                        <span className="text-base font-black uppercase tracking-widest italic">Razorpay Secure</span>
                        <p className="text-[8px] opacity-50 uppercase font-black tracking-[0.3em] mt-1 italic">Verified Neural Relay</p>
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-8 animate-fade-in opacity-0" style={{ animationDelay: '400ms', animationFillMode: 'forwards' }}>
            <div className="p-10 rounded-[2.5rem] bg-white text-black shadow-2xl">
                <div className="flex justify-between items-start mb-8 pb-8 border-b border-black/5">
                  <div>
                    <h3 className="text-xl font-black italic uppercase tracking-tight">{plan.name}</h3>
                    <p className="text-[10px] uppercase font-black tracking-widest text-gray-400 mt-1">{plan.credits} Credits</p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-black italic">${breakdown.subtotal.toFixed(2)}</p>
                  </div>
                </div>

                {/* Voucher Section */}
                <div className="mb-8 p-6 rounded-3xl bg-black/[0.03] border border-black/5">
                   <label className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-400 block mb-3 ml-1">Promo Protocol</label>
                   {!appliedCoupon ? (
                     <div className="flex gap-2">
                        <input 
                          type="text" 
                          placeholder="ENTER VOUCHER" 
                          className="flex-grow bg-white border border-black/10 rounded-xl px-4 py-3 text-[10px] font-black uppercase tracking-widest focus:border-black outline-none transition-all"
                          value={couponInput}
                          onChange={(e) => setCouponInput(e.target.value)}
                        />
                        <button 
                          onClick={handleApplyCoupon}
                          className="px-6 py-3 bg-black text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-gray-800 transition-all active:scale-95 shadow-lg"
                        >
                          Verify
                        </button>
                     </div>
                   ) : (
                     <div className="flex items-center justify-between p-3 rounded-xl bg-green-500/10 border border-green-500/20">
                        <div className="flex items-center gap-3">
                           <div className="w-6 h-6 rounded-full bg-green-500 text-white flex items-center justify-center">
                              <Icons.Check />
                           </div>
                           <div>
                              <p className="text-[10px] font-black text-green-700 uppercase tracking-widest italic">{appliedCoupon.code}</p>
                              <p className="text-[8px] font-bold text-green-600 uppercase tracking-widest">Neural Subsidy: {appliedCoupon.discount}%</p>
                           </div>
                        </div>
                        <button 
                          onClick={removeCoupon}
                          className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                        >
                           <Icons.Close />
                        </button>
                     </div>
                   )}
                   {couponError && <p className="mt-2 text-[9px] font-bold text-red-500 uppercase tracking-widest ml-1 animate-shake">{couponError}</p>}
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-gray-400">
                    <span>Base Tier Cost</span>
                    <span>${plan.price.toFixed(2)}</span>
                  </div>
                  {appliedCoupon && (
                    <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-green-600">
                      <span>Neural Subsidy</span>
                      <span>-${breakdown.discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-gray-400">
                    <span>System Tax & Fees</span>
                    <span>+${(breakdown.taxAmount + breakdown.platformFee).toFixed(2)}</span>
                  </div>
                  <div className="pt-6 border-t border-black/5 flex justify-between items-center">
                    <span className="text-sm font-black uppercase tracking-widest italic">Net Total</span>
                    <span className="text-5xl font-black italic tracking-tighter">${breakdown.finalTotal.toFixed(2)}</span>
                  </div>
                </div>

                <div className="mb-6 p-4 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-between">
                   <p className="text-[8px] font-black uppercase tracking-[0.2em] text-gray-400">Estimated INR Exchange</p>
                   <p className="text-xs font-black tracking-tight italic">~ ₹{Math.round(breakdown.finalTotal * USD_TO_INR).toLocaleString()}</p>
                </div>

                <button 
                  onClick={handlePayment}
                  disabled={isProcessing}
                  className="w-full py-6 bg-black text-white font-black uppercase tracking-[0.3em] rounded-3xl flex items-center justify-center gap-4 hover:bg-gray-900 active:scale-95 transition-all shadow-2xl disabled:opacity-50 text-[12px] relative overflow-hidden group"
                >
                  {isProcessing ? (
                    <div className="flex items-center gap-4">
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white animate-spin rounded-full"></div>
                      <span className="animate-pulse tracking-widest">{statusMessage}</span>
                    </div>
                  ) : (
                    <>Proceed to Payment <Icons.ArrowRight /></>
                  )}
                </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
