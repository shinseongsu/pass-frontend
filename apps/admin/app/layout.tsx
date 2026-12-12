import type { Metadata } from 'next';
import '@fontsource-variable/noto-sans-kr';
import '@/styles/global.css';

export const metadata: Metadata = {
  title: 'pass · 관리자',
  applicationName: 'pass 관리자',
  description: '긴급 조치, 한도, 주문 운영 등 pass 서버를 운영하는 관리자 화면',
  robots: { index: false, follow: false },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
