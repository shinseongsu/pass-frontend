import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, type PressableProps } from 'react-native';
import {
  buttonFontSize,
  buttonHeight,
  buttonRadius,
  color,
  typography,
  type ButtonSize,
  type ButtonVariant,
} from '@pass/tokens';

// Same variant names, sizes and defaults as @pass/ds-web Button; events use onPress.
type Props = Omit<PressableProps, 'style' | 'children'> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  block?: boolean;
  children: ReactNode;
};

const tones: Record<ButtonVariant, { bg: string; pressed: string; label: string }> = {
  primary: { bg: color.primary, pressed: color.primaryPressed, label: color.surface },
  buy: { bg: color.profit, pressed: color.profitPressed, label: color.surface },
  sell: { bg: color.loss, pressed: color.lossPressed, label: color.surface },
  secondary: { bg: color.fill, pressed: color.line, label: color.text },
  subtle: { bg: color.primarySoft, pressed: '#dbe7fd', label: color.primaryText },
};

export function Button({ variant = 'primary', size = 'medium', block, disabled, children, ...props }: Props) {
  const tone = tones[variant];
  const label = disabled ? color.disabledText : tone.label;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      {...props}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        { minHeight: buttonHeight[size], borderRadius: buttonRadius[size] },
        { backgroundColor: disabled ? color.disabled : pressed ? tone.pressed : tone.bg },
        block && styles.block,
        pressed && !disabled && styles.pressed,
      ]}
    >
      {typeof children === 'string' ? (
        <Text style={[styles.label, { color: label, fontSize: buttonFontSize[size] }]}>{children}</Text>
      ) : (
        children
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  block: { alignSelf: 'stretch' },
  label: { fontWeight: typography.weight.strong },
  pressed: { transform: [{ scale: 0.98 }] },
});
