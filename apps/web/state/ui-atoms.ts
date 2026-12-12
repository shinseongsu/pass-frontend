import { atom } from 'jotai';
import { getEnvironment, type EnvironmentId } from '@pass/api-client';
import { applyEnvironmentAtom, environmentAtom, hydratedAtom } from '@pass/state';

export {
  environmentAtom,
  hydratedAtom,
  refreshAtom,
  queryAtom,
  filterAtom,
} from '@pass/state';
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
  if (!set(applyEnvironmentAtom, value)) return;
  try {
    localStorage.setItem(storageKey, value);
  } catch {
    /* Session remains usable. */
  }
});
