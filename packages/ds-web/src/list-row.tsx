import type { ElementType, ReactNode } from 'react';
import * as styles from './list-row.css';

type Props = {
  /** A face (SymbolMark) or an icon on the left. */
  leading?: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  value?: ReactNode;
  valueSub?: ReactNode;
  /** Up (red) or down (indigo) colors the line under the value. */
  tone?: 'up' | 'down' | null;
  /** Something to press at the end instead of a value (a cancel button). */
  trailing?: ReactNode;
  /** Render as a link or button (`as={Link} href=…`); a plain row otherwise. */
  as?: ElementType;
  [rest: string]: unknown;
};

/** One line of a list: face, name and facts, then the amount. Same props as @pass/ds-native ListRow (minus `as`). */
export function ListRow({ leading, title, subtitle, value, valueSub, tone, trailing, as: Tag = 'div', ...rest }: Props) {
  const toneClass = tone === 'up' ? styles.up : tone === 'down' ? styles.down : '';
  return (
    <Tag {...rest} className={`${styles.row} ${(rest.className as string) ?? ''}`}>
      {leading}
      <span className={styles.main}>
        <span className={styles.title}>{title}</span>
        {subtitle != null && <span className={styles.sub}>{subtitle}</span>}
      </span>
      {(value != null || valueSub != null) && (
        <span className={styles.side}>
          {value != null && <span className={styles.value}>{value}</span>}
          {valueSub != null && <span className={`${styles.sub} ${toneClass}`}>{valueSub}</span>}
        </span>
      )}
      {trailing}
    </Tag>
  );
}
