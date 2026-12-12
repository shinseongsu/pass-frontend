import type { Metadata } from 'next';
import { SignUpForm } from '@/components/auth/signup-form';

export const metadata: Metadata = { title: 'pass · 회원가입' };

export default function Page() {
  return <SignUpForm />;
}
