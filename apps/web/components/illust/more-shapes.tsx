import { Frame } from './shapes';

/** 첫 방문: a practice wallet with coins — virtual money to try things with. */
export function WalletArt() {
  return (
    <Frame>
      <rect className="il-mid" x="44" y="40" width="72" height="50" rx="10" />
      <rect className="il-paper il-line" x="44" y="48" width="72" height="42" rx="10" />
      <rect className="il-soft il-line" x="92" y="60" width="28" height="18" rx="6" />
      <circle className="il-accent" cx="104" cy="69" r="4" />
      <circle className="il-accent" cx="70" cy="30" r="10" />
      <circle className="il-mid" cx="88" cy="24" r="7" />
    </Frame>
  );
}

/** 초기화 완료: a fresh start — a circular arrow closing on a check. */
export function FreshStartArt() {
  return (
    <Frame>
      <circle className="il-paper il-line" cx="80" cy="58" r="28" />
      <path className="il-accent-line" d="M60 46a24 24 0 0 1 40-4" />
      <path className="il-accent" d="M100 34l2 12-12-2z" />
      <path className="il-check" d="M70 60l7 7 14-14" />
    </Frame>
  );
}
