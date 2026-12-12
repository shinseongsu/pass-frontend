import type { HTMLAttributes } from 'react';
import type { BadgeVariant } from '@pass/tokens';
import * as styles from './badge.css';

type Props = HTMLAttributes<HTMLSpanElement> & { variant?: BadgeVariant };
export function Badge({ variant = 'neutral', className = '', ...props }: Props) {
  return <span {...props} className={`${styles.badge} ${styles.variants[variant]} ${className}`} />;
}
