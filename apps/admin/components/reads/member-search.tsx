'use client';
import { useCallback, useState } from 'react';
import Link from 'next/link';
import { useAtomValue } from 'jotai';
import { searchMembers, type MemberRow, type MemberSearch as Search } from '@pass/api-client';
import { Button } from '@pass/ds-web';
import { readReasonAtom } from '@/lib/read-reason';
import { loginMethod, memberStatus } from '@/lib/read-labels';
import { short, when } from '../loaded';
import { Pages } from './pages';
import { NeedReason } from './reason-bar';
import * as panel from '@/styles/panel.css';
import * as styles from '@/styles/reads.css';

type Criteria = Omit<Search, 'reason' | 'cursor'>;
const fields = [
  { key: 'email', label: '이메일 일부', className: styles.medium, type: 'text' },
  { key: 'userId', label: '회원 ID', className: styles.wide, type: 'text' },
  { key: 'joinedFrom', label: '가입일부터', className: styles.short, type: 'date' },
  { key: 'joinedTo', label: '가입일까지', className: styles.short, type: 'date' },
] as const;

/** 회원 찾기 (02 6.3.1): email fragment, member ID or sign-up dates, newest first, 20 per page. Emails come masked. */
export function MemberSearch() {
  const reason = useAtomValue(readReasonAtom);
  const [draft, setDraft] = useState<Criteria>({});
  const [criteria, setCriteria] = useState<{ value: Criteria; round: number } | null>(null);
  const load = useCallback(
    (cursor: string | null, signal: AbortSignal) => searchMembers({ ...criteria!.value, reason, cursor }, { signal }),
    [criteria, reason],
  );
  return (
    <section className={panel.card} aria-label="회원 찾기">
      <h2 className={panel.cardTitle}>회원 찾기</h2>
      <form
        className={styles.filters}
        onSubmit={(event) => {
          event.preventDefault();
          setCriteria((now) => ({ value: { ...draft }, round: (now?.round ?? 0) + 1 }));
        }}
      >
        {fields.map((field) => (
          <label key={field.key} className={panel.field}>
            {field.label}
            <input
              className={field.className}
              type={field.type}
              value={draft[field.key] ?? ''}
              onChange={(event) => setDraft((now) => ({ ...now, [field.key]: event.target.value.trim() || undefined }))}
            />
          </label>
        ))}
        <Button type="submit" size="small" disabled={!reason}>
          찾기
        </Button>
      </form>
      {!reason ? (
        <NeedReason />
      ) : (
        criteria && (
          <div className={panel.scroll}>
            <table className={panel.table}>
              <thead>
                <tr>
                  <th className={panel.th}>회원</th>
                  <th className={panel.th}>이메일</th>
                  <th className={panel.th}>상태</th>
                  <th className={panel.th}>로그인 방법</th>
                  <th className={panel.th}>가입</th>
                </tr>
              </thead>
              <Pages
                key={`${criteria.round}-${reason}`}
                load={load}
                columns={5}
                count={(data) => data.members.length}
                rows={(data) => data.members.map((member) => <Row key={member.userId} member={member} />)}
                empty="찾는 회원이 없어요"
              />
            </table>
          </div>
        )
      )}
    </section>
  );
}

function Row({ member }: { member: MemberRow }) {
  return (
    <tr>
      <td className={panel.td}>
        <Link className={styles.link} href={`/members?id=${member.userId}`}>
          {member.displayName}
        </Link>
        <div className={`${panel.meta} ${panel.mono}`}>…{short(member.userId)}</div>
      </td>
      <td className={`${panel.td} ${panel.mono}`}>{member.emailMasked ?? '—'}</td>
      <td className={panel.td}>
        <span className={`${panel.dot} ${member.locked ? panel.tone.bad : panel.tone.good}`} aria-hidden="true" />
        {memberStatus[member.status] ?? member.status}
        {member.locked && member.status !== 'LOCKED' ? ' · 잠김' : ''}
      </td>
      <td className={panel.td}>{member.loginMethods.map((method) => loginMethod[method] ?? method).join(', ') || '—'}</td>
      <td className={panel.td}>{when(member.joinedAt)}</td>
    </tr>
  );
}
