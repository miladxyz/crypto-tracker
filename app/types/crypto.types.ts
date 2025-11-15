export interface Quote {
  name: string;
  price: number;
  percentChange24h: number;
  percentChange7d: number;
  marketCap: number;
  volume24h: number;
}

export interface Crypto {
  id: number;
  name: string;
  symbol: string;
  cmcRank: number;
  quotes: Quote[];
}

export interface CachedData {
  id: string;
  data: Crypto[];
  timestamp: number;
}

export interface PaginationParams {
  page: number;
  limit: number;
}