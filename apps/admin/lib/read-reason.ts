import { atom } from 'jotai';

/**
 * 조회 사유 (02 6.3.1): typed once per customer inquiry and sent with every member, account, order and ledger lookup,
 * where it goes into that lookup's audit line. Memory only: a reload asks again, nothing is stored in the browser.
 */
export const readReasonAtom = atom('');
