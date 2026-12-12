import { markColor, markInitial, type MarkSize } from '@pass/tokens';
import * as styles from './symbol-mark.css';

type Props = { name: string; symbol: string; size?: MarkSize };

/**
 * The face of an instrument or coin: its first letter on a round tile whose color comes from the symbol, so the same
 * stock always looks the same. No company or exchange logos (trademarks). Decorative: the name is written beside it.
 */
export function SymbolMark({ name, symbol, size = 'medium' }: Props) {
  return (
    <span aria-hidden="true" className={`${styles.mark} ${styles.sizes[size]}`} style={{ background: markColor(symbol) }}>
      {markInitial(name)}
    </span>
  );
}
