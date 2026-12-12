'use client';
import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useAtomValue } from 'jotai';
import { LoaderCircle } from 'lucide-react';
import { sessionAtom, useSessionLoader } from '@pass/state';
import { Button } from '@pass/ds-web';
import { MarketStream } from '@/components/instruments/market-stream';

/**
 * Shows the screen only to a logged-in user and sends everyone else to the login page.
 * This is for comfort; the gateway refuses every API call without a login anyway.
 */
export function SessionGate({ children }: { children: React.ReactNode }) {
  useSessionLoader('');
  const session = useAtomValue(sessionAtom);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (session.status === 'signed-out')
      router.replace(`/login?next=${encodeURIComponent(pathname)}`);
  }, [session.status, pathname, router]);

  if (session.status === 'signed-in')
    return (
      <>
        <MarketStream />
        {children}
      </>
    );
  if (session.status === 'unavailable') {
    return (
      <div className="session-wait" role="alert">
        <strong>{session.message}</strong>
        <Button variant="secondary" onClick={() => window.location.reload()}>
          다시 시도
        </Button>
      </div>
    );
  }
  return (
    <div className="session-wait" role="status">
      <LoaderCircle className="spinning" aria-hidden="true" />
      <span>로그인 상태를 확인하고 있어요</span>
    </div>
  );
}
