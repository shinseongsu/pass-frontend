import type { ButtonHTMLAttributes } from 'react';
import type { ButtonSize, ButtonVariant } from '@pass/tokens';
import * as styles from './button.css';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Full width (the fixed bottom action, form submit). */
  block?: boolean;
};

/** Same names and defaults as @pass/ds-native Button. */
export function Button({ variant = 'primary', size = 'medium', block, className = '', type = 'button', ...props }: Props) {
  const classes = [styles.button, styles.sizes[size], styles.variants[variant], block ? styles.block : '', className];
  return <button {...props} type={type} className={classes.filter(Boolean).join(' ')} />;
}

/** The class list of a Button, for a link that should look like one (Next.js `Link`). */
export const buttonClass = (variant: ButtonVariant = 'primary', size: ButtonSize = 'medium', block = false) =>
  [styles.button, styles.sizes[size], styles.variants[variant], block ? styles.block : ''].filter(Boolean).join(' ');
