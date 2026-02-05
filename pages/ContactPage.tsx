
import React, { useState } from 'react';
import { Icons } from '../constants';

const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#050505]">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h1 className="text-6xl font-bold mb-8 tracking-tighter uppercase">Direct Relations</h1>
            <p className="text-gray-500 text-lg mb-12 max-w-md">
              Whether you're looking for enterprise API access, technical support, or press inquiries, our team is ready to assist.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 text-white">
                   <Icons.DollarSign />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">Partnerships</h4>
                  <p className="text-sm text-gray-500">collab@lumina.ai</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 text-white">
                   <Icons.Lock />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">Security Response</h4>
                  <p className="text-sm text-gray-500">security@lumina.ai</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 text-white">
                   <Icons.User />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">Support Desk</h4>
                  <p className="text-sm text-gray-500">help@lumina.ai</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-10 rounded-[3rem] bg-[#0B0B0B] border border-white/5 shadow-2xl">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-20">
                <div className="w-20 h-20 rounded-full bg-white text-black flex items-center justify-center mb-6">
                  <Icons.Check />
                </div>
                <h3 className="text-2xl font-bold mb-4">Transmission Successful</h3>
                <p className="text-gray-500">Our agents will review your message and respond within 24 hours.</p>
                <button onClick={() => setSubmitted(false)} className="mt-8 text-white font-bold hover:underline">Send another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2 ml-1">Full Name</label>
                    <input type="text" required className="w-full px-5 py-3 rounded-xl bg-black border border-white/10 text-white focus:border-white transition-all outline-none" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2 ml-1">Email</label>
                    <input type="email" required className="w-full px-5 py-3 rounded-xl bg-black border border-white/10 text-white focus:border-white transition-all outline-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2 ml-1">Subject</label>
                  <select className="w-full px-5 py-3 rounded-xl bg-black border border-white/10 text-white focus:border-white transition-all outline-none appearance-none">
                    <option>Technical Support</option>
                    <option>Billing Inquiry</option>
                    <option>Enterprise Sales</option>
                    <option>Feedback & Suggestions</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2 ml-1">Inquiry</label>
                  <textarea required rows={5} className="w-full px-5 py-3 rounded-xl bg-black border border-white/10 text-white focus:border-white transition-all outline-none resize-none" placeholder="Describe your request..."></textarea>
                </div>
                <button type="submit" className="w-full py-4 bg-white text-black font-bold rounded-2xl flex items-center justify-center gap-3 hover:bg-gray-200 transition-all uppercase text-sm tracking-widest">
                  Deploy Message <Icons.ArrowRight />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
