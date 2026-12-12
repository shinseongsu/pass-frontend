import { formatMoney, tone, type DailyClose } from '@pass/api-client';

/** Each close with the change from the close before (null when there is none: "—", never a guess), oldest first. */
export const withChange = (closes: DailyClose[]) =>
  closes.map((close, i) => {
    const before = closes[i - 1]?.totalAssets;
    const change = close.totalAssets != null && before != null ? String(Number(close.totalAssets) - Number(before)) : null;
    return { close, change };
  });

/**
 * 장 마감 기록, newest first: total assets, the change from the close before, and the day's realized profit (worked out
 * from the day before, so it says 계산값; a missing one is "—", never a guess).
 */
export function ReturnsTable({ closes }: { closes: DailyClose[] }) {
  return (
    <ul className="close-list">
      {withChange(closes).reverse().map(({ close, change }) => (
        <li key={close.tradeDate}>
          <div className="close-main">
            <span className="close-date">{close.tradeDate}</span>
            <span className="close-pnl">
              그날 실현손익{' '}
              <span className={tone(close.realizedPnl)}>{formatMoney(close.realizedPnl, close.currency, true)}</span>
              {close.realizedPnlEstimated && ' · 계산값'}
            </span>
          </div>
          <div className="close-side">
            <strong>{formatMoney(close.totalAssets, close.currency)}</strong>
            <span className={tone(change)}>{formatMoney(change, close.currency, true)}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}
