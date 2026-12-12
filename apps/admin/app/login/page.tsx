import type { Metadata } from 'next';
import { LoginForm } from '@/components/login-form';

export const metadata: Metadata = { title: '운영자 로그인 · pass 관리자' };
type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };
const first = (value: string | string[] | undefined) =>
  typeof value === 'string' ? value : undefined;

export default async function Page({ searchParams }: Props) {
  const query = await searchParams;
  return <LoginForm next={first(query.next)} notice={first(query.notice)} />;
}
