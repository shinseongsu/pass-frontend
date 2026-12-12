'use client';
import { useLayoutEffect, useRef, type InputHTMLAttributes } from 'react';

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'> & {
  /** The plain number text (`71000`, `0.0015`), never with commas. */
  value: string;
  onValue: (plain: string) => void;
  /** Allow a decimal point (coin prices and quantities). */
  decimal?: boolean;
};

/** Keep digits and, when allowed, one decimal point. */
export function plainNumber(text: string, decimal = false) {
  const kept = text.replace(decimal ? /[^\d.]/g : /\D/g, '');
  if (!decimal) return kept;
  const dot = kept.indexOf('.');
  return dot < 0 ? kept : kept.slice(0, dot + 1) + kept.slice(dot + 1).replaceAll('.', '');
}

/** `71000` → `71,000`; the part after the point is left as typed (`0.00150`). */
export function groupNumber(plain: string) {
  const [whole, ...rest] = plain.split('.');
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return rest.length ? `${grouped}.${rest.join('')}` : grouped;
}

/** Where the caret goes in [shown] so that [count] digits or points sit before it. */
const caretAfter = (shown: string, count: number) => {
  let seen = 0;
  for (let i = 0; i < shown.length; i += 1) {
    if (seen === count) return i;
    if (/[\d.]/.test(shown[i])) seen += 1;
  }
  return shown.length;
};

/**
 * A number field that shows thousands separators while typing (`71,000`) and only takes numbers. The caret stays after
 * the same digit it was after, so typing or deleting in the middle does not jump to the end.
 */
export function NumberInput({ value, onValue, decimal = false, ...props }: Props) {
  const ref = useRef<HTMLInputElement>(null);
  const caret = useRef<number | null>(null);
  const shown = groupNumber(value);
  useLayoutEffect(() => {
    const input = ref.current;
    if (input && caret.current != null && document.activeElement === input) {
      const at = caretAfter(shown, caret.current);
      input.setSelectionRange(at, at);
    }
    caret.current = null;
  }, [shown]);
  return (
    <input
      {...props}
      ref={ref}
      value={shown}
      inputMode={decimal ? 'decimal' : 'numeric'}
      autoComplete="off"
      onChange={(event) => {
        const typed = event.target.value;
        const before = typed.slice(0, event.target.selectionStart ?? typed.length);
        caret.current = plainNumber(before, decimal).length;
        onValue(plainNumber(typed, decimal));
      }}
    />
  );
}
