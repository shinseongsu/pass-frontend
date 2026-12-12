import type { Metadata } from 'next';
import { ResetPassword } from '@/components/auth/reset-password';

export const metadata: Metadata = { title: 'pass · 비밀번호 재설정' };
type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };
const first = (value: string | string[] | undefined) =>
  typeof value === 'string' ? value : undefined;

export default async function Page({ searchParams }: Props) {
  return <ResetPassword token={first((await searchParams).token) ?? ''} />;
}
