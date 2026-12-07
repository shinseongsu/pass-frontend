'use client';
import { LockKeyhole, Menu } from 'lucide-react';
import { useDashboard } from '@/hooks/use-dashboard';
import { environments } from '@/lib/environments';

export function Header() {
  const { environment, setMobileMenu, selectEnvironment } = useDashboard();
  return (
    <>
      <header className="topbar">
        <div className="brand">
          <span className="brand-name">pass</span>
          <span className="brand-caption">주식 계좌</span>
        </div>
        <div className="environment-switch" role="group" aria-label="투자 환경">
          {environments.map((item) => (
            <button
              key={item.id}
              onClick={() => selectEnvironment(item.id)}
              aria-pressed={environment === item.id}
              className={`environment-button ${environment === item.id ? 'selected' : ''} ${item.live ? 'live' : ''}`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="header-end">
          <span className="read-only">
            <LockKeyhole size={14} /> 조회 전용
          </span>
        </div>
        <button
          className="mobile-menu icon-button"
          aria-label="메뉴 열기"
          onClick={() => setMobileMenu(true)}
        >
          <Menu size={23} />
        </button>
      </header>
    </>
  );
}
