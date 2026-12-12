import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { color, listRowHeight, typography } from '@pass/tokens';

type Props = {
  leading?: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  value?: ReactNode;
  valueSub?: ReactNode;
  tone?: 'up' | 'down' | null;
  trailing?: ReactNode;
  onPress?: () => void;
  accessibilityLabel?: string;
};

/** Same props as @pass/ds-web ListRow; a press handler makes the row a button instead of `as`. */
export function ListRow({ leading, title, subtitle, value, valueSub, tone, trailing, onPress, accessibilityLabel }: Props) {
  const toneColor = tone === 'up' ? color.profit : tone === 'down' ? color.loss : color.muted;
  return (
    <Pressable
      disabled={!onPress}
      onPress={onPress}
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      {leading}
      <View style={styles.main}>
        <Text style={styles.title} numberOfLines={1}>{title}</Text>
        {subtitle != null && (
          <Text style={styles.sub} numberOfLines={1}>
            {subtitle}
          </Text>
        )}
      </View>
      {(value != null || valueSub != null) && (
        <View style={styles.side}>
          {value != null && <Text style={styles.value}>{value}</Text>}
          {valueSub != null && <Text style={[styles.sub, styles.num, { color: toneColor }]}>{valueSub}</Text>}
        </View>
      )}
      {trailing}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: listRowHeight, paddingVertical: 12 },
  pressed: { opacity: 0.7 },
  main: { flex: 1, gap: 2 },
  side: { alignItems: 'flex-end', gap: 2 },
  title: { fontSize: typography.size.base, fontWeight: typography.weight.strong, color: color.text },
  sub: { fontSize: typography.size.small, color: color.muted },
  num: { fontVariant: ['tabular-nums'] },
  value: {
    fontSize: typography.size.base,
    fontWeight: typography.weight.strong,
    color: color.text,
    fontVariant: ['tabular-nums'],
  },
});
