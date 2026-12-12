import type { Metadata } from 'next';
import { SocialSignUp } from '@/components/auth/social-signup';

export const metadata: Metadata = { title: 'pass · 가입 마무리' };
type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function Page({ searchParams }: Props) {
  const { next } = await searchParams;
  return <SocialSignUp next={typeof next === 'string' ? next : undefined} />;
}
