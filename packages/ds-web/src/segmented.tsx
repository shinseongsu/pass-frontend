import * as styles from './segmented.css';

export type SegmentedItem<T extends string | number> = { id: T; label: string };
type Props<T extends string | number> = {
  /** What is being chosen, read out by screen readers (시장, 기간, 주문 방식). */
  label: string;
  items: readonly SegmentedItem<T>[];
  value: T;
  onChange: (id: T) => void;
  /** Stretch over the whole width (order sheet). */
  block?: boolean;
  className?: string;
};

/** One track with two to four choices. Same props as @pass/ds-native Segmented. */
export function Segmented<T extends string | number>({ label, items, value, onChange, block, className = '' }: Props<T>) {
  return (
    <div className={`${styles.track} ${block ? styles.full : ''} ${className}`} role="tablist" aria-label={label}>
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          role="tab"
          aria-selected={value === item.id}
          className={styles.segment}
          onClick={() => onChange(item.id)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
