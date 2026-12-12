import { atom } from 'jotai';

/** Which virtual account the screen shows: domestic (KRW) first, like the paper account screen. */
export const virtualMarketAtom = atom<'DOMESTIC' | 'OVERSEAS'>('DOMESTIC');

/** Bumped after an order or a cancel, so the balance and the order list are read again. */
export const virtualRefreshAtom = atom(0);
