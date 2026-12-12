'use client';
import { KeyRound } from 'lucide-react';
import {
  providerLabel,
  socialLinkUrl,
  socialProviders,
  unlinkProvider,
  type LoginMethods,
} from '@pass/api-client';
import { Button } from '@pass/ds-web';
import { FormAlert } from '@/components/auth/fields';
import { useSubmit } from '@/components/auth/use-submit';

const date = (value: string) => new Date(value).toLocaleDateString('ko-KR');

/** Every way this user can log in. The last one cannot be removed (the server refuses it too). */
export function LoginMethodList({
  methods,
  onChanged,
}: {
  methods: LoginMethods;
  onChanged: () => void;
}) {
  const { pending, error, run } = useSubmit();
  const count = methods.identities.length + (methods.hasPassword ? 1 : 0);
  const shown = socialProviders.filter(
    (provider) =>
      methods.available.includes(provider) ||
      methods.identities.some((item) => item.provider === provider),
  );

  const unlink = async (provider: (typeof socialProviders)[number]) => {
    const result = await run(() => unlinkProvider(provider));
    if (result.ok) onChanged();
  };

  return (
    <section className="settings-card" aria-labelledby="methods-title">
      <h2 id="methods-title">로그인 방법</h2>
      <FormAlert error={error} />
      <ul className="method-list">
        <li className="method-row">
          <KeyRound aria-hidden="true" />
          <div>
            <strong>이메일·비밀번호</strong>
            <span>{methods.hasPassword ? methods.email : '사용하지 않음'}</span>
          </div>
        </li>
        {shown.map((provider) => {
          const identity = methods.identities.find((item) => item.provider === provider);
          return (
            <li key={provider} className="method-row">
              <span className={`provider-dot ${provider}`} aria-hidden="true" />
              <div>
                <strong>{providerLabel[provider]}</strong>
                <span>{identity ? `${date(identity.linkedAt)} 연결` : '연결 안 됨'}</span>
              </div>
              {identity ? (
                <Button
                  variant="secondary"
                  disabled={pending || count <= 1}
                  onClick={() => unlink(provider)}
                >
                  해제
                </Button>
              ) : (
                <a className="method-link" href={socialLinkUrl(provider)}>
                  연결하기
                </a>
              )}
            </li>
          );
        })}
      </ul>
      {count <= 1 && <p className="settings-note">로그인 방법이 하나뿐이라 해제할 수 없어요.</p>}
    </section>
  );
}
