'use client';
import { useCallback } from 'react';
import Link from 'next/link';
import { useAtomValue } from 'jotai';
import { fetchMember, type MemberDetail as Detail } from '@pass/api-client';
import { readReasonAtom } from '@/lib/read-reason';
import { loginEvent, loginMethod, memberStatus } from '@/lib/read-labels';
import { useRead } from '@/lib/use-read';
import { LoadState, when } from '../loaded';
import { EmailReveal } from './email-reveal';
import { MemberTabs } from './member-tabs';
import { NeedReason } from './reason-bar';
import * as panel from '@/styles/panel.css';
import * as styles from '@/styles/reads.css';

/** 회원 상세 (02 6.3.1): who the member is, how they log in, recent logins, then their accounts, orders and ledger. */
export function MemberDetail({ userId }: { userId: string }) {
  const reason = useAtomValue(readReasonAtom);
  const load = useCallback((signal: AbortSignal) => fetchMember(userId, reason, { signal }), [userId, reason]);
  const state = useRead(reason ? load : null);
  return (
    <>
      <Link className={styles.link} href="/members">
        회원 찾기로
      </Link>
      <section className={panel.card} aria-label="회원 정보">
        {state.status === 'idle' ? <NeedReason /> : <LoadState state={state}>{(member) => <Facts member={member} />}</LoadState>}
      </section>
      {reason && state.status === 'ok' && <MemberTabs userId={userId} />}
    </>
  );
}

function Facts({ member }: { member: Detail }) {
  const user = encodeURIComponent(member.userId);
  return (
    <>
      <div className={styles.head}>
        <h2 className={panel.cardTitle}>{member.displayName}</h2>
        <nav className={styles.links} aria-label="이 회원의 다른 기록">
          <Link className={styles.link} href={`/strategies?user=${user}`}>
            이 회원의 전략
          </Link>
          <Link className={styles.link} href={`/limits?scope=${encodeURIComponent(`USER:${member.userId}`)}`}>
            이 회원의 한도
          </Link>
        </nav>
      </div>
      <dl className={panel.facts}>
        <dt className={panel.term}>회원 ID</dt>
        <dd className={`${panel.detail} ${panel.mono}`}>{member.userId}</dd>
        <dt className={panel.term}>이메일</dt>
        <dd className={panel.detail}>
          <EmailReveal userId={member.userId} masked={member.emailMasked} />
          {member.emailMasked && !member.emailVerified ? <span className={panel.meta}> · 확인 전</span> : null}
        </dd>
        <dt className={panel.term}>상태</dt>
        <dd className={panel.detail}>
          {memberStatus[member.status] ?? member.status}
          {member.locked ? ` · 잠김${member.lockedUntil ? ` (${when(member.lockedUntil)}까지)` : ''}` : ''}
        </dd>
        <dt className={panel.term}>가입</dt>
        <dd className={panel.detail}>
          {when(member.joinedAt)}
          {member.withdrawnAt ? ` · 탈퇴 ${when(member.withdrawnAt)}` : ''}
        </dd>
        <dt className={panel.term}>로그인 방법</dt>
        <dd className={panel.detail}>
          {member.loginMethods.map((method) => loginMethod[method] ?? method).join(', ') || '—'}
          {member.social.map((link) => (
            <div key={link.provider} className={panel.meta}>
              {loginMethod[link.provider] ?? link.provider} 연결 {when(link.linkedAt)} · 마지막 {when(link.lastLoginAt)}
            </div>
          ))}
        </dd>
      </dl>
      <h3 className={panel.cardTitle}>최근 로그인</h3>
      {member.recentLogins.length === 0 ? (
        <p className={panel.empty}>기록이 없어요</p>
      ) : (
        <table className={panel.table}>
          <tbody>
            {member.recentLogins.map((login) => (
              <tr key={`${login.type}-${login.occurredAt}`}>
                <td className={panel.td}>{when(login.occurredAt)}</td>
                <td className={panel.td}>{loginEvent[login.type] ?? login.type}</td>
                <td className={`${panel.td} ${panel.mono}`}>{login.ipMasked ?? '—'}</td>
                <td className={panel.td}>{login.device ?? '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
