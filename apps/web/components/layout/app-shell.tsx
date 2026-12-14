'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Coins, House, ReceiptText, Repeat, Search } from 'lucide-react';
import { HealthBanner } from './health-banner';
import { UserMenu } from './user-menu';

// C1: the securities-company balance left the menu; `/broker` stays for the key owner to type in until stage 12.
const links = [
  { href: '/', label: '홈', icon: House, also: ['/returns'] },
  { href: '/instruments', label: '종목 찾기', icon: Search, also: [] },
  { href: '/coins', label: '코인', icon: Coins, also: [] },
  { href: '/orders', label: '주문 내역', icon: ReceiptText, also: [] },
  { href: '/strategies', label: '자동 주문', icon: Repeat, also: [] },
];

const active = (pathname: string, link: (typeof links)[number]) =>
  link.href === '/'
    ? pathname === '/' || link.also.includes(pathname)
    : pathname === link.href || pathname.startsWith(`${link.href}/`);

/** One top bar for every signed-in screen: the product name, the places to go, and who is logged in. */
export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="app-shell">
      <header className="topbar">
        <Link href="/" className="brand" aria-label="pass 홈">
          pass
        </Link>
        <nav className="topnav" aria-label="주요 기능">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="topnav-link"
              aria-current={active(pathname, link) ? 'page' : undefined}
            >
              <link.icon aria-hidden="true" />
              {link.label}
            </Link>
          ))}
        </nav>
        <UserMenu />
      </header>
      <HealthBanner />
      <main className="page">{children}</main>
    </div>
  );
}
