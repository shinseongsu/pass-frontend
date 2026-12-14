import type { Loaded } from '@/lib/use-admin-data';
import * as styles from '@/styles/panel.css';

/** What every panel shows before its data: a quiet wait line or the server's message. */
export function LoadState<T>({ state, children }: { state: Loaded<T>; children: (data: T) => React.ReactNode }) {
  if (state.status === 'loading') return <p className={styles.empty}>불러오는 중</p>;
  if (state.status === 'error')
    return (
      <p className={styles.message.error} role="alert">
        {state.error.message}
      </p>
    );
  return <>{children(state.data)}</>;
}

export const when = (iso: string | null | undefined) =>
  iso ? new Date(iso).toLocaleString('ko-KR', { dateStyle: 'short', timeStyle: 'medium' }) : '—';

export const short = (id: string) => id.slice(-8);
