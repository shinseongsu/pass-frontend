import { Pressable, StyleSheet, Text, View } from 'react-native';
import { color, radius, segmentedHeight, typography } from '@pass/tokens';

export type SegmentedItem<T extends string | number> = { id: T; label: string };
type Props<T extends string | number> = {
  label: string;
  items: readonly SegmentedItem<T>[];
  value: T;
  onChange: (id: T) => void;
  block?: boolean;
};

/** Same props as @pass/ds-web Segmented: one track, the chosen segment raised. */
export function Segmented<T extends string | number>({ label, items, value, onChange, block }: Props<T>) {
  return (
    <View accessibilityRole="tablist" accessibilityLabel={label} style={[styles.track, block && styles.block]}>
      {items.map((item) => {
        const on = item.id === value;
        return (
          <Pressable
            key={item.id}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            onPress={() => onChange(item.id)}
            style={[styles.segment, on && styles.on]}
          >
            <Text style={[styles.text, on && styles.onText]}>{item.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  track: { flexDirection: 'row', gap: 4, padding: 4, borderRadius: radius.control, backgroundColor: color.fill },
  block: { alignSelf: 'stretch' },
  segment: {
    flex: 1,
    minHeight: segmentedHeight - 8,
    paddingHorizontal: 16,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  on: { backgroundColor: color.surface, shadowColor: color.text, shadowOpacity: 0.08, shadowRadius: 3, shadowOffset: { width: 0, height: 1 } },
  text: { fontSize: typography.size.body, fontWeight: typography.weight.medium, color: color.muted },
  onText: { color: color.text, fontWeight: typography.weight.strong },
});
