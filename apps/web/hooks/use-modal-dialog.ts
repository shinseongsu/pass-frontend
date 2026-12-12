'use client';
import { useEffect, useRef } from 'react';

let openDialogs = 0;
let previousOverflow = '';

export function useModalDialog(open: boolean) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!open) return;
    const dialog = ref.current;
    const previous = document.activeElement as HTMLElement | null;
    if (openDialogs === 0) previousOverflow = document.body.style.overflow;
    openDialogs += 1;
    dialog?.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog?.close();
      openDialogs -= 1;
      document.body.style.overflow = openDialogs ? 'hidden' : previousOverflow;
      const another = document.querySelector('dialog[open]');
      if (!another && previous?.isConnected) previous.focus();
    };
  }, [open]);
  return ref;
}
