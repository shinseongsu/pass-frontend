import { getChoseong } from 'es-hangul';
import type { Holding } from '@pass/api-client';

export function matchesHolding(item: Holding, query: string) {
  const normalize = (value: string) => value.replace(/\s+/g, '').toLocaleLowerCase();
  const needle = normalize(query);
  const name = normalize(item.name);
  return (
    name.includes(needle) ||
    normalize(item.symbol).includes(needle) ||
    (/^[ㄱ-ㅎ]+$/.test(needle) && getChoseong(name).includes(needle))
  );
}
