import { StyleSheet, Text, View } from 'react-native';
import {
  formatMoney,
  formatRate,
  sinceStart,
  todayGain,
  tone,
  type DailyClose,
  type Gain,
  type VirtualBalance,
  type VirtualTerms,
} from '@pass/api-client';
import { color, space, typography } from '@pass/tokens';
import { Composition } from './composition';

const toneColor = { positive: color.profit, negative: color.loss, '': color.text };

type Props = {
  balance: VirtualBalance | null;
  terms: VirtualTerms | null;
  closes: DailyClose[];
  market: 'DOMESTIC' | 'OVERSEAS';
};

function GainRow({ label, gain, currency }: { label: string; gain: Gain; currency: string }) {
  const amount = gain ? String(gain.amount) : null;
  return (
    <View style={styles.gain}>
      <Text style={styles.gainLabel}>{label}</Text>
      <Text style={[styles.change, { color: toneColor[tone(amount)] }]}>
        {gain ? `${formatMoney(amount, currency, true)} (${formatRate(String(gain.rate))})` : '—'}
      </Text>
    </View>
  );
}

/**
 * Same order as the web home: total assets large, returns against the start and today, two quiet facts,
 * then how the money is split (cash and each holding, real amounts only).
 */
export function VirtualSummary({ balance, terms, closes, market }: Props) {
  const currency = market === 'DOMESTIC' ? 'KRW' : 'USD';
  const summary = balance?.summary;
  const facts = [
    { label: '주문 가능 금액', value: formatMoney(summary?.cash ?? null, currency) },
    { label: '보유 평가금', value: formatMoney(summary?.valuation ?? null, currency) },
  ];
  return (
    <View style={styles.box}>
      <View style={styles.head}>
        <Text style={styles.label}>총자산 · 연습용 가상 돈</Text>
        <Text style={styles.hero} adjustsFontSizeToFit numberOfLines={1}>
          {formatMoney(summary?.totalAssets ?? null, currency)}
        </Text>
      </View>
      <View style={styles.gains}>
        <GainRow
          label="시작 금액보다"
          gain={sinceStart(summary?.totalAssets, terms?.openingCash[market])}
          currency={currency}
        />
        <GainRow label="오늘" gain={todayGain(summary?.totalAssets, closes, market)} currency={currency} />
      </View>
      <View style={styles.rows}>
        {facts.map((row) => (
          <View key={row.label} style={styles.row}>
            <Text style={styles.label}>{row.label}</Text>
            <Text style={styles.value}>{row.value}</Text>
          </View>
        ))}
      </View>
      <Composition balance={balance} />
    </View>
  );
}

const number = { fontVariant: ['tabular-nums' as const] };
const styles = StyleSheet.create({
  box: { gap: space.large },
  head: { gap: space.xs },
  hero: {
    color: color.text,
    fontSize: typography.size.display,
    fontWeight: typography.weight.bold,
    letterSpacing: -0.5,
    ...number,
  },
  gains: { gap: 6 },
  gain: { flexDirection: 'row', alignItems: 'baseline', gap: space.small },
  gainLabel: { minWidth: 88, color: color.secondary, fontSize: typography.size.body },
  change: { fontSize: typography.size.base, fontWeight: typography.weight.strong, ...number },
  rows: {
    gap: 12,
    paddingTop: space.large,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: color.line,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: space.medium },
  label: { color: color.secondary, fontSize: typography.size.body },
  value: { color: color.text, fontSize: typography.size.base, fontWeight: typography.weight.strong, ...number },
});
