import { redirect } from 'next/navigation';

/** The virtual account became the home page on 2026-12-10; old links land there. */
export default function Page() {
  redirect('/');
}
