import type { ButtonHTMLAttributes } from 'react';
import * as styles from './button.css';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof styles.variants;
};
export function Button({ variant = 'primary', className = '', type = 'button', ...props }: Props) {
  return (
    <button
      {...props}
      type={type}
      className={`${styles.button} ${styles.variants[variant]} ${className}`}
    />
  );
}
