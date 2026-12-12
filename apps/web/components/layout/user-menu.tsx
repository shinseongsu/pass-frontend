'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAtom } from 'jotai';
import { CircleUserRound, LogOut } from 'lucide-react';
import { logout } from '@pass/api-client';
import { sessionAtom } from '@pass/state';

/** Who is logged in, and the way out. */
export function UserMenu() {
  const [session, setSession] = useAtom(sessionAtom);
  const router = useRouter();
  if (session.status !== 'signed-in') return null;

  const signOut = async () => {
    await logout();
    // 'checking', not 'signed-out': the gate would otherwise redirect first and drop the notice.
    setSession({ status: 'checking' });
    router.replace('/login?notice=signed-out');
  };

  return (
    <div className="user-menu">
      <Link href="/settings" className="user-name" title="내 정보">
        <CircleUserRound aria-hidden="true" />
        {session.user.displayName}
      </Link>
      <button className="icon-button" aria-label="로그아웃" title="로그아웃" onClick={signOut}>
        <LogOut />
      </button>
    </div>
  );
}
