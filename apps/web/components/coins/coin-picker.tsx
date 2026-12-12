'use client';
import { useState } from 'react';
import { coinUnit, isPair, type CryptoPair } from '@pass/api-client';
import { ListRow, SymbolMark } from '@pass/ds-web';
import type { Shown } from '@/hooks/use-coin-market';

type Props = { symbol: string; pairs: Shown<CryptoPair[]>; onPick: (symbol: string) => void };

const MAX_SHOWN = 8;

/**
 * Which coin? With Upbit's list (users allowed to see Upbit data) a search by name or code; without it (C-13) the pair code
 * is typed in, `BTC` or `KRW-BTC`. KRW market only (C-11).
 */
export function CoinPicker({ symbol, pairs, onPick }: Props) {
  const [text, setText] = useState('');
  const query = text.trim().toUpperCase();
  const code = query === '' ? null : query.startsWith('KRW-') ? query : `KRW-${query}`;
  const list = pairs.value ?? [];
  const found = query === '' ? [] : list
    .filter((pair) => pair.symbol.includes(query) || pair.nameKo.includes(text.trim()) || (pair.nameEn ?? '').toUpperCase().includes(query))
    .slice(0, MAX_SHOWN);
  const pick = (next: string) => {
    onPick(next);
    setText('');
  };
  return (
    <div className="coin-picker">
      <label className="coin-search">
        <span className="sr-only">코인 찾기</span>
        <input
          value={text}
          placeholder={pairs.value ? `${coinUnit(symbol)} · 이름이나 코드로 찾기` : `${coinUnit(symbol)} · 코드로 찾기 (예: ETH)`}
          autoComplete="off"
          onChange={(event) => setText(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && code && isPair(code)) pick(found[0]?.symbol ?? code);
          }}
        />
      </label>
      {pairs.hidden && <p className="muted-note">코인 이름 목록은 업비트 약관 때문에 보여 드리지 않아요 · 코드로 찾아 주세요</p>}
      {found.length > 0 && (
        <ul className="row-list coin-results" aria-label="찾은 코인">
          {found.map((pair) => (
            <li key={pair.symbol}>
              <ListRow
                as="button"
                type="button"
                onClick={() => pick(pair.symbol)}
                leading={<SymbolMark name={coinUnit(pair.symbol)} symbol={pair.symbol} size="small" />}
                title={pair.nameKo}
                subtitle={pair.symbol}
                trailing={(pair.warning || pair.cautions.length > 0) && <span className="coin-flag">{pair.warning ? '유의' : '주의'}</span>}
              />
            </li>
          ))}
        </ul>
      )}
      {!pairs.value && code && isPair(code) && code !== symbol && (
        <button type="button" className="text-link" onClick={() => pick(code)}>
          {code} 보기 ›
        </button>
      )}
    </div>
  );
}
