'use client';
import { useState } from 'react';
import type { BacktestSubject } from '@pass/api-client';
import { Button, Segmented } from '@pass/ds-web';
import { FormAlert } from '@/components/auth/fields';
import { useBacktest } from '@/hooks/use-backtest';
import { failureText } from '@/lib/backtest-text';
import { BacktestResultView } from './backtest-result';

type Props = {
  /** What to run: a saved strategy or the form's draft. */
  request: () => BacktestSubject;
  market: 'DOMESTIC' | 'OVERSEAS' | 'CRYPTO';
  kind: 'PRICE_CONDITION' | 'REGULAR_BUY' | 'RULE';
  /** False until the draft has what a run needs (a symbol). */
  ready?: boolean;
};

const dayRanges = [
  { id: 30, label: '1개월' },
  { id: 90, label: '3개월' },
  { id: 182, label: '6개월' },
  { id: 365, label: '1년' },
];
const minuteRanges = [
  { id: 0, label: '오늘' },
  { id: 2, label: '3일' },
];

const ago = (days: number) => {
  const date = new Date(Date.now() - days * 86_400_000);
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul' }).format(date);
};

/**
 * 과거로 돌려 보기 (07 A15): pick how far back, run it on the server, show what would have happened. Coin rules use one
 * minute bars like the live judge; everything else uses day bars (KIS paper has no past minute bars for stocks).
 */
export function BacktestPanel({ request, market, kind, ready = true }: Props) {
  const minute = market === 'CRYPTO' && kind === 'RULE';
  const ranges = minute ? minuteRanges : dayRanges;
  const [days, setDays] = useState<number>(minute ? 2 : 90);
  const { backtest, error, running, start } = useBacktest();
  const range = ranges.some((r) => r.id === days) ? days : ranges[ranges.length - 1].id;

  const go = () => {
    void start({ ...request(), from: ago(range), interval: minute ? '1m' : '1d' });
  };
  const failed = backtest?.status === 'FAILED' ? failureText[backtest.errorCode ?? ''] ?? failureText.INTERNAL_ERROR : null;

  return (
    <div className="backtest">
      <div className="backtest-head">
        <Segmented label="돌려 볼 기간" items={ranges} value={range} onChange={setDays} />
        <Button size="small" variant="secondary" disabled={running || !ready} onClick={go}>
          {running ? '돌려 보는 중' : '과거로 돌려 보기'}
        </Button>
      </div>
      <FormAlert error={error ?? (failed ? { code: 'BACKTEST_FAILED', message: failed, requestId: '' } : null)} />
      {running && <p className="muted-note" role="status">지난 시세를 받아 계산하고 있어요</p>}
      {backtest?.status === 'DONE' && backtest.result && (
        <BacktestResultView result={backtest.result} market={market} stockRule={kind === 'RULE' && market !== 'CRYPTO'} />
      )}
    </div>
  );
}
