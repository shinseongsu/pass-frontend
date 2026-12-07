'use client';
import { LockKeyhole, Menu, Search, TrendingUp } from 'lucide-react';
import { openQuickSearch } from './quick-search';
import { useDashboard } from '@/hooks/use-dashboard';
import { environments } from '@/lib/environments';

export function Header() {
  const { environment, setMobileMenu, selectEnvironment } = useDashboard();
  const active = environments.findIndex((item) => item.id === environment);
  return (
    <>
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">
            <TrendingUp />
          </span>
          <span className="brand-name">pass</span>
          <span className="brand-caption">주식 계좌</span>
        </div>
        <div className="environment-switch" role="group" aria-label="투자 환경">
          <span
            className={`environment-indicator ${environments[active]?.live ? 'live' : ''}`}
            aria-hidden="true"
            style={{ transform: `translateX(${active * 100}%)` }}
          />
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
        <button
          className="quick-search-trigger"
          aria-label="보유 종목 빠른 검색 열기"
          aria-keyshortcuts="/"
          onClick={openQuickSearch}
        >
          <Search />
          <span>보유 종목 검색</span>
          <kbd>/</kbd>
        </button>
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
