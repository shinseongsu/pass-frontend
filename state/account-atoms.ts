import { atom } from 'jotai';
import type { AccountError, AccountSnapshot } from '@/lib/account';
import type { EnvironmentId } from '@/lib/environments';

export type AccountState = {
  phase: 'loading' | 'ready' | 'refreshing' | 'error';
  data: AccountSnapshot | null;
  error: AccountError | null;
};
type Action =
  | { type: 'start'; environment: EnvironmentId }
  | { type: 'success'; data: AccountSnapshot }
  | { type: 'error'; error: AccountError };

export const accountAtom = atom<AccountState>({ phase: 'loading', data: null, error: null });
export const accountActionAtom = atom(null, (get, set, action: Action) => {
  const state = get(accountAtom);
  if (action.type === 'start') {
    const data = state.data?.environment === action.environment ? state.data : null;
    set(accountAtom, { phase: data ? 'refreshing' : 'loading', data, error: null });
  } else if (action.type === 'success') {
    set(accountAtom, { phase: 'ready', data: action.data, error: null });
  } else {
    set(accountAtom, { phase: 'error', data: state.data, error: action.error });
  }
});
