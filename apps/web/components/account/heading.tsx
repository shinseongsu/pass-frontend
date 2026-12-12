'use client';
import { RefreshCw } from 'lucide-react';
import { environments, time } from '@pass/api-client';
import { Button } from '@pass/ds-web';
import { useDashboard } from '@/hooks/use-dashboard';

/** Which account is on screen (the four investment environments) and when it was read, with the way to read it again. */
export function AccountHeading() {
  const { environment, selectEnvironment, state, data, busy, setVersion } = useDashboard();
  return (
    <div className="account-heading">
      <div className="segmented" role="group" aria-label="투자 환경">
        {environments.map((item) => (
          <button
            key={item.id}
            onClick={() => selectEnvironment(item.id)}
            aria-pressed={environment === item.id}
            className={`segment ${item.live ? 'live' : ''}`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="refresh-group">
        <span className="muted-note" role="status">
          {state.phase === 'refreshing'
            ? '최신 정보를 확인하고 있어요'
            : data
              ? `${time(data.updatedAt)} 기준`
              : ''}
        </span>
        <Button
          variant="secondary"
          className="refresh-button"
          disabled={busy}
          onClick={() => setVersion((value) => value + 1)}
        >
          <RefreshCw size={16} className={busy ? 'spinning' : ''} aria-hidden="true" />
          {state.phase === 'refreshing' ? '새로고침 중' : '새로고침'}
        </Button>
      </div>
    </div>
  );
}
