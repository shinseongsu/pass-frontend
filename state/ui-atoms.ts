import { atom } from 'jotai';
import { getEnvironment, type EnvironmentId } from '@/lib/environments';
import { holdingIdAtom, holdingSheetAtom } from './holding-atoms';
import { overlay } from 'overlay-kit';

export const environmentAtom = atom<EnvironmentId>('kr-demo');
export const hydratedAtom = atom(false);
export const refreshAtom = atom(0);
export const queryAtom = atom('');
export const filterAtom = atom('all');
export const mobileMenuAtom = atom(false);
export const helpAtom = atom(false);
const storageKey = 'kis.investment-environment';

export const hydrateEnvironmentAtom = atom(null, (_get, set) => {
  let preference: EnvironmentId = 'kr-demo';
  try {
    preference = getEnvironment(localStorage.getItem(storageKey))?.id ?? 'kr-demo';
  } catch {
    /* In-memory paper mode works if storage is unavailable. */
  }
  set(environmentAtom, preference);
  set(hydratedAtom, true);
});

export const selectEnvironmentAtom = atom(null, (_get, set, value: EnvironmentId) => {
  const environment = getEnvironment(value);
  if (!environment) return;
  set(environmentAtom, environment.id);
  set(queryAtom, '');
  set(filterAtom, 'all');
  set(holdingIdAtom, null);
  set(holdingSheetAtom, false);
  overlay.unmountAll();
  try {
    localStorage.setItem(storageKey, environment.id);
  } catch {
    /* Session remains usable. */
  }
});
