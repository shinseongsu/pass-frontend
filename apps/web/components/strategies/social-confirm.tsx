import { providerLabel, socialStepUpUrl, type SocialProvider } from '@pass/api-client';

/** T-6: turning on for an account without a password — log in again with one of its own social accounts. */
export function SocialConfirm({ strategyId, providers, onCancel }: { strategyId: string; providers: SocialProvider[]; onCancel: () => void }) {
  return (
    <div className="strategy-confirm">
      <p className="muted-note">비밀번호가 없는 계정이라 소셜 로그인을 한 번 더 해서 확인해요. 확인되면 바로 켜져요</p>
      <div className="strategy-confirm-actions">
        <button type="button" className="text-button" onClick={onCancel}>
          그만두기
        </button>
        {providers.map((provider) => (
          <a key={provider} className="method-link" href={socialStepUpUrl(provider, strategyId)}>
            {providerLabel[provider]}로 다시 로그인하고 켜기
          </a>
        ))}
      </div>
    </div>
  );
}
