import type { Metadata } from 'next';
import '@fontsource-variable/noto-sans-kr';
import '@/styles/global.css';
import { Providers } from './providers';

export const metadata: Metadata = {
  title: 'pass',
  applicationName: 'pass',
  description: '가상계좌로 국내·미국 주식 투자를 연습하는 서비스',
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
