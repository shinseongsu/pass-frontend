import type { EnvironmentId } from './environments';

export type Holding = {
  id: string;
  symbol: string;
  name: string;
  exchange: string;
  currency: 'KRW' | 'USD';
  quantity: string;
  availableQuantity: string;
  averagePrice: string | null;
  currentPrice: string | null;
  purchaseAmount: string | null;
  valuation: string | null;
  profit: string | null;
  profitRate: string | null;
  priceChangeRate: string | null;
};
export type AccountSnapshot = {
  environment: EnvironmentId;
  currency: 'KRW' | 'USD';
  updatedAt: string;
  summary: {
    valuation: string | null;
    purchaseAmount: string | null;
    profit: string | null;
    profitRate: string | null;
    cash: string | null;
    totalAssets: string | null;
  };
  holdings: Holding[];
  notices: string[];
};
export type AccountError = { code: string; message: string; requestId: string };
