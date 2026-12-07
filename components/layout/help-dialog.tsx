'use client';
import { X } from 'lucide-react';
import { useDashboard } from '@/hooks/use-dashboard';
import { Button } from '@/components/ui/button';

export function HelpDialog() {
  const { help, setHelp } = useDashboard();
  return (
    <>
      {help && (
        <div className="dialog-backdrop" onClick={() => setHelp(false)}>
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="help-title"
            className="help-dialog"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="dialog-close icon-button"
              aria-label="안내 닫기"
              onClick={() => setHelp(false)}
            >
              <X size={20} />
            </button>
            <h2 id="help-title">계좌 조회 안내</h2>
            <p>
              상단에서 국내·미국과 실투자·모의투자를 선택하세요. 마지막 선택은 이 브라우저에
              기억됩니다.
            </p>
            <p>
              새로고침으로 최신 잔고를 조회할 수 있습니다. 계좌 인증은 서버에서 처리하며, 이 화면은
              주문 기능을 제공하지 않습니다.
            </p>
            <Button className="primary-button" onClick={() => setHelp(false)}>
              확인했어요
            </Button>
          </section>
        </div>
      )}
    </>
  );
}
