import { Badge } from '@pass/ds-web';
import type { AdminSection } from '@/lib/sections';
import { SectionPanels } from './section-panels';
import * as styles from '@/styles/section.css';

/** One admin area: its name and purpose, then either the live panels or why it is not connected yet. */
export function SectionView({ section }: { section: AdminSection }) {
  return (
    <>
      <header className={styles.header}>
        <div className={styles.titleRow}>
          <h1 className={styles.title}>{section.label}</h1>
          {section.wait && <Badge variant="warning">준비 중</Badge>}
        </div>
        <p className={styles.lead}>{section.summary}</p>
      </header>
      {section.wait ? (
        <section className={styles.card} aria-label="연결 계획">
          <p>{section.wait.reason}</p>
          <dl className={styles.facts}>
            <dt className={styles.term}>처리 서버</dt>
            <dd className={styles.detail}>{section.server}</dd>
          </dl>
          <details>
            <summary className={styles.cardTitle}>연결할 관리자 API</summary>
            <ul className={styles.apiList}>
              {section.wait.apis.map((api) => (
                <li key={api} className={styles.api}>
                  {api}
                </li>
              ))}
            </ul>
          </details>
        </section>
      ) : (
        <SectionPanels slug={section.slug} />
      )}
    </>
  );
}
