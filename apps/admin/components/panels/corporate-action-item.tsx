'use client';
import { useState } from 'react';
import {
  confirmCorporateAction,
  holdCorporateAction,
  type CorporateAction,
} from '@pass/api-client';
import { ActionForm } from '../action-form';
import * as styles from '@/styles/panel.css';

const typeName = {
  CASH_DIVIDEND: '현금배당',
  SPLIT: '주식분할',
  REVERSE_SPLIT: '주식병합',
} as const;
const statusName = {
  SCHEDULED: '예정',
  ENTITLED: '권리 확정',
  PAID: '지급 끝',
  ADJUSTED: '반영 끝',
  CANCELED: '취소',
} as const;
const missingName: Record<string, string> = {
  cashPerShare: '주당 배당금',
  exDate: '배당락일',
  ratio: '비율',
  effectiveDate: '반영일',
};

function state(action: CorporateAction) {
  if (action.held) return `보류 · ${action.holdReason ?? ''}`;
  if (!action.confirmed && action.status === 'SCHEDULED') return '확인 기다림';
  return statusName[action.status];
}

/** One action: what the filing said, where it is, and 확인 (OTP, optional pay date) or 보류 while it can still move. */
export function CorporateActionItem({
  action,
  reload,
}: {
  action: CorporateAction;
  reload: () => void;
}) {
  const [payDate, setPayDate] = useState('');
  const open = action.status === 'SCHEDULED' || action.status === 'ENTITLED';
  const dividend = action.actionType === 'CASH_DIVIDEND';
  const value = dividend
    ? `주당 ${action.cashPerShare ?? '—'} ${action.currency ?? ''}`
    : `${action.ratioFrom ?? '—'}주 → ${action.ratioTo ?? '—'}주`;
  return (
    <div>
      <dl className={styles.facts}>
        <dt className={styles.term}>종목 · 종류</dt>
        <dd className={styles.detail}>
          {action.symbol} · {typeName[action.actionType]} · {value}
        </dd>
        <dt className={styles.term}>날짜</dt>
        <dd className={styles.detail}>
          {dividend
            ? `기준일 ${action.recordDate ?? '—'} · 배당락 ${action.exDate ?? '—'} · 지급 ${action.payDate ?? '미정'}`
            : `반영일 ${action.effectiveDate ?? action.exDate ?? '—'}`}
        </dd>
        <dt className={styles.term}>상태</dt>
        <dd className={styles.detail}>
          {state(action)}
          {action.accounts > 0 && ` · 계좌 ${action.accounts}개`}
          {action.lastError && ` · 반영 실패 (${action.lastError})`}
        </dd>
        <dt className={styles.term}>출처</dt>
        <dd className={styles.detail}>
          {action.source} · {action.title ?? '—'}{' '}
          <span className={styles.mono}>{action.sourceDocKey}</span>
        </dd>
        {action.missing.length > 0 && (
          <>
            <dt className={styles.term}>값 확인 필요</dt>
            <dd className={styles.detail}>
              {action.missing.map((item) => missingName[item] ?? item).join(', ')}
            </dd>
          </>
        )}
      </dl>
      {open && (!action.confirmed || action.held) && (
        <>
          {dividend && !action.payDate && (
            <label className={styles.field}>
              지급일 (공시에 없을 때)
              <input
                type="date"
                className={styles.input}
                value={payDate}
                onChange={(event) => setPayDate(event.target.value)}
              />
            </label>
          )}
          <ActionForm
            label="확인하고 반영"
            otp
            variant="primary"
            run={(reason, otp) => confirmCorporateAction(action.id, reason, otp, payDate || null)}
            onDone={reload}
          />
        </>
      )}
      {open && !action.held && (
        <ActionForm
          label="보류"
          run={(reason) => holdCorporateAction(action.id, reason)}
          onDone={reload}
        />
      )}
    </div>
  );
}
