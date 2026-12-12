import Link from 'next/link';

type Props = {
  title: string;
  description?: React.ReactNode;
  children: React.ReactNode;
  links?: React.ReactNode;
};

/** The shared page for login, sign-up and mail links: brand, one card, links under it. */
export function AuthFrame({ title, description, children, links }: Props) {
  return (
    <main className="auth-page">
      <div className="auth-column">
        <Link href="/" className="brand" aria-label="pass 처음 화면">
          pass
        </Link>
        <section className="auth-card" aria-labelledby="auth-title">
          <div>
            <h1 id="auth-title">{title}</h1>
            {description && <p className="auth-description">{description}</p>}
          </div>
          {children}
        </section>
        {links && (
          <nav className="auth-links" aria-label="다른 작업">
            {links}
          </nav>
        )}
        <p className="auth-note">
          가상 계좌로 국내·미국 주식 투자를 연습하는 서비스예요. 실제 돈은 오가지 않아요.
        </p>
      </div>
    </main>
  );
}
