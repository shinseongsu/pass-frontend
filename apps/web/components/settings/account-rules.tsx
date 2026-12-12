'use client';
import { useEffect, useState } from 'react';
import {
  fetchVirtualAccounts,
  formatMoney,
  type VirtualOverview,
  type VirtualTerms,
} from '@pass/api-client';
import { AccountReset } from './account-reset';
import { marketName } from './reset-row';

const pct = (rate: string | undefined) =>
  rate === undefined ? '—' : `${(Number(rate) * 100).toFixed(6).replace(/\.?0+$/, '')}%`;

const markets = [
  { id: 'DOMESTIC', label: '국내', currency: 'KRW', note: null },
  { id: 'OVERSEAS', label: '미국', currency: 'USD', note: '양도소득세·배당세는 반영하지 않아요' },
] as const;

/** B5: domestic ETF·ETN sales pay their own (zero) sell tax; shown only when the server sends a different rate. */
const fundTax = (terms: VirtualTerms, market: 'DOMESTIC' | 'OVERSEAS') => {
  const etf = terms.feesByType?.[market]?.ETF?.sellTaxRate;
  return etf !== undefined && etf !== terms.fees[market]?.sellTaxRate ? etf : undefined;
};

/**
 * The rules of the virtual accounts, moved here from the home screen: opening cash (B3, settled), fees and taxes
 * (B5, estimates), and that fills count at once. Below them the reset of each market's account (B4).
 */
export function AccountRules() {
  const [overview, setOverview] = useState<VirtualOverview | null>(null);
  const [version, setVersion] = useState(0);
  const [notice, setNotice] = useState<string | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    void fetchVirtualAccounts({ signal: controller.signal }).then((answer) => {
      if (!controller.signal.aborted && answer.ok) setOverview(answer.data);
    });
    return () => controller.abort();
  }, [version]);
  if (!overview) return null;
  const terms = overview.terms;
  return (
    <>
      <section className="settings-card" aria-label="계좌 규칙">
        <h2 className="section-title">계좌 규칙</h2>
        {markets.map((m) => {
          const fee = terms.fees[m.id];
          const fund = fundTax(terms, m.id);
          return (
            <div key={m.id} className="rules-block">
              <h3 className="rules-title">{m.label}</h3>
              <dl className="order-facts">
                <div>
                  <dt>시작 금액</dt>
                  <dd>{formatMoney(terms.openingCash[m.id] ?? null, m.currency)}</dd>
                </div>
                <div>
                  <dt>수수료</dt>
                  <dd>{pct(fee?.commissionRate)}</dd>
                </div>
                <div>
                  <dt>매도 세금</dt>
                  <dd>{pct(fee?.sellTaxRate)}</dd>
                </div>
                {fund !== undefined && (
                  <div>
                    <dt>ETF·ETN 매도 세금</dt>
                    <dd>{pct(fund)}</dd>
                  </div>
                )}
              </dl>
              {m.note && <p className="muted-note">{m.note}</p>}
            </div>
          );
        })}
        <p className="muted-note">
          {terms.settlement === 'IMMEDIATE' ? '체결되면 바로 잔고에 반영해요.' : ''} 실제 시세로
          체결하지만 호가를 보지 않아 실제 증권사와 체결 가격·시점이 다를 수 있어요. 수수료·세금은
          추정이에요.
        </p>
      </section>
      <AccountReset
        accounts={overview.accounts}
        terms={terms}
        notice={notice}
        onDone={(reset) => {
          setNotice(`${marketName[reset.market]} 계좌를 ${reset.generation}회차로 새로 시작했어요`);
          setVersion((value) => value + 1);
        }}
      />
    </>
  );
}
