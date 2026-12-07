import type { HTMLAttributes } from 'react';
import * as styles from './badge.css';

type Props = HTMLAttributes<HTMLSpanElement> & { variant?: keyof typeof styles.variants };
export function Badge({ variant = 'neutral', className = '', ...props }: Props) {
  return <span {...props} className={`${styles.badge} ${styles.variants[variant]} ${className}`} />;
}
