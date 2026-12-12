import type { Metadata } from 'next';
import { VerifyEmail } from '@/components/auth/verify-email';

export const metadata: Metadata = { title: 'pass · 이메일 확인' };
type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };
const first = (value: string | string[] | undefined) =>
  typeof value === 'string' ? value : undefined;

export default async function Page({ searchParams }: Props) {
  return <VerifyEmail token={first((await searchParams).token) ?? ''} />;
}
