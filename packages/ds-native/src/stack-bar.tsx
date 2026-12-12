import { StyleSheet, View } from 'react-native';

export type StackPart = { key: string; label: string; value: number; color: string };

/** Same props as @pass/ds-web StackBar: one bar split by share, only real positive amounts. */
export function StackBar({ parts, label }: { parts: StackPart[]; label: string }) {
  const shown = parts.filter((part) => part.value > 0);
  const total = shown.reduce((sum, part) => sum + part.value, 0);
  if (total <= 0) return null;
  return (
    <View accessibilityRole="image" accessibilityLabel={label} style={styles.bar}>
      {shown.map((part) => (
        <View key={part.key} style={[styles.part, { flexGrow: part.value / total, backgroundColor: part.color }]} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', gap: 2, height: 12, borderRadius: 6, overflow: 'hidden' },
  part: { height: '100%', minWidth: 3 },
});
