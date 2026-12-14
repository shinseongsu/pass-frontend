'use client';
import { useEffect, useState } from 'react';
import { fetchStockGraph, type StockGraph } from '@pass/api-client';

/** `none`: nothing collected for this stock yet. `failed`: insight did not answer; the screen says so quietly. */
export type GraphState = { status: 'loading' | 'ready' | 'none' | 'failed'; graph: StockGraph | null };

/** 공시와 관계 (07 C6 graph) of one stock, read once per stock. */
export function useStockGraph(market: string, symbol: string): GraphState {
  const [state, setState] = useState<GraphState & { key: string }>({ key: '', status: 'loading', graph: null });
  const key = `${market}:${symbol}`;
  useEffect(() => {
    const controller = new AbortController();
    void fetchStockGraph(market, symbol, { signal: controller.signal }).then((answer) => {
      if (controller.signal.aborted) return;
      if (answer.ok && answer.data.available && answer.data.view) setState({ key, status: 'ready', graph: answer.data.view });
      else if (!answer.ok && answer.status === 404) setState({ key, status: 'none', graph: null });
      else setState({ key, status: 'failed', graph: null });
    });
    return () => controller.abort();
  }, [market, symbol, key]);
  return state.key === key ? state : { status: 'loading', graph: null };
}
