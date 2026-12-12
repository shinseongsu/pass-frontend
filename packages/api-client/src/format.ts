/** Amounts as people read them: `179,500원` (won after the number), `$1,297.48`; unknown is "—", never a guess. */
export const formatMoney = (value: string | null | undefined, currency: string, signed = false) => {
  if (value == null || value === '' || !Number.isFinite(Number(value))) return '—';
  const n = Number(value);
  if (currency === 'KRW') {
    const sign = signed && n > 0 ? '+' : n < 0 ? '-' : '';
    return `${sign}${new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 0 }).format(Math.abs(n))}원`;
  }
  return new Intl.NumberFormat('ko-KR', {
    style: 'currency',
    currency,
    maximumFractionDigits: currency === 'USD' ? 2 : 0,
    signDisplay: signed ? 'exceptZero' : 'auto',
  }).format(n);
};
export const formatRate = (value: string | null | undefined) =>
  value == null ? '—' : `${Number(value) > 0 ? '+' : ''}${Number(value).toFixed(2)}%`;
export const tone = (value: string | null | undefined) =>
  value == null || Number(value) === 0 ? '' : Number(value) > 0 ? 'positive' : 'negative';
export const qty = (value: string) =>
  new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 6 }).format(Number(value));
export const time = (value: string) =>
  new Intl.DateTimeFormat('ko-KR', {
    timeZone: 'Asia/Seoul',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(new Date(value));
