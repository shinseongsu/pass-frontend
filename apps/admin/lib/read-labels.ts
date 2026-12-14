// Plain Korean names for the values customer lookups show (02 6.3.1). Unknown values are shown as they came.
export const memberStatus: Record<string, string> = {
  PENDING_EMAIL: '메일 확인 전',
  ACTIVE: '사용 중',
  LOCKED: '잠김',
  WITHDRAWN: '탈퇴',
};

export const loginMethod: Record<string, string> = {
  PASSWORD: '이메일',
  KAKAO: '카카오',
  GOOGLE: '구글',
  NAVER: '네이버',
  APPLE: '애플',
};

export const loginEvent: Record<string, string> = {
  LOGIN_SUCCEEDED: '로그인',
  LOGIN_FAILED: '로그인 실패',
  ACCOUNT_LOCKED: '잠김',
  NEW_DEVICE_LOGIN: '새 기기',
  NEW_NETWORK_LOGIN: '새 네트워크',
};

export const orderStatus: Record<string, string> = {
  CREATED: '만듦',
  SENDING: '보내는 중',
  ACCEPTED: '접수',
  PARTIALLY_FILLED: '일부 체결',
  FILLED: '체결',
  CANCELED: '취소',
  REJECTED: '거절',
  UNKNOWN: '결과 확인 중',
};

export const ledgerType: Record<string, string> = {
  OPENING_DEPOSIT: '처음 입금',
  BUY_FILL: '매수 체결',
  SELL_FILL: '매도 체결',
  FEE: '수수료',
  TAX: '세금',
  DIVIDEND: '배당',
  SPLIT_ADJUST: '분할',
  RESERVE: '주문 대기',
  RELEASE: '대기 풀림',
  CLOSE: '계좌 닫음',
};

/** Ledger filter groups: what a customer asks about (입출금·체결·수수료·세금·배당·분할). */
export const ledgerGroups = [
  { id: '', label: '전체' },
  { id: 'OPENING_DEPOSIT,CLOSE', label: '입출금' },
  { id: 'BUY_FILL,SELL_FILL', label: '체결' },
  { id: 'FEE,TAX', label: '수수료·세금' },
  { id: 'DIVIDEND,SPLIT_ADJUST', label: '배당·분할' },
  { id: 'RESERVE,RELEASE', label: '주문 대기' },
] as const;

export const marketName: Record<string, string> = { DOMESTIC: '국내', OVERSEAS: '미국', CRYPTO: '코인' };

export const side: Record<string, string> = { BUY: '매수', SELL: '매도' };

/** `2026-12-14` in Seoul, for date inputs. */
export const seoulDay = (offsetDays = 0) =>
  new Date(Date.now() + offsetDays * 86_400_000).toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' });
