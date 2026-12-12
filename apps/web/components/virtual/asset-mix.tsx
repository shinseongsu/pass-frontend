import { color, markColor, markPalette } from '@pass/tokens';
import { StackBar, type StackPart } from '@pass/ds-web';
import { formatMoney, type VirtualBalance } from '@pass/api-client';

const num = (value: string | null | undefined) => (value == null || value === '' ? NaN : Number(value));

/**
 * 내 돈은 무엇으로 되어 있어요? Order cash and each holding by value, as one bar and the same parts in words. Only known
 * amounts are counted; a holding without a price is left out and said so, never guessed.
 */
export function AssetMix({ balance, currency }: { balance: VirtualBalance | null; currency: string }) {
  if (!balance) return null;
  const cash = num(balance.summary.cash);
  const parts: StackPart[] = [];
  if (cash > 0) parts.push({ key: 'cash', label: '주문 가능 금액', value: cash, color: color.lineStrong });
  // Each holding keeps its face color unless another part already uses it; then the next unused tone, so parts read apart.
  const used = new Set<string>();
  for (const h of balance.holdings) {
    const value = num(h.valuation);
    if (!(value > 0)) continue;
    const own = markColor(h.symbol);
    const tone = used.has(own) ? (markPalette.find((c) => !used.has(c)) ?? own) : own;
    used.add(tone);
    parts.push({ key: h.symbol, label: h.name, value, color: tone });
  }
  const total = parts.reduce((sum, part) => sum + part.value, 0);
  if (total <= 0) return null;
  const unknown = balance.holdings.some((h) => !(num(h.valuation) >= 0));
  const share = (value: number) => `${((value / total) * 100).toFixed(1)}%`;
  const sorted = [...parts].sort((a, b) => b.value - a.value);
  return (
    <section className="panel" aria-label="자산 구성">
      <h2 className="section-title">자산 구성</h2>
      <StackBar parts={sorted} label={sorted.map((p) => `${p.label} ${share(p.value)}`).join(', ')} />
      <ul className="mix-legend">
        {sorted.map((part) => (
          <li key={part.key}>
            <span className="mix-dot" style={{ background: part.color }} aria-hidden="true" />
            <span className="mix-name">{part.label}</span>
            <span className="mix-share">{share(part.value)}</span>
            <span className="mix-value">{formatMoney(String(part.value), currency)}</span>
          </li>
        ))}
      </ul>
      {unknown && <p className="muted-note">시세가 없는 종목은 빼고 계산했어요</p>}
    </section>
  );
}
