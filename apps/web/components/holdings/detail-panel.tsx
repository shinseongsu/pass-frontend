'use client';
import { X } from 'lucide-react';
import { useHoldingSelection } from '@/hooks/use-holding-selection';
import { HoldingDetailContent } from './detail-content';
import { useModalDialog } from '@/hooks/use-modal-dialog';

/** Wide screens: the selected stock sits beside the list. */
export function HoldingDetailPanel() {
  const { holding } = useHoldingSelection();
  if (!holding) return null;
  return (
    <section className="holding-detail-panel" aria-label="선택 종목 상세">
      <HoldingDetailContent />
    </section>
  );
}

/** Narrow screens: the same details in a bottom sheet. */
export function HoldingSheet() {
  const { sheet, closeSheet } = useHoldingSelection();
  const dialog = useModalDialog(sheet);
  return (
    <dialog
      ref={dialog}
      className="holding-sheet"
      aria-label="종목 상세"
      onCancel={closeSheet}
      onClick={(event) => {
        if (event.target === event.currentTarget) closeSheet();
      }}
    >
      <div className="holding-sheet-inner">
        <button className="icon-button sheet-close" aria-label="종목 상세 닫기" onClick={closeSheet}>
          <X />
        </button>
        <HoldingDetailContent />
      </div>
    </dialog>
  );
}
