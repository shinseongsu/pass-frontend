'use client';
import { useCallback, useState } from 'react';
import type { ApiResult } from '@pass/api-client';
import { Button } from '@pass/ds-web';
import { useRead } from '@/lib/use-read';
import * as panel from '@/styles/panel.css';
import * as styles from '@/styles/reads.css';

type Paged = { nextCursor: string | null };
type Props<T extends Paged> = {
  load: (cursor: string | null, signal: AbortSignal) => Promise<ApiResult<T>>;
  columns: number;
  count: (data: T) => number;
  rows: (data: T) => React.ReactNode;
  empty: string;
};

/**
 * Cursor pages of one table: each page is its own `<tbody>` and its own lookup (one audit line), "더 보기" asks for the
 * next. Callers give a new `key` when the conditions change, which starts again from the first page.
 */
export function Pages<T extends Paged>(props: Props<T>) {
  const [cursors, setCursors] = useState<(string | null)[]>([null]);
  return (
    <>
      {cursors.map((cursor, index) => (
        <Page
          key={cursor ?? 'first'}
          {...props}
          cursor={cursor}
          first={index === 0}
          last={index === cursors.length - 1}
          onMore={(next) => setCursors((list) => [...list, next])}
        />
      ))}
    </>
  );
}

type PageProps<T extends Paged> = Props<T> & {
  cursor: string | null;
  first: boolean;
  last: boolean;
  onMore: (cursor: string) => void;
};

function Page<T extends Paged>({ load, cursor, columns, count, rows, empty, first, last, onMore }: PageProps<T>) {
  const read = useCallback((signal: AbortSignal) => load(cursor, signal), [load, cursor]);
  const state = useRead(read);
  if (state.status !== 'ok')
    return (
      <tbody>
        <tr>
          <td colSpan={columns} className={panel.td}>
            {state.status === 'error' ? (
              <p className={panel.message.error} role="alert">
                {state.error.message}
              </p>
            ) : (
              <span className={panel.empty}>불러오는 중</span>
            )}
          </td>
        </tr>
      </tbody>
    );
  const next = state.data.nextCursor;
  return (
    <tbody>
      {first && count(state.data) === 0 ? (
        <tr>
          <td colSpan={columns} className={panel.td}>
            <span className={panel.empty}>{empty}</span>
          </td>
        </tr>
      ) : (
        rows(state.data)
      )}
      {last && next && (
        <tr>
          <td colSpan={columns} className={styles.more}>
            <Button size="small" variant="secondary" onClick={() => onMore(next)}>
              더 보기
            </Button>
          </td>
        </tr>
      )}
    </tbody>
  );
}
