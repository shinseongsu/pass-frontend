import type { Holding } from '@/lib/account';

export function HoldingSymbol({ item }: { item: Holding }) {
  return (
    <span className="holding-symbol" aria-hidden="true">
      {item.name.slice(0, 1)}
    </span>
  );
}
