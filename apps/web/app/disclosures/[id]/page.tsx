import type { Metadata } from 'next';
import { SessionGate } from '@/components/auth/session-gate';
import { DisclosureView } from '@/components/disclosures/disclosure-view';

export const metadata: Metadata = { title: 'pass · 공시' };

/** One disclosure: `/disclosures/DART:20261214000004`. */
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <SessionGate>
      <DisclosureView docId={decodeURIComponent(id)} />
    </SessionGate>
  );
}
