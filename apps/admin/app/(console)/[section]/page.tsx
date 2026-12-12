import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SectionView } from '@/components/section-view';
import { findSection, sections } from '@/lib/sections';

type Props = { params: Promise<{ section: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return sections.map((item) => ({ section: item.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const section = findSection((await params).section);
  return { title: section ? `${section.label} · pass 관리자` : 'pass 관리자' };
}
export default async function SectionPage({ params }: Props) {
  const section = findSection((await params).section);
  if (!section) notFound();
  return <SectionView section={section} />;
}
