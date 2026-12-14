'use client';
import { useState } from 'react';
import { useAtom } from 'jotai';
import { Button } from '@pass/ds-web';
import { readReasonAtom } from '@/lib/read-reason';
import * as panel from '@/styles/panel.css';
import * as styles from '@/styles/reads.css';

/**
 * 조회 사유 (02 6.3.1): set once for the inquiry at hand; every lookup below sends it and leaves one audit line with it.
 * Changing it clears what was shown, so the next look is recorded with the new reason.
 */
export function ReasonBar() {
  const [reason, setReason] = useAtom(readReasonAtom);
  const [draft, setDraft] = useState(reason);
  if (reason)
    return (
      <div className={styles.reasonBar}>
        <span>
          조회 사유 <span className={styles.reasonText}>{reason}</span>
        </span>
        <button type="button" className={styles.rowButton} onClick={() => setReason('')}>
          바꾸기
        </button>
        <span className={panel.meta}>조회할 때마다 이 사유와 함께 감사 기록에 남아요</span>
      </div>
    );
  return (
    <form
      className={styles.reasonBar}
      onSubmit={(event) => {
        event.preventDefault();
        if (draft.trim()) setReason(draft.trim().slice(0, 200));
      }}
    >
      <label className={panel.field}>
        조회 사유
        <input
          className={styles.wide}
          maxLength={200}
          placeholder="예: 고객 문의 1214-03"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
      </label>
      <Button type="submit" size="small" disabled={!draft.trim()}>
        정하기
      </Button>
      <span className={panel.meta}>고객 이름·연락처는 적지 마세요</span>
    </form>
  );
}

/** Shown where a lookup would run before a reason is set. */
export function NeedReason() {
  return <p className={panel.empty}>조회 사유를 먼저 정해 주세요</p>;
}
