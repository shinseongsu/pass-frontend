import { StyleSheet, Text, View } from 'react-native';
import { markColor, markInitial, markSizes, type MarkSize } from '@pass/tokens';

type Props = { name: string; symbol: string; size?: MarkSize };
const fontSize: Record<MarkSize, number> = { small: 14, medium: 17, large: 20 };

/** Same as @pass/ds-web SymbolMark: the first letter on a round tile colored by the symbol. No logos. */
export function SymbolMark({ name, symbol, size = 'medium' }: Props) {
  const side = markSizes[size];
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[styles.mark, { width: side, height: side, borderRadius: side / 2, backgroundColor: markColor(symbol) }]}
    >
      <Text style={[styles.initial, { fontSize: fontSize[size] }]}>{markInitial(name)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  mark: { alignItems: 'center', justifyContent: 'center' },
  initial: { color: '#ffffff', fontWeight: '700' },
});
