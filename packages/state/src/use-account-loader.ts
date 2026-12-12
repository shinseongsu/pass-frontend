import { useEffect } from 'react';
import { useAtomValue, useSetAtom } from 'jotai';
import { fetchAccount, signedOutCodes } from '@pass/api-client';
import { accountActionAtom } from './account-atoms';
import { environmentAtom, hydratedAtom, refreshAtom } from './environment-atoms';
import { sessionAtom } from './session-atoms';

/**
 * Loads the selected environment's account after the environment is known and
 * whenever a refresh is requested. Late responses from an old request are dropped.
 */
export function useAccountLoader(baseUrl = '') {
  const environment = useAtomValue(environmentAtom);
  const hydrated = useAtomValue(hydratedAtom);
  const version = useAtomValue(refreshAtom);
  const dispatch = useSetAtom(accountActionAtom);
  const setSession = useSetAtom(sessionAtom);

  useEffect(() => {
    if (!hydrated) return;
    const controller = new AbortController();
    let cancelled = false;
    dispatch({ type: 'start', environment });
    void fetchAccount(environment, { baseUrl, signal: controller.signal }).then((result) => {
      if (cancelled) return;
      if (result.ok) dispatch({ type: 'success', data: result.data });
      else {
        dispatch({ type: 'error', error: result.error });
        // The login ended (refresh also failed): the screen moves to the login page.
        if (signedOutCodes.has(result.error.code)) setSession({ status: 'signed-out' });
      }
    });
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [environment, hydrated, version, dispatch, setSession, baseUrl]);
}
