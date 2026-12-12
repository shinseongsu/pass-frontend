'use client';
import { useEffect, useState } from 'react';
import { fetchRiskLimits, type RiskLimits } from '@pass/api-client';

/** The user's order limits for one market. Used to work out the largest quantity and to name a limit once crossed (A7). */
export function useRiskLimits(market: 'DOMESTIC' | 'OVERSEAS', accountId: string | null): RiskLimits | null {
  const [limits, setLimits] = useState<{ key: string; value: RiskLimits | null }>({ key: '', value: null });
  const key = `${market}:${accountId ?? ''}`;
  useEffect(() => {
    const controller = new AbortController();
    void fetchRiskLimits(market, accountId, { signal: controller.signal }).then((answer) => {
      if (!controller.signal.aborted) setLimits({ key, value: answer.ok ? answer.data : null });
    });
    return () => controller.abort();
  }, [market, accountId, key]);
  return limits.key === key ? limits.value : null;
}
