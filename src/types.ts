export type MarketCategory = 'Indices' | 'Futures' | 'Forex' | 'Government bond' | 'Crypto' | 'Stocks';

export interface MarketAsset {
  symbol: string;
  name: string;
  category: MarketCategory;
  price: number;
  change: number;
  changePercent: number;
  volume: string;
  high24h: number;
  low24h: number;
  sparklinePoints: number[];
  region?: string;
  regionFlag?: string;
  badgeBg: string;
  badgeText: string;
  badgeColor: string;
  marketCap?: string;
  peRatio?: number;
  openPrice?: number;
  prevClose?: number;
  description?: string;
}

export interface EconomicEvent {
  id: string;
  time: string;
  country: string;
  flagUrl: string;
  title: string;
  importance: 'low' | 'medium' | 'high';
  actual?: string;
  forecast?: string;
  previous?: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  source: string;
  timeAgo: string;
  snippet: string;
  category: string;
  tickerSymbol?: string;
  readTime: string;
  sentiment: 'bullish' | 'bearish' | 'neutral';
}

export interface PriceAlert {
  id: string;
  symbol: string;
  name: string;
  targetPrice: number;
  condition: 'above' | 'below';
  createdAt: string;
  triggered: boolean;
}

export type NavView = 
  | 'summary' 
  | 'calendar' 
  | 'news' 
  | 'screener' 
  | 'alerts' 
  | 'watchlist'
  | 'stocks'
  | 'crypto'
  | 'forex'
  | 'futures'
  | 'bonds';
