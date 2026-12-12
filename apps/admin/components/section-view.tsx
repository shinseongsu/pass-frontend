import { Badge } from '@pass/ds-web';
import type { AdminSection } from '@/lib/sections';
import * as styles from '@/styles/section.css';

/** One admin area before it is wired: what it will do, which server answers, and the planned API folded away. */
export function SectionView({ section }: { section: AdminSection }) {
  return (
    <>
      <header className={styles.header}>
        <div className={styles.titleRow}>
          <h1 className={styles.title}>{section.label}</h1>
          <Badge variant="warning">준비 중</Badge>
        </div>
        <p className={styles.lead}>{section.summary}</p>
      </header>
      <section className={styles.card} aria-label="연결 계획">
        <dl className={styles.facts}>
          <dt className={styles.term}>처리 서버</dt>
          <dd className={styles.detail}>{section.server}</dd>
        </dl>
        <details>
          <summary className={styles.cardTitle}>연결할 관리자 API</summary>
          <ul className={styles.apiList}>
            {section.apis.map((api) => (
              <li key={api} className={styles.api}>
                {api}
              </li>
            ))}
          </ul>
        </details>
      </section>
    </>
  );
}
