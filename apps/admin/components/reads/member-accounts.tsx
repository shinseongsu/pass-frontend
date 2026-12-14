'use client';
import { formatMoney, formatRate, qty, type MemberAccount } from '@pass/api-client';
import { marketName } from '@/lib/read-labels';
import { short, when } from '../loaded';
import * as panel from '@/styles/panel.css';
import * as styles from '@/styles/reads.css';

/**
 * 회원별 가상계좌 (02 6.3.1): the current account per market with cash, valuation and holdings as account-server's copy
 * has them (no live prices), then the rounds a reset replaced (초기화 이력).
 */
export function MemberAccounts({ accounts }: { accounts: MemberAccount[] }) {
  const current = accounts.filter((account) => !account.closeReason);
  const history = accounts.filter((account) => account.closeReason);
  if (accounts.length === 0) return <p className={panel.empty}>아직 만든 가상계좌가 없어요</p>;
  return (
    <>
      {current.map((account) => (
        <Account key={account.accountId} account={account} />
      ))}
      <h3 className={panel.cardTitle}>초기화 이력</h3>
      {history.length === 0 ? (
        <p className={panel.empty}>초기화한 적이 없어요</p>
      ) : (
        <table className={panel.table}>
          <tbody>
            {history.map((account) => (
              <tr key={account.accountId}>
                <td className={panel.td}>{marketName[account.market] ?? account.market}</td>
                <td className={panel.td}>{account.generation}회차</td>
                <td className={panel.td}>{when(account.openedAt)} 열림</td>
                <td className={`${panel.td} ${panel.mono}`}>…{short(account.accountId)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}

function Account({ account }: { account: MemberAccount }) {
  const money = (value: string | null | undefined) => formatMoney(value, account.currency);
  const balance = account.balance;
  return (
    <div className={styles.account}>
      <div className={panel.cardHead}>
        <h3 className={panel.cardTitle}>
          {marketName[account.market] ?? account.market} · {account.generation}회차
        </h3>
        <span className={`${panel.meta} ${panel.mono}`}>
          …{short(account.accountId)} · {account.status === 'STALE' ? '사본 다시 맞추는 중' : `${when(balance?.asOf)} 기준`}
        </span>
      </div>
      <dl className={panel.facts}>
        <dt className={panel.term}>총자산</dt>
        <dd className={panel.detail}>{money(balance?.totalAssets)}</dd>
        <dt className={panel.term}>주문 가능 현금</dt>
        <dd className={panel.detail}>{money(balance?.cash)}</dd>
        <dt className={panel.term}>평가 · 손익</dt>
        <dd className={panel.detail}>
          {money(balance?.valuation)} · {formatMoney(balance?.profit, account.currency, true)}
        </dd>
      </dl>
      {account.holdings.length > 0 && (
        <table className={panel.table}>
          <thead>
            <tr>
              <th className={panel.th}>종목</th>
              <th className={panel.thNum}>수량</th>
              <th className={panel.thNum}>평균가</th>
              <th className={panel.thNum}>평가</th>
              <th className={panel.thNum}>수익률</th>
            </tr>
          </thead>
          <tbody>
            {account.holdings.map((holding) => (
              <tr key={holding.symbol}>
                <td className={panel.td}>
                  {holding.name}
                  {holding.name !== holding.symbol && <div className={panel.meta}>{holding.symbol}</div>}
                </td>
                <td className={panel.num}>{qty(holding.quantity)}</td>
                <td className={panel.num}>{money(holding.averagePrice)}</td>
                <td className={panel.num}>{money(holding.valuation)}</td>
                <td className={panel.num}>{formatRate(holding.profitRate)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
