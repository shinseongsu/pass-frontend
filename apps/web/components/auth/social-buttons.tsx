'use client';
import { useEffect, useState } from 'react';
import {
  fetchProviders,
  providerLabel,
  socialLoginUrl,
  type SocialProvider,
} from '@pass/api-client';

/** One button per provider the server has switched on. Each is a plain link: the server redirects onward. */
export function SocialButtons({ next = '/' }: { next?: string }) {
  const [providers, setProviders] = useState<SocialProvider[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    void fetchProviders({ signal: controller.signal }).then((result) => {
      if (result.ok) setProviders(result.data.map((item) => item.provider));
    });
    return () => controller.abort();
  }, []);

  if (providers.length === 0) return null;
  return (
    <div className="social-login">
      <span className="social-divider">또는</span>
      {providers.map((provider) => (
        <a
          key={provider}
          className={`social-button ${provider}`}
          href={socialLoginUrl(provider, next)}
        >
          {providerLabel[provider]}로 계속하기
        </a>
      ))}
    </div>
  );
}
