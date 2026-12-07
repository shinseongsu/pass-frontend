import type { Metadata } from 'next';
import '@fontsource-variable/noto-sans-kr';
import '@/styles/global.css';
import { Providers } from './providers';

export const metadata: Metadata = {
  title: 'pass · 계좌 확인',
  applicationName: 'pass',
  description: '국내·미국 주식 계좌와 보유 종목을 확인하는 개인 투자 대시보드',
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
