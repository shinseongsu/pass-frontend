import { StyleSheet, Text, View } from 'react-native';
import type { VirtualBalance } from '@pass/api-client';
import { StackBar, type StackPart } from '@pass/ds-native';
import { color, markColor, space, typography } from '@pass/tokens';

const known = (value: string | null | undefined) => {
  const n = value == null || value === '' ? NaN : Number(value);
  return Number.isFinite(n) && n > 0 ? n : null;
};

/** Order cash and each holding by valuation. Only real amounts count; unknown ones are left out and counted. */
export function compositionParts(balance: VirtualBalance | null) {
  const parts: StackPart[] = [];
  const cash = known(balance?.summary.cash);
  if (cash != null) parts.push({ key: 'cash', label: '주문 가능 금액', value: cash, color: color.lineStrong });
  let skipped = 0;
  for (const h of balance?.holdings ?? []) {
    const value = known(h.valuation);
    if (value == null) skipped += 1;
    else parts.push({ key: h.id, label: h.name, value, color: markColor(h.symbol) });
  }
  return { parts: parts.sort((a, b) => b.value - a.value), skipped };
}

const percent = (value: number, total: number) => {
  const p = (value / total) * 100;
  return p < 1 ? '1% 미만' : `${Math.round(p)}%`;
};

/** One bar split by share, then a short legend (name + %). Draws nothing when no amount is known. */
export function Composition({ balance }: { balance: VirtualBalance | null }) {
  const { parts, skipped } = compositionParts(balance);
  const total = parts.reduce((sum, part) => sum + part.value, 0);
  if (total <= 0) return null;
  const summary = parts.map((p) => `${p.label} ${percent(p.value, total)}`).join(', ');
  return (
    <View style={styles.box}>
      <Text style={styles.title}>자산 구성</Text>
      <StackBar parts={parts} label={`자산 구성: ${summary}`} />
      <View style={styles.legend}>
        {parts.map((part) => (
          <View key={part.key} style={styles.item}>
            <View style={[styles.dot, { backgroundColor: part.color }]} />
            <Text style={styles.name} numberOfLines={1}>
              {part.label}
            </Text>
            <Text style={styles.share}>{percent(part.value, total)}</Text>
          </View>
        ))}
      </View>
      {skipped > 0 && <Text style={styles.note}>시세 없는 종목 {skipped}개는 빼고 계산했어요</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { gap: 12 },
  title: { color: color.secondary, fontSize: typography.size.body, fontWeight: typography.weight.medium },
  legend: { flexDirection: 'row', flexWrap: 'wrap', columnGap: space.medium, rowGap: space.small },
  item: { flexDirection: 'row', alignItems: 'center', gap: 6, maxWidth: '100%' },
  dot: { width: 8, height: 8, borderRadius: 4 },
  name: { flexShrink: 1, color: color.secondary, fontSize: typography.size.small },
  share: {
    color: color.text,
    fontSize: typography.size.small,
    fontWeight: typography.weight.strong,
    fontVariant: ['tabular-nums'],
  },
  note: { color: color.muted, fontSize: typography.size.caption },
});
