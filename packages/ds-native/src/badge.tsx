import type { ReactNode } from 'react';
import { StyleSheet, Text, View, type ViewProps } from 'react-native';
import { color, typography, type BadgeVariant } from '@pass/tokens';

// Same variant names and defaults as @pass/ds-web Badge.
type Props = Omit<ViewProps, 'children'> & { variant?: BadgeVariant; children: ReactNode };

export function Badge({ variant = 'neutral', style, children, ...props }: Props) {
  return (
    <View {...props} style={[styles.badge, { backgroundColor: palette[variant].background }, style]}>
      <Text style={[styles.label, { color: palette[variant].color }]}>{children}</Text>
    </View>
  );
}

const palette: Record<BadgeVariant, { color: string; background: string }> = {
  neutral: { color: color.secondary, background: color.fill },
  primary: { color: color.primaryText, background: color.primarySoft },
  warning: { color: color.warning, background: color.warningSoft },
  buy: { color: color.profitPressed, background: color.profitSoft },
  sell: { color: color.loss, background: color.lossSoft },
};

const styles = StyleSheet.create({
  badge: { alignSelf: 'flex-start', minHeight: 24, justifyContent: 'center', paddingHorizontal: 8, borderRadius: 6 },
  label: { fontSize: typography.size.caption, fontWeight: typography.weight.strong },
});
