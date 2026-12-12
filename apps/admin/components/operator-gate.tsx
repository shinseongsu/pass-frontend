'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { LoaderCircle } from 'lucide-react';
import { fetchOperator, type OperatorSession } from '@pass/api-client';
import * as styles from '@/styles/login.css';

const OperatorContext = createContext<OperatorSession | null>(null);

/** The logged-in operator, for the shell's name and logout button. */
export const useOperator = () => useContext(OperatorContext);

type State =
  | { status: 'checking' }
  | { status: 'in'; session: OperatorSession }
  | { status: 'unavailable'; message: string };

/**
 * Asks the server who is logged in before showing any console page, and sends everyone else to /login.
 * This is only for comfort: the gateway and the servers refuse admin calls without an operator login anyway.
 */
export function OperatorGate({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<State>({ status: 'checking' });
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const controller = new AbortController();
    void fetchOperator({ signal: controller.signal }).then((result) => {
      if (controller.signal.aborted) return;
      if (result.ok) setState({ status: 'in', session: result.data });
      else if (result.status === 401) router.replace(`/login?next=${encodeURIComponent(pathname)}`);
      else setState({ status: 'unavailable', message: result.error.message });
    });
    return () => controller.abort();
  }, [pathname, router]);

  if (state.status === 'in')
    return <OperatorContext value={state.session}>{children}</OperatorContext>;
  return (
    <div className={styles.wait} role={state.status === 'unavailable' ? 'alert' : 'status'}>
      {state.status === 'unavailable' ? (
        state.message
      ) : (
        <>
          <LoaderCircle aria-hidden className={styles.spin} />
          운영자 로그인을 확인하고 있습니다
        </>
      )}
    </div>
  );
}
