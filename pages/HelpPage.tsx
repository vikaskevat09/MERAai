
import React, { useState } from 'react';
import { Icons } from '../constants';

const HelpPage: React.FC = () => {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "What are credits used for?",
      a: "Standard resolution (1K) generation is free and unlimited. Credits are only required for professional-grade 2K and 4K renders, which utilize our high-compute clusters."
    },
    {
      q: "Do credits expire?",
      a: "No. Purchased credits remain valid for the lifetime of your account. Guest credits, however, are tied to your local browser storage and should be migrated to a permanent account to avoid loss."
    },
    {
      q: "Can I use images commercially?",
      a: "Yes. All images generated through Lumina AI, whether via free or pro plans, come with a perpetual commercial license, provided they adhere to our Terms of Service."
    },
    {
      q: "How secure is my data?",
      a: "We use enterprise-grade SSL and a 'Zero-Knowledge' policy. We do not store your prompts for generic training purposes, and we do not sell your personal information."
    },
    {
      q: "The generation failed, but credits were deducted.",
      a: "Our system automatically detects failures and usually prevents deduction. If a deduction occurred for a failed render, please contact Support with your request ID for a manual credit restoration."
    }
  ];

  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#0B0B0B]">
      <div className="container mx-auto px-6 max-w-4xl">
        <header className="text-center mb-20">
          <div className="w-16 h-16 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-6 text-white">
            <Icons.History />
          </div>
          <h1 className="text-5xl font-bold mb-4 tracking-tighter uppercase">Support Nexus</h1>
          <p className="text-gray-500">Finding answers and providing feedback to improve the engine.</p>
        </header>

        <section className="space-y-4 mb-24">
          <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-gray-500 mb-8 ml-1">Knowledge Base</h3>
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className={`p-6 rounded-2xl border transition-all cursor-pointer ${activeFaq === idx ? 'border-white bg-white/[0.03]' : 'border-white/5 bg-white/[0.01] hover:border-white/10'}`}
              onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
            >
              <div className="flex justify-between items-center">
                <h4 className="font-bold text-white">{faq.q}</h4>
                <div className={`transition-transform duration-300 ${activeFaq === idx ? 'rotate-180' : ''}`}>
                   <Icons.ArrowRight />
                </div>
              </div>
              {activeFaq === idx && (
                <div className="mt-4 pt-4 border-t border-white/5 text-gray-400 text-sm leading-relaxed animate-fade-in">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-10 rounded-[2.5rem] bg-white text-black">
            <h3 className="text-2xl font-bold mb-4 uppercase tracking-tighter">Community Feedback</h3>
            <p className="text-sm font-medium mb-8">We evolve through your insights. Report bugs, request features, or share your work.</p>
            <a href="https://discord.gg/lumina" target="_blank" className="inline-flex items-center gap-2 font-black uppercase text-xs tracking-widest hover:underline">
              Join Discord <Icons.ArrowRight />
            </a>
          </div>

          <div className="p-10 rounded-[2.5rem] bg-black border border-white/10">
            <h3 className="text-2xl font-bold mb-4 uppercase tracking-tighter text-white">Contact Agents</h3>
            <p className="text-sm text-gray-500 mb-8">Can't find what you're looking for? Our human support team is available 24/7.</p>
            <a href="/#/contact" className="inline-flex items-center gap-2 font-black uppercase text-xs tracking-widest text-white hover:underline">
              Reach Out <Icons.ArrowRight />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpPage;
