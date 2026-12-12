'use client';
import { useState } from 'react';
import { useSetAtom } from 'jotai';
import { cancelOrder } from '@pass/api-client';
import { virtualRefreshAtom } from '@pass/state';

/** Cancels one waiting order. A refused cancel (already filled) shows the server's sentence; the list is read again. */
export function CancelButton({ orderId }: { orderId: string }) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const refresh = useSetAtom(virtualRefreshAtom);
  return (
    <>
      <button
        type="button"
        className="order-cancel"
        disabled={busy}
        onClick={async () => {
          setBusy(true);
          const answer = await cancelOrder(orderId);
          setBusy(false);
          setMessage(answer.ok ? null : answer.error.message);
          refresh((n) => n + 1);
        }}
      >
        {busy ? '취소 중' : '취소'}
      </button>
      {message && <span className="muted-note"> {message}</span>}
    </>
  );
}
