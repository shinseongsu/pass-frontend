'use client';
import { AlertCircle } from 'lucide-react';
import { useDashboard } from '@/hooks/use-dashboard';
import { Button } from '@/components/ui/button';

export function ErrorBanner() {
  const { state, data, setVersion } = useDashboard();
  return (
    <>
      {state.error && (
        <div className="error-banner" role="alert">
          <AlertCircle size={20} />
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
      )}
    </>
  );
}
