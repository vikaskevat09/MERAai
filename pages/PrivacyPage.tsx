
import React from 'react';

const PrivacyPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#0B0B0B]">
      <div className="container mx-auto px-6 max-w-4xl">
        <header className="mb-16 border-b border-white/5 pb-10">
          <h1 className="text-5xl font-bold mb-4 tracking-tighter uppercase">Privacy Governance</h1>
          <p className="text-gray-500 uppercase text-xs font-bold tracking-[0.3em]">Last Updated: May 20, 2024</p>
        </header>

        <div className="space-y-12 text-gray-400 leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest">1. Commitment to Privacy</h2>
            <p>
              At Lumina AI, we operate on a "Zero-Knowledge" philosophy. We believe your imagination belongs to you. Our privacy practices are designed to provide maximum transparency while minimizing data footprint.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest">2. Information Collection</h2>
            <p>We collect only the essential data required to provide our service:</p>
            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li><strong>Account Information:</strong> Email, name, and DOB for registered users to manage credits and security.</li>
              <li><strong>Prompt Data:</strong> The text prompts you provide are processed by our AI models to generate images. We do not use your private prompts to train generic public models.</li>
              <li><strong>Usage Metrics:</strong> Anonymous data regarding generation frequency and error rates to improve Platform stability.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest">3. Third-Party Integrations</h2>
            <p>
              We utilize select enterprise partners to power our Platform:
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li><strong>Secure Neural API:</strong> We utilize advanced third-party neural processing for image generation. Data passed to these providers is subject to enterprise privacy standards.</li>
              <li><strong>Razorpay:</strong> For secure payment processing. Lumina AI does not store your credit card or banking credentials.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest">4. Cookies & Local Storage</h2>
            <p>
              We use local storage to maintain guest credit balances and session persistence. These are essential for the Platform's core functionality. You can manage these through your browser settings, though clearing them will result in the loss of guest credits.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest">5. Data Retention</h2>
            <p>
              Generated images are stored in our secure cloud for your convenience. You may delete your images from your history at any time. Upon account deletion, all associated personal data is purged from our production databases within 30 days.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest">6. Your Rights (GDPR/CCPA)</h2>
            <p>
              You have the right to access, rectify, or erase your personal data. You may also request a portable copy of your data. For any such requests, please contact our Data Protection Officer at privacy@lumina.ai.
            </p>
          </section>
        </div>

        <div className="mt-20 p-8 rounded-3xl border border-white/5 bg-white/[0.02] flex items-center justify-between">
          <p className="text-xs text-gray-500 uppercase tracking-widest">Security or Privacy concern?</p>
          <a href="mailto:privacy@lumina.ai" className="text-sm font-bold text-white hover:underline underline-offset-4">Contact DPO</a>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPage;
