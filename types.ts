
export enum ImageQuality {
  NORMAL = 'Normal',
  TWO_K = '2K',
  FOUR_K = '4K'
}

export enum AspectRatio {
  SQUARE = '1:1',
  LANDSCAPE = '16:9',
  PORTRAIT = '9:16',
  PHOTO = '4:3',
  TALL = '3:4'
}

export interface Creation {
  id: string;
  url: string;
  prompt: string;
  ratio: AspectRatio;
  quality: ImageQuality;
  isFavorite: boolean;
  createdAt: string;
}

export interface HomepageAsset {
  id: string;
  url: string;
  prompt: string;
}

export interface Plan {
  id: string;
  name: string;
  price: number;
  credits: number;
  isPopular?: boolean;
}

export interface User {
  id: string;
  email: string;
  name: string;
  credits: number;
  role: 'user' | 'admin';
  createdAt: string;
  status?: 'active' | 'suspended';
}

export interface Transaction {
  id: string;
  userEmail: string;
  customerName: string;
  customerEmail?: string;
  customerPhone?: string;
  planName: string;
  amountUSD: string;
  credits: number;
  timestamp: string;
  couponUsed?: string | null;
  taxIncludedUSD?: string;
  platformFeeUSD?: string;
  gateway?: string;
}

export interface Coupon {
  id: string;
  code: string;
  discountPercent: number;
  type: 'percentage' | 'flat';
  usageLimit: number;
  usedCount: number;
  expiryDate: string;
  status: 'active' | 'expired' | 'disabled';
}

export interface AdminSettings {
  geminiApiKey: string;
  aiProviderEnabled: boolean;
  cost2K: number;
  cost4K: number;
  enabledQualities: ImageQuality[];
  // Razorpay
  razorpayEnabled: boolean;
  razorpayKey: string;
  razorpaySecret: string;
  // Stripe
  stripeEnabled: boolean;
  stripePublishableKey: string;
  stripeSecretKey: string;
  // PayPal
  paypalEnabled: boolean;
  paypalClientId: string;
  paypalSecretKey: string;
  maintenanceMode: boolean;
  homepageHeroText: string;
  homepageHeroSubtext: string;
  coupons: Coupon[];
  homepageAssets: HomepageAsset[];
  loginPageAssets: HomepageAsset[];
}
