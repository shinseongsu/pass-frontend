'use client';
import { useDashboard } from '@/hooks/use-dashboard';
import { Button } from '@pass/ds-web';

/** A failed read, in words. The request number stays folded away; it only matters when asking for help. */
export function ErrorBanner() {
  const { state, data, setVersion } = useDashboard();
  if (!state.error) return null;
  return (
    <div className="error-banner" role="alert">
      <div>
        <strong>{data ? '새로운 정보를 가져오지 못했어요' : '계좌를 연결하지 못했어요'}</strong>
        <p>{state.error.message}</p>
        {data && <p>아래 정보는 마지막으로 조회한 결과입니다.</p>}
        {state.error.requestId && (
          <details className="error-details">
            <summary>오류 확인 번호</summary>
            <span className="request-id">{state.error.requestId}</span>
          </details>
        )}
      </div>
      <Button variant="secondary" onClick={() => setVersion((value) => value + 1)}>
        다시 시도
      </Button>
    </div>
  );
}
