import { coinUnit, formatCoin, formatWon } from '@pass/api-client';
import { NumberInput } from '@/components/order/number-input';
import { byAmount, type CoinDraft } from '@/hooks/use-coin-order';

type Props = {
  draft: CoinDraft;
  set: (patch: Partial<CoinDraft>) => void;
  cash: string | null;
  held: string | null;
  symbol: string;
};

/** Spend all orderable won including the 0.05% fee, cut below one won (the server holds amount + fee, 기획 1-6). */
const allWon = (cash: string | null) => (cash == null ? '' : String(Math.floor(Number(cash) / 1.0005)));

/** Side, order type and the one or two numbers that order needs. */
export function CoinInputs({ draft, set, cash, held, symbol }: Props) {
  const unit = coinUnit(symbol);
  return (
    <>
      <div className="order-sides" role="tablist" aria-label="매수 매도">
        {(['BUY', 'SELL'] as const).map((side) => (
          <button key={side} type="button" role="tab" className={`order-side ${side.toLowerCase()}`} aria-selected={draft.side === side}
            onClick={() => set({ side })}>
            {side === 'BUY' ? '매수' : '매도'}
          </button>
        ))}
      </div>
      <div className="segmented" role="tablist" aria-label="주문 방식">
        {(['LIMIT', 'MARKET'] as const).map((type) => (
          <button key={type} type="button" role="tab" className="segment" aria-selected={draft.orderType === type}
            onClick={() => set({ orderType: type })}>
            {type === 'LIMIT' ? '지정가' : '시장가'}
          </button>
        ))}
      </div>
      {draft.orderType === 'LIMIT' && (
        <label className="coin-field">
          <span>가격 (원)</span>
          <NumberInput value={draft.price} decimal onValue={(price) => set({ price })} />
        </label>
      )}
      {byAmount(draft) ? (
        <label className="coin-field">
          <span>주문 금액 (원)</span>
          <NumberInput value={draft.amount} placeholder="5,000원부터" onValue={(amount) => set({ amount })} />
        </label>
      ) : (
        <label className="coin-field">
          <span>수량 ({unit})</span>
          <NumberInput value={draft.quantity} decimal placeholder="소수 8자리까지" onValue={(quantity) => set({ quantity })} />
        </label>
      )}
      <p className="coin-available muted-note">
        {draft.side === 'BUY' ? `주문 가능 ${formatWon(cash)}` : `팔 수 있는 수량 ${formatCoin(held ?? '0', symbol)}`}
        {byAmount(draft) && cash != null && (
          <button type="button" className="chip" onClick={() => set({ amount: allWon(cash) })}>
            최대
          </button>
        )}
        {draft.side === 'SELL' && held != null && Number(held) > 0 && (
          <button type="button" className="chip" onClick={() => set({ quantity: held })}>
            전부
          </button>
        )}
      </p>
    </>
  );
}
