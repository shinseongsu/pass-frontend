import type { Metadata } from 'next';
import { SessionGate } from '@/components/auth/session-gate';
import { SettingsView } from '@/components/settings/settings-view';

export const metadata: Metadata = { title: 'pass · 내 정보' };
type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };
const first = (value: string | string[] | undefined) =>
  typeof value === 'string' ? value : undefined;

export default async function Page({ searchParams }: Props) {
  const query = await searchParams;
  return (
    <SessionGate>
      <SettingsView linked={first(query.linked)} error={first(query.error)} />
    </SessionGate>
  );
}
