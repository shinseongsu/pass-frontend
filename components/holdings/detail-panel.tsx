'use client';
import { X } from 'lucide-react';
import { useHoldingSelection } from '@/hooks/use-holding-selection';
import { HoldingDetailContent } from './detail-content';
import { useModalDialog } from '@/hooks/use-modal-dialog';

export function HoldingDetailPanel() {
  return (
    <section className="holding-detail-panel" aria-label="선택 종목 상세">
      <div className="detail-panel-heading">
        <h2>종목 상세</h2>
        <span>내 보유 주식</span>
      </div>
      <HoldingDetailContent />
    </section>
  );
}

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
        <div className="detail-panel-heading">
          <h2>종목 상세</h2>
          <button className="icon-button" aria-label="종목 상세 닫기" onClick={closeSheet}>
            <X />
          </button>
        </div>
        <HoldingDetailContent />
      </div>
    </dialog>
  );
}
