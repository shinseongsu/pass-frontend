'use client';
import { ArrowDownRight, ArrowUpRight, Layers } from 'lucide-react';
import { useDashboard } from '@/hooks/use-dashboard';

export function PortfolioFilters() {
  const { holdings, data, filter, setFilter } = useDashboard();
  const entries = [
    { id: 'all', label: '전체 종목', count: holdings.length, icon: <Layers /> },
    {
      id: 'profit',
      label: '수익 중',
      count: holdings.filter((item) => Number(item.profit) > 0).length,
      icon: <ArrowUpRight />,
    },
    {
      id: 'loss',
      label: '손실 중',
      count: holdings.filter((item) => Number(item.profit) < 0).length,
      icon: <ArrowDownRight />,
    },
  ];
  return (
    <div className="portfolio-filters" role="group" aria-label="보유 현황 필터">
      {entries.map((item) => (
        <button
          key={item.id}
          aria-pressed={filter === item.id}
          disabled={!data}
          className={filter === item.id ? 'active' : ''}
          onClick={() => setFilter(item.id)}
        >
          {item.icon}
          <span>{item.label}</span>
          <strong>{data ? item.count : '—'}</strong>
        </button>
      ))}
    </div>
  );
}
