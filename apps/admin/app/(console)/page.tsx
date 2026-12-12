import Link from 'next/link';
import { sections } from '@/lib/sections';
import * as styles from '@/styles/section.css';

export default function Page() {
  return (
    <>
      <header className={styles.header}>
        <h1 className={styles.title}>운영 메뉴</h1>
        <p className={styles.lead}>
          모든 관리 기능은 관리 서버가 생기는 12단계에서 연결됩니다. 지금은 관리 API를 부르지
          않습니다.
        </p>
      </header>
      <ul className={styles.grid}>
        {sections.map((item) => (
          <li key={item.slug}>
            <Link href={`/${item.slug}`} className={styles.tile}>
              <span className={styles.tileTitle}>{item.label}</span>
              <span className={styles.tileText}>{item.summary}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
