import { formatMoney, qty, type AccountCorporateAction } from '@pass/api-client';

const day = (iso: string) => {
  const [, month, date] = iso.split('-').map(Number);
  return `${month}월 ${date}일`;
};

/** One line of 배당·분할 in plain words: what happened, the amount on the right, the detail under it. */
export function rightsText(entry: AccountCorporateAction) {
  const money = (value: string | null) => formatMoney(value, entry.currency);
  if (entry.actionType !== 'CASH_DIVIDEND') {
    const kind = entry.actionType === 'SPLIT' ? '주식분할' : '주식병합';
    const cash =
      Number(entry.fractionCash ?? 0) > 0 ? ` · 1주 미만 ${money(entry.fractionCash)} 입금` : '';
    return {
      title: `${kind} 반영`,
      value: `${qty(entry.quantityBefore)}주 → ${qty(entry.quantityAfter ?? '0')}주`,
      detail: `평균단가 ${money(entry.averagePriceAfter)}${cash}`,
      done: true,
    };
  }
  const per = `주당 ${money(entry.cashPerShare)} × ${qty(entry.quantityBefore)}주`;
  if (entry.status === 'PAID')
    return {
      title: '배당금 입금',
      value: formatMoney(entry.netAmount, entry.currency, true),
      detail: `${per} · 세금 ${money(entry.taxAmount)} 원천징수`,
      done: true,
    };
  if (entry.status === 'SKIPPED')
    return {
      title: '배당 지급 안 됨',
      value: money(entry.netAmount),
      detail: '지급 전에 계좌가 닫혔어요',
      done: false,
    };
  return {
    title: '배당 받을 권리',
    value: `${money(entry.netAmount)} 예정`,
    detail: `${per} · ${entry.payDate ? `${day(entry.payDate)} 입금 예정` : '지급일이 정해지면 입금돼요'}`,
    done: false,
  };
}
