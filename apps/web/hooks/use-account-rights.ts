'use client';
import { useEffect, useState } from 'react';
import { useAtomValue } from 'jotai';
import { fetchAccountCorporateActions, type AccountCorporateAction } from '@pass/api-client';
import { virtualRefreshAtom } from '@pass/state';

/**
 * The account's dividends and splits (09 4.2-2), read again whenever the account changes. A failed read gives an empty
 * list: the section is a record to look back at, so it stays out of the way rather than showing an error.
 */
export function useAccountRights(accountId: string | null): AccountCorporateAction[] {
  const tick = useAtomValue(virtualRefreshAtom);
  const [state, setState] = useState<{ id: string | null; entries: AccountCorporateAction[] }>({
    id: null,
    entries: [],
  });
  useEffect(() => {
    if (!accountId) return;
    const controller = new AbortController();
    void fetchAccountCorporateActions(accountId, { signal: controller.signal }).then((answer) => {
      if (!controller.signal.aborted)
        setState({ id: accountId, entries: answer.ok ? answer.data.entries : [] });
    });
    return () => controller.abort();
  }, [accountId, tick]);
  return state.id === accountId ? state.entries : [];
}
