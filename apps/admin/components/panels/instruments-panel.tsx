'use client';
import { runPremarket } from '@pass/api-client';
import { ActionForm } from '../action-form';
import * as styles from '@/styles/panel.css';

const markets = [
  { id: 'DOMESTIC' as const, name: '국내', time: '평일 07:30 자동' },
  { id: 'US' as const, name: '미국', time: '뉴욕 02:00 자동' },
];

/**
 * 장 시작 전 준비 (03 6.5, Temporal). It runs by itself every trading day; this starts the same run now. One run per
 * market and day: asking twice gives the same run back.
 */
export function InstrumentsPanel() {
  return (
    <div className={styles.stack}>
      {markets.map((market) => (
        <section key={market.id} className={styles.card} aria-label={`${market.name} 장 시작 준비`}>
          <div className={styles.cardHead}>
            <h2 className={styles.cardTitle}>{market.name} 장 시작 준비</h2>
            <span className={styles.meta}>{market.time}</span>
          </div>
          <p className={styles.meta}>달력·호가 단위 같은 기준 정보를 다시 확인해요</p>
          <ActionForm label="지금 실행" run={(reason) => runPremarket(market.id, reason)} />
        </section>
      ))}
    </div>
  );
}
