'use client';
import { Activity, BarChart3, CircleHelp, Landmark, LayoutDashboard, X } from 'lucide-react';
import { useDashboard } from '@/hooks/use-dashboard';

export function Sidebar() {
  const { mobileMenu, setMobileMenu, setHelp, selected, state, data, busy } = useDashboard();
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
        <div className="sidebar-divider" />
        <span className="section-label">다음 기능</span>
        <button className="future-menu" disabled>
          <BarChart3 />
          <span>투자 분석</span>
          <small>준비 중</small>
        </button>
        <button className="future-menu" disabled>
          <Activity />
          <span>자동매매</span>
          <small>준비 중</small>
        </button>
        <div className="sidebar-bottom">
          <div className="broker-card">
            <Landmark />
            <strong>한국투자증권</strong>
            <p>{selected.label}</p>
            <span className={`broker-status ${state.error ? 'error' : ''}`}>
              {busy
                ? '조회 중'
                : state.error
                  ? '설정·연결 확인 필요'
                  : data
                    ? '잔고 조회 완료'
                    : '조회 전'}
            </span>
          </div>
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
