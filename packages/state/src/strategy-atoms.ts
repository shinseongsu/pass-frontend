import { atom } from 'jotai';

/** Bumped after creating, turning on or off, or deleting a strategy, so the list and the run history are read again. */
export const strategyRefreshAtom = atom(0);
