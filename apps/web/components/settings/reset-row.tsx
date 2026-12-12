'use client';
import { useState } from 'react';
import {
  formatMoney,
  resetVirtualAccount,
  type AccountReset,
  type VirtualAccount,
} from '@pass/api-client';
import { Button } from '@pass/ds-web';
import { FormAlert } from '@/components/auth/fields';
import { useSubmit } from '@/components/auth/use-submit';
import { useMarketTime } from '@/hooks/use-market-time';

export const marketName = { DOMESTIC: '국내 주식', OVERSEAS: '미국 주식', CRYPTO: '코인' } as const;
const zone = {
  DOMESTIC: 'Asia/Seoul',
  OVERSEAS: 'America/New_York',
  CRYPTO: 'Asia/Seoul',
} as const;
const localDay = (at: Date, tz: string) => at.toLocaleDateString('en-CA', { timeZone: tz });
const since = (iso: string) =>
  new Date(iso).toLocaleDateString('ko-KR', {
    timeZone: 'Asia/Seoul',
    month: 'long',
    day: 'numeric',
  });
const hm = (iso: string) =>
  new Date(iso).toLocaleTimeString('ko-KR', {
    timeZone: 'Asia/Seoul',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

type Props = {
  account: VirtualAccount;
  opening: string | undefined;
  onDone: (reset: AccountReset) => void;
};

/**
 * One market's account in the reset list: its round and when it started, and a reset that asks once more (B4).
 * The server decides; the row only explains ahead of time what it would refuse (market open, already reset today).
 */
export function ResetRow({ account, opening, onDone }: Props) {
  const market = account.market;
  const stock = market !== 'CRYPTO';
  const { time } = useMarketTime(market === 'CRYPTO' ? null : market);
  const [asking, setAsking] = useState(false);
  const { pending, error, run } = useSubmit();
  const round = account.generation ?? 1;
  const name = marketName[account.market];
  const start = formatMoney(opening ?? null, account.currency);
  const today = account.openedAt && localDay(new Date(account.openedAt), zone[account.market]);
  const closesAt = stock && time?.open ? time.closesAt : null;
  const blocked =
    round > 1 && today === localDay(new Date(), zone[account.market])
      ? '오늘 초기화했어요 · 내일 다시 할 수 있어요'
      : stock && time?.open
        ? `장이 끝난 뒤 초기화할 수 있어요${closesAt ? ` · ${hm(closesAt)}` : ''}`
        : null;
  // A refusal is an answer, not a fault: no error number, and the closing time when the market is open.
  const shown = error && {
    ...error,
    requestId:
      error.code.startsWith('RESET_') || error.code === 'ACCOUNT_CLOSED' ? '' : error.requestId,
    message:
      error.code === 'RESET_MARKET_OPEN' && closesAt
        ? `장이 끝난 뒤 초기화할 수 있어요 · ${hm(closesAt)}`
        : error.message,
  };

  const confirm = async () => {
    const result = await run(() => resetVirtualAccount(account.accountId));
    if (result.ok) {
      setAsking(false);
      onDone(result.data);
    }
  };

  return (
    <li className="reset-item">
      <div className="reset-head">
        <div>
          <strong>
            {name} · {round}회차
          </strong>
          <span>
            {account.openedAt ? `${since(account.openedAt)}부터 · ` : ''}
            {start}으로 시작
          </span>
          {blocked && <span>{blocked}</span>}
        </div>
        {!asking && (
          <Button variant="secondary" disabled={blocked !== null} onClick={() => setAsking(true)}>
            초기화
          </Button>
        )}
      </div>
      {asking && (
        <div className="reset-confirm" role="group" aria-label={`${name} 초기화 확인`}>
          <p>
            {name} 계좌를 {start}으로 다시 시작할까요?
          </p>
          <p className="settings-note">
            기다리는 주문은 모두 취소되고, {round}회차 기록은 지난 회차로 남아요
          </p>
          <FormAlert error={shown} />
          <div className="reset-actions">
            <Button variant="secondary" onClick={() => setAsking(false)} disabled={pending}>
              취소
            </Button>
            <Button
              variant="secondary"
              className="danger-button"
              onClick={confirm}
              disabled={pending}
            >
              {pending ? '처리 중' : '초기화하기'}
            </Button>
          </div>
        </div>
      )}
    </li>
  );
}
