export type NftType = 'Art' | 'Ticket' | 'Certificate' | 'Space';

export type RevenueModel = 
  | 'Museum & Exhibition Display'
  | 'Commercial Licensing'
  | 'Space Rental'
  | 'Physical Product Revenue Share';

export interface NFT {
  id: string;
  title: string;
  creator: string;
  type: NftType;
  revenueModel: RevenueModel;
  price: number; // In USDC/USD
  estimatedYield: string; // e.g. "$850/mo"
  imageUrl: string;
  description: string;
  utilityDetails: string;
  tavarnTrend: 'up' | 'down' | 'stable'; // Dynamic pricing trend
  tavarnValuationDiff: string; // e.g. "+2.4%"
}

export interface AppSettings {
  swipeSensitivity: number; // 1-100, default 50
  darkMode: boolean;
  hapticFeedback: boolean;
}

export interface UserState {
  walletConnected: boolean;
  address: string | null;
  liked: string[]; // IDs of liked NFTs
  viewed: string[]; // IDs of viewed/skipped NFTs
}

export interface FilterState {
  types: NftType[];
  revenueModels: RevenueModel[];
}

export type SwipeDirection = 'left' | 'right' | 'up' | 'down' | null;

export type ViewState = 'LANDING' | 'MARKETPLACE' | 'PROFILE' | 'SAVED' | 'MINT' | 'SETTINGS';