export const formatMoney = (value: string | null | undefined, currency: string, signed = false) => {
  if (value == null || value === '' || !Number.isFinite(Number(value))) return '—';
  return new Intl.NumberFormat('ko-KR', {
    style: 'currency',
    currency,
    maximumFractionDigits: currency === 'USD' ? 2 : 0,
    signDisplay: signed ? 'exceptZero' : 'auto',
  }).format(Number(value));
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
