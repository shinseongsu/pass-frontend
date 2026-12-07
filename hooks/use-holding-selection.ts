'use client';
import { useAtom } from 'jotai';
import { holdingIdAtom, holdingSheetAtom } from '@/state/holding-atoms';
import { useDashboard } from './use-dashboard';

export function useHoldingSelection() {
  const { holdings, visible } = useDashboard();
  const [id, setId] = useAtom(holdingIdAtom);
  const [sheet, setSheet] = useAtom(holdingSheetAtom);
  const holding = holdings.find((item) => item.id === id) ?? visible[0] ?? null;
  const selectHolding = (nextId: string) => {
    setId(nextId);
    setSheet(window.matchMedia('(max-width:1279px)').matches);
  };
  return { holding, selectHolding, sheet, closeSheet: () => setSheet(false) };
}
