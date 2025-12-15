export interface GroundingChunk {
  web?: {
    uri: string;
    title: string;
  };
}

export interface GroundingMetadata {
  groundingChunks: GroundingChunk[];
}

export interface NewsResponse {
  content: string;
  groundingMetadata?: GroundingMetadata;
  timestamp: string;
}

export enum NewsCategory {
  GLOBAL = '全球宏觀',
  TAIWAN = '台股動態',
  US_MARKET = '美股市場',
  CRYPTO = '加密貨幣',
  TECH = '科技趨勢',
  FOREX = '外匯債市'
}

export interface MarketIndex {
  name: string;
  value: string;
  change: string;
  isPositive: boolean;
}