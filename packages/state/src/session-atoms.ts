import { useEffect } from 'react';
import { atom, useSetAtom } from 'jotai';
import { fetchSession, type UserView } from '@pass/api-client';

export type SessionState =
  | { status: 'checking' }
  | { status: 'signed-in'; user: UserView; expiresAt: string }
  | { status: 'signed-out' }
  | { status: 'unavailable'; message: string };

/** Who is logged in. Screens wait while 'checking' and send 'signed-out' users to the login page. */
export const sessionAtom = atom<SessionState>({ status: 'checking' });

/** Asks the server once on mount. The login cookies are HttpOnly, so the server is the only one who knows. */
export function useSessionLoader(baseUrl = '') {
  const setSession = useSetAtom(sessionAtom);

  useEffect(() => {
    const controller = new AbortController();
    void fetchSession({ baseUrl, signal: controller.signal }).then((result) => {
      if (controller.signal.aborted) return;
      if (result.ok) {
        setSession({
          status: 'signed-in',
          user: result.data.user,
          expiresAt: result.data.sessionExpiresAt,
        });
      } else if (result.status === 401) setSession({ status: 'signed-out' });
      else setSession({ status: 'unavailable', message: result.error.message });
    });
    return () => controller.abort();
  }, [baseUrl, setSession]);
}
