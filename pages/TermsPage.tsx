
import React from 'react';

const TermsPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#0B0B0B]">
      <div className="container mx-auto px-6 max-w-4xl">
        <header className="mb-16 border-b border-white/5 pb-10">
          <h1 className="text-5xl font-bold mb-4 tracking-tighter uppercase">Terms of Service</h1>
          <p className="text-gray-500 uppercase text-xs font-bold tracking-[0.3em]">Last Updated: May 20, 2024</p>
        </header>

        <div className="space-y-12 text-gray-400 leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest">1. Acceptance of Terms</h2>
            <p>
              By accessing and using Lumina AI ("the Platform"), you acknowledge that you have read, understood, and agree to be bound by these Terms of Service. If you do not agree to these terms, you must immediately cease all use of the Platform. Lumina AI reserves the right to modify these terms at any time, and such modifications shall be effective immediately upon publication.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest">2. Service Description</h2>
            <p>
              Lumina AI provides users with access to advanced generative artificial intelligence models for image creation. Services include, but are not limited to, the generation of 1K (Standard), 2K (High Definition), and 4K (Ultra Definition) images. Standard generation is currently provided as a free tier, while professional quality renders (2K/4K) require the consumption of digital credits purchased through the Platform.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest">3. User Conduct & Content</h2>
            <p>
              You agree not to use the Platform to generate any content that:
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li>Is illegal, harmful, or promotes violence against any individual or group.</li>
              <li>Infringes upon the intellectual property rights of others.</li>
              <li>Contains sexually explicit or highly offensive material.</li>
              <li>Impersonates any person or entity without legal authorization.</li>
            </ul>
            <p className="mt-4">
              Lumina AI reserves the right to terminate access and forfeit credits for any user found in violation of these safety guidelines.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest">4. Intellectual Property</h2>
            <p>
              <strong>Your Content:</strong> You retain ownership of the prompts you input into the Platform. To the extent permitted by law, you also own the specific image outputs generated through your use of the Platform, provided such use adheres to these terms.
            </p>
            <p className="mt-4">
              <strong>Our Platform:</strong> The Lumina AI name, logos, UI/UX design, and proprietary code are the exclusive property of Lumina Technologies Inc. and are protected by international copyright and trademark laws.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest">5. Credit System & Refunds</h2>
            <p>
              Digital credits purchased on Lumina AI are non-refundable and hold no cash value. Credits are deducted at the point of request for 2K and 4K renders. In the event of a technical failure where an image is not successfully delivered due to Platform error, credits may be restored at the sole discretion of the Lumina Support Team.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest">6. Limitation of Liability</h2>
            <p>
              THE PLATFORM IS PROVIDED "AS IS" WITHOUT WARRANTIES OF ANY KIND. LUMINA AI SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, OR CONSEQUENTIAL DAMAGES ARISING FROM YOUR USE OF THE SERVICE OR ANY CONTENT GENERATED THEREIN.
            </p>
          </section>
        </div>

        <div className="mt-20 p-8 rounded-3xl border border-white/5 bg-white/[0.02] flex items-center justify-between">
          <p className="text-xs text-gray-500 uppercase tracking-widest">Questions regarding these terms?</p>
          <a href="mailto:legal@lumina.ai" className="text-sm font-bold text-white hover:underline underline-offset-4">Legal Dept</a>
        </div>
      </div>
    </div>
  );
};

export default TermsPage;
