import * as styles from './stack-bar.css';

export type StackPart = { key: string; label: string; value: number; color: string };

/**
 * One bar split by share (what my money is made of). Only real, positive amounts are drawn; the screen lists the same
 * parts in words, so the bar itself is a picture with a summary label. Same props as @pass/ds-native StackBar.
 */
export function StackBar({ parts, label }: { parts: StackPart[]; label: string }) {
  const shown = parts.filter((part) => part.value > 0);
  const total = shown.reduce((sum, part) => sum + part.value, 0);
  if (total <= 0) return null;
  return (
    <div className={styles.bar} role="img" aria-label={label}>
      {shown.map((part) => (
        <span key={part.key} className={styles.part} style={{ flexGrow: part.value / total, background: part.color }} />
      ))}
    </div>
  );
}
