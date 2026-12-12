import { atom } from 'jotai';
import { getEnvironment, type EnvironmentId } from '@pass/api-client';
import { holdingIdAtom, holdingSheetAtom } from './holding-atoms';

// Every client starts in domestic paper trading and never falls back to live.
export const environmentAtom = atom<EnvironmentId>('kr-demo');
export const hydratedAtom = atom(false);
export const refreshAtom = atom(0);
export const queryAtom = atom('');
export const filterAtom = atom('all');

/** Switches environment and clears per-account selections. False when invalid. */
export const applyEnvironmentAtom = atom(null, (_get, set, value: EnvironmentId) => {
  const environment = getEnvironment(value);
  if (!environment) return false;
  set(environmentAtom, environment.id);
  set(queryAtom, '');
  set(filterAtom, 'all');
  set(holdingIdAtom, null);
  set(holdingSheetAtom, false);
  return true;
});
