import type { ReactNode } from 'react';

/**
 * pass illustration style (2026-12-12, our own; no copied 3D icons or brand art): a soft blue disc as the ground, flat
 * shapes in white and the light blue, one bright-blue accent, and thin grey line details. 160×120, decorative only —
 * the words next to it carry the meaning, so it is hidden from screen readers.
 */
export function Frame({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <svg className={`illust ${className}`} viewBox="0 0 160 120" aria-hidden="true" focusable="false">
      <ellipse className="il-ground" cx="80" cy="106" rx="56" ry="8" />
      <circle className="il-soft" cx="80" cy="56" r="44" />
      {children}
    </svg>
  );
}

/** 보유 없음: a small sprout in a pot — the money has not been planted yet. */
export function SproutArt() {
  return (
    <Frame>
      <path className="il-paper il-line" d="M60 72h40l-5 28H65z" />
      <path className="il-line" d="M80 72V46" />
      <path className="il-accent" d="M80 52c-14 0-20-8-20-18 12 0 20 6 20 18z" />
      <path className="il-mid" d="M80 46c0-12 8-20 22-20 0 12-8 20-22 20z" />
      <circle className="il-accent" cx="112" cy="34" r="5" />
      <path className="il-line" d="M44 40h8M48 36v8" />
    </Frame>
  );
}

/** 주문 없음: an empty receipt with a few quiet lines. */
export function ReceiptArt() {
  return (
    <Frame>
      <path className="il-paper il-line" d="M56 22h48v74l-8-5-8 5-8-5-8 5-8-5-8 5z" />
      <path className="il-line" d="M66 38h28M66 50h20M66 62h24" />
      <circle className="il-accent" cx="104" cy="78" r="13" />
      <path className="il-white" d="M98 78l4 4 8-8" />
    </Frame>
  );
}

/** 검색 결과 없음: a magnifier over an empty list. */
export function SearchArt() {
  return (
    <Frame>
      <rect className="il-paper il-line" x="46" y="30" width="56" height="60" rx="8" />
      <path className="il-line" d="M56 46h36M56 58h26M56 70h30" />
      <circle className="il-mid il-ring" cx="98" cy="70" r="16" />
      <path className="il-accent-line" d="M110 82l12 12" />
    </Frame>
  );
}
