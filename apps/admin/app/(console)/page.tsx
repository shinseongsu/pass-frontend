import Link from 'next/link';
import { sections } from '@/lib/sections';
import * as styles from '@/styles/section.css';

export default function Page() {
  return (
    <>
      <header className={styles.header}>
        <h1 className={styles.title}>운영 메뉴</h1>
        <p className={styles.lead}>
          바꾸는 조작은 모두 사유와 함께 감사 기록에 남아요. 긴급 정지 끄기, 한도 바꾸기, 보류 풀기는
          OTP를 다시 입력해요
        </p>
      </header>
      <ul className={styles.grid}>
        {sections.map((item) => (
          <li key={item.slug}>
            <Link href={`/${item.slug}`} className={styles.tile}>
              <span className={styles.tileTitle}>
                {item.label}
                {item.wait ? ' · 준비 중' : ''}
              </span>
              <span className={styles.tileText}>{item.summary}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
