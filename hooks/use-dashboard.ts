'use client';

import { useAtom, useAtomValue, useSetAtom } from 'jotai';
import { getEnvironment } from '@/lib/environments';
import { accountAtom } from '@/state/account-atoms';
import {
  environmentAtom,
  hydratedAtom,
  refreshAtom,
  queryAtom,
  filterAtom,
  mobileMenuAtom,
  helpAtom,
  selectEnvironmentAtom,
} from '@/state/ui-atoms';

export function useDashboard() {
  const environment = useAtomValue(environmentAtom);
  const hydrated = useAtomValue(hydratedAtom);
  const state = useAtomValue(accountAtom);
  const selected = getEnvironment(environment)!;
  const [query, setQuery] = useAtom(queryAtom);
  const [filter, setFilter] = useAtom(filterAtom);
  const [mobileMenu, setMobileMenu] = useAtom(mobileMenuAtom);
  const [help, setHelp] = useAtom(helpAtom);
  const setVersion = useSetAtom(refreshAtom);
  const selectEnvironment = useSetAtom(selectEnvironmentAtom);
  const data = state.data?.environment === environment ? state.data : null;
  const busy = !hydrated || state.phase === 'loading' || state.phase === 'refreshing';
  const holdings = data?.holdings ?? [];
  const visible = holdings.filter(
    (item) =>
      `${item.name} ${item.symbol}`.toLocaleLowerCase().includes(query.toLocaleLowerCase()) &&
      (filter === 'all' ||
        (filter === 'profit' ? Number(item.profit) > 0 : Number(item.profit) < 0)),
  );
  return {
    environment,
    selected,
    state,
    data,
    busy,
    holdings,
    visible,
    summary: data?.summary,
    query,
    setQuery,
    filter,
    setFilter,
    mobileMenu,
    setMobileMenu,
    help,
    setHelp,
    setVersion,
    selectEnvironment,
  };
}
