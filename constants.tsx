
import React from 'react';
import { ImageQuality, Plan, AdminSettings } from './types';

export const INITIAL_GUEST_CREDITS = 0;
export const COST_2K = 5;
export const COST_4K = 5;

export interface ImageStyle {
  id: string;
  name: string;
  icon: string;
  booster: string;
}

export const IMAGE_STYLES: ImageStyle[] = [
  { id: 'none', name: 'Raw / None', icon: 'flare', booster: '' },
  { id: 'pixar', name: '3D Pixar', icon: 'toys', booster: '3d render, pixar style, disney animation, high detail, volumetric lighting, vibrant colors, masterpiece' },
  { id: 'cinematic', name: 'Cinematic', icon: 'movie', booster: 'professional cinematic photography, 8k resolution, dramatic lighting, shot on 35mm lens, highly detailed textures' },
  { id: 'cyberpunk', name: 'Cyberpunk', icon: 'precision_manufacturing', booster: 'cyberpunk aesthetic, neon city, futuristic, synthwave palette, high contrast, wet pavement reflections' },
  { id: 'anime', name: 'Studio Ghibli', icon: 'auto_awesome', booster: 'anime style, studio ghibli aesthetic, hand-painted textures, whimsical atmosphere, soft lighting' },
  { id: 'renaissance', name: 'Oil Painting', icon: 'palette', booster: 'classical oil painting, renaissance style, rich textured canvas, chiaroscuro lighting, museum quality' },
  { id: 'sketch', name: 'Pencil Sketch', icon: 'edit', booster: 'detailed pencil sketch, graphite shading, hand-drawn on textured paper, artistic hatching' },
  { id: 'minimalist', name: 'Minimalist', icon: 'square', booster: 'minimalist design, bauhaus aesthetic, clean lines, simple composition, soft neutral colors' },
  { id: 'steampunk', name: 'Steampunk', icon: 'settings', booster: 'steampunk aesthetic, brass gears, victorian technology, steam and smoke, intricate mechanical details' },
  { id: 'vaporwave', name: 'Vaporwave', icon: 'waves', booster: 'vaporwave aesthetic, 80s retro, pastel pink and teal, digital glitch art, lo-fi nostalgic glow' },
  { id: 'isometric', name: 'Isometric 3D', icon: 'layers', booster: 'isometric 3d art, low poly, clean digital illustration, stylized, colorful, toy-like' },
  { id: 'macro', name: 'Macro Shot', icon: 'center_focus_weak', booster: 'extreme macro photography, shallow depth of field, hyper-realistic details, sharp focus, professional bokeh' },
  { id: 'origami', name: 'Paper Craft', icon: 'content_cut', booster: 'origami paper craft, layered paper art, intricate folds, soft shadows, studio lighting' },
  { id: 'dark-fantasy', name: 'Gothic Noir', icon: 'dark_mode', booster: 'dark gothic fantasy, moody, mysterious atmosphere, black and white cinematic, sharp shadows' },
  { id: 'holographic', name: 'Hologram', icon: 'blur_on', booster: 'holographic projection, iridescent colors, translucent digital glow, flickering light particles' },
  { id: 'brutalist', name: 'Brutalist', icon: 'domain', booster: 'brutalist architecture style, raw concrete, heavy shadows, geometric, atmospheric fog' },
];

export const PLANS: Plan[] = [
  { id: 'creator-pro', name: 'Creator Pro', price: 4.99, credits: 160, isPopular: true },
  { id: 'pack-70', name: 'Credit Pack', price: 6.99, credits: 70 },
  { id: 'pack-150', name: 'Credit Pack', price: 10.99, credits: 150 },
  { id: 'pack-320', name: 'Credit Pack', price: 18.99, credits: 320 },
  { id: 'pack-700', name: 'Credit Pack', price: 34.99, credits: 700 },
];

export const DEFAULT_SETTINGS: AdminSettings = {
  geminiApiKey: 'REDACTED',
  aiProviderEnabled: true,
  cost2K: 5,
  cost4K: 5,
  enabledQualities: [ImageQuality.NORMAL, ImageQuality.TWO_K, ImageQuality.FOUR_K],
  razorpayEnabled: true,
  razorpayKey: 'rzp_test_S2zqQcTMKbdiNO',
  razorpaySecret: 'C7hRooTBSCf4XbI3AGW9G45m',
  stripeEnabled: false,
  stripePublishableKey: '',
  stripeSecretKey: '',
  paypalEnabled: false,
  paypalClientId: '',
  paypalSecretKey: '',
  maintenanceMode: false,
  homepageHeroText: 'The Future of Imagination',
  homepageHeroSubtext: 'Generate museum-grade images with MERA, the world\'s most powerful generative engine.',
  coupons: [
    { 
      id: 'default-1', 
      code: 'MERA20', 
      discountPercent: 20, 
      type: 'percentage', 
      usageLimit: 1000, 
      usedCount: 0, 
      expiryDate: '2025-12-31', 
      status: 'active' 
    },
    { 
      id: 'default-2', 
      code: 'VIKAS50', 
      discountPercent: 50, 
      type: 'percentage', 
      usageLimit: 1000, 
      usedCount: 0, 
      expiryDate: '2025-12-31', 
      status: 'active' 
    }
  ],
  homepageAssets: [
    { id: '1', url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000', prompt: 'Minimalist 3D abstract waves, silk texture, volumetric lighting, 8k cinematic.' },
    { id: '2', url: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1000', prompt: 'Cyberpunk architectual interior, neon accents, hyper-realistic glass reflections.' },
    { id: '3', url: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=1000', prompt: 'Organic liquid chrome splashes, studio lighting, macro photography.' },
    { id: '4', url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000', prompt: 'Futuristic satellite view of a glowing digital earth, deep space background.' },
    { id: '5', url: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1000', prompt: 'Brutalist concrete architecture in the fog, cinematic atmosphere, wide angle.' },
    { id: '6', url: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=1000', prompt: 'Ethereal bioluminescent forest at night, dreamlike quality, soft bokeh.' }
  ],
  loginPageAssets: [
    { id: 'l1', url: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=1000', prompt: 'Futuristic abstract neural network visualization, glowing fiber optics.' },
    { id: 'l2', url: 'https://images.unsplash.com/photo-1614728263952-84ea256f9679?q=80&w=1000', prompt: 'Hyper-realistic digital eye reflecting a complex UI, macro shot.' },
    { id: 'l3', url: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1000', prompt: 'Retro-futuristic computer setup, CRT glows, dusty atmosphere.' }
  ]
};

export const Icons = {
  Logo: () => (
    <div className="relative w-10 h-10 flex items-center justify-center rounded-2xl bg-black border border-white/20 logo-glow overflow-hidden">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path 
          className="logo-path"
          d="M4 18L12 6L20 18M4 18H8L12 12L16 18H20" 
          stroke="white" 
          strokeWidth="2.5" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        />
        <circle cx="12" cy="14" r="1.5" fill="white" className="animate-pulse" />
      </svg>
    </div>
  ),
  Sparkles: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m6 3 3 6-6 3 6 3-3 6 6-3 3 6 3-6 6 3-6-3 3-6-6-3 3-6-6 3Z"/>
    </svg>
  ),
  Wand: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 2H9l2 7H4l10 13 2-9h7Z"/>
    </svg>
  ),
  Layout: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>
  ),
  Settings: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>
  ),
  CreditCard: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>
  ),
  History: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></svg>
  ),
  User: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
  ),
  Lock: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
  ),
  LogOut: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>
  ),
  ArrowRight: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" x2="19" y1="12" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
  ),
  Check: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
  ),
  DollarSign: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" x2="12" y1="2" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
  ),
  BarChart: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" x2="12" y1="20" y2="10"/><line x1="18" x2="18" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="16"/></svg>
  ),
  Menu: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
  ),
  Close: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" x2="6" y1="6" y2="18"/><line x1="6" x2="18" y1="6" y2="18"/></svg>
  ),
  Edit: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
  ),
  Tag: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z"/><path d="M7 7h.01"/></svg>
  ),
  Trash: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
  ),
  X: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
  ),
  Github: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.43.372.823 1.102.823 2.222 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
  ),
  Discord: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037 19.736 19.736 0 0 0-4.885 1.515.069.069 0 0 0-.032.027C.533 9.048-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.419-2.157 2.419zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.419-2.157 2.419z"/></svg>
  ),
  Instagram: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.332 3.608 1.308.975.975 1.245 2.242 1.308 3.607.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.332 2.633-1.308 3.608-.975.975-2.242 1.245-3.607 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.332-3.608-1.308-.975-.975-1.245-2.242-1.308-3.607-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.062-1.366.332-2.633 1.308-3.608.975-.975 2.242-1.245 3.607-1.308 1.266-.058 1.646-.07 4.85-.07M12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.355 2.618 6.778 6.98 6.978 1.28.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.058-1.28.072-1.689.072-4.948 0-3.259-.014-3.668-.072-4.948-.199-4.355-2.618-6.778-6.979-6.978C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
  )
};
