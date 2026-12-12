import { StyleSheet, Text, View } from 'react-native';
import { formatMoney, formatRate, qty, tone, type VirtualBalance } from '@pass/api-client';
import { ListRow, SymbolMark } from '@pass/ds-native';
import { color, space, typography } from '@pass/tokens';

const rowTone = { positive: 'up', negative: 'down', '': null } as const;

/** Holdings as rows: face tile, name and quantity on the left, value and return on the right. A missing price says so. */
export function HoldingList({ balance }: { balance: VirtualBalance | null }) {
  const holdings = balance?.holdings ?? [];
  return (
    <View>
      <Text style={styles.title}>보유 종목</Text>
      {holdings.length === 0 && (
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>아직 가진 종목이 없어요</Text>
          <Text style={styles.emptyText}>종목을 사면 여기에 모여요</Text>
        </View>
      )}
      {holdings.map((h) => (
        <ListRow
          key={h.id}
          leading={<SymbolMark name={h.name} symbol={h.symbol} />}
          title={h.name}
          subtitle={`${qty(h.quantity)}주 · 평균 ${formatMoney(h.averagePrice, h.currency)}`}
          value={h.valuation == null ? '시세 없음' : formatMoney(h.valuation, h.currency)}
          valueSub={`${formatMoney(h.profit, h.currency, true)} (${formatRate(h.profitRate)})`}
          tone={rowTone[tone(h.profit)]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    marginBottom: space.xs,
    color: color.text,
    fontSize: typography.size.subtitle,
    fontWeight: typography.weight.bold,
  },
  empty: { alignItems: 'center', gap: space.xs, paddingTop: space.large, paddingBottom: space.medium },
  emptyTitle: { color: color.text, fontSize: typography.size.base, fontWeight: typography.weight.strong },
  emptyText: { color: color.muted, fontSize: typography.size.body },
});
