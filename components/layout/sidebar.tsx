'use client';
import { CircleHelp, LayoutDashboard, X } from 'lucide-react';
import { useDashboard } from '@/hooks/use-dashboard';

export function Sidebar() {
  const { mobileMenu, setMobileMenu, setHelp } = useDashboard();
  return (
    <>
      {mobileMenu && (
        <button
          className="sidebar-backdrop"
          aria-label="메뉴 닫기"
          onClick={() => setMobileMenu(false)}
        />
      )}
      <aside className={`sidebar ${mobileMenu ? 'open' : ''}`}>
        <div className="sidebar-top">
          <span className="section-label">투자 관리</span>
          <button
            className="close-menu icon-button"
            aria-label="메뉴 닫기"
            onClick={() => setMobileMenu(false)}
          >
            <X size={20} />
          </button>
        </div>
        <nav aria-label="주요 기능">
          <button
            className="nav-item active"
            aria-current="page"
            onClick={() => setMobileMenu(false)}
          >
            <LayoutDashboard size={19} />
            <span>계좌 확인</span>
          </button>
        </nav>
        <div className="sidebar-bottom">
          <button
            className="help-button"
            onClick={() => {
              setHelp(true);
              setMobileMenu(false);
            }}
          >
            <CircleHelp size={17} /> 이용 안내
          </button>
          <p className="broker-label">
            한국투자증권 <span>KIS Open API</span>
          </p>
        </div>
      </aside>
    </>
  );
}
