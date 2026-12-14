import Link from 'next/link';
import * as panel from '@/styles/panel.css';
import * as styles from '@/styles/reads.css';

/** "이 회원만 보는 중": a list opened from a member page (전략·한도) shows only that member, with a way back to all. */
export function FilterNote({ text, href }: { text: string; href: string }) {
  return (
    <p className={panel.meta}>
      {text} ·{' '}
      <Link className={styles.link} href={href}>
        모두 보기
      </Link>
    </p>
  );
}
