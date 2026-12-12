import type { ReactNode } from 'react';
import { FreshStartArt, WalletArt } from './more-shapes';
import { ReceiptArt, SearchArt, SproutArt } from './shapes';

const arts = {
  holdings: SproutArt,
  orders: ReceiptArt,
  search: SearchArt,
  welcome: WalletArt,
  reset: FreshStartArt,
};

type Props = { art: keyof typeof arts; title: string; children?: ReactNode; compact?: boolean };

/** A calm empty state: our illustration, one sentence, and at most one thing to do next. */
export function EmptyState({ art, title, children, compact }: Props) {
  const Art = arts[art];
  return (
    <div className={`empty-state ${compact ? 'compact' : ''}`}>
      <Art />
      <p className="empty-title">{title}</p>
      {children}
    </div>
  );
}
