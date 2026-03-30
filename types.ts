export interface Player {
  id: string;
  name: string;
  number: string;
  position: string;
  battingAvg: string;
  hits: number;
  runs: number;
  rbi: number;
  homeRuns: number;
  gamesPlayed: number;
}

export interface Game {
  id: string;
  date: string;
  time: string;
  opponent: string;
  location: string;
  isHome: boolean;
  result?: {
    teamScore: number;
    opponentScore: number;
  };
}

export interface TeamSettings {
  teamName: string;
  primaryColor: string;
  secondaryColor: string;
  season: string;
  logoEmoji: string;
  customLogo?: string; // Base64 encoded custom logo image
  scheduledColor?: string; // Color for scheduled games
  winColor?: string; // Color for won games
  lossColor?: string; // Color for lost games
  tieColor?: string; // Color for tied games
}

export interface MerchItem {
  id: string;
  name: string;
  description: string;
  price: string;
  image?: string; // Base64 encoded product image
  shopUrl: string;
  category: 'apparel' | 'accessories' | 'equipment' | 'other';
  featured: boolean;
}
