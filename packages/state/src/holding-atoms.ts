import { atom } from 'jotai';

export type HoldingSort = 'default' | 'valuation' | 'profit' | 'profitRate';
export const holdingIdAtom = atom<string | null>(null);
export const holdingSheetAtom = atom(false);
export const holdingSortAtom = atom<HoldingSort>('default');
