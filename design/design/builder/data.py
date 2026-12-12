"""Made-up example data shaped like the real API answers (api-client: VirtualBalance, VirtualOrder, MarketQuote).

Numbers add up: 총자산 = 주문 가능 금액 + 보유 평가금. Rates follow VirtualTerms (commissionRate "0.00015",
sellTaxRate "0.0020"), the risk limit maxOrderAmountKrw "1000000" and market-order-buffer-pct 5.
"""
import re

OPENING = 10_000_000
CASH = 1_640_000
COMMISSION = 0.00015
ORDER_LIMIT = 1_000_000
BUFFER = 0.05

# symbol, name, exchange label, qty, average price, current price, change rate %
HOLDINGS = [
    ('005930', '삼성전자', '코스피', 40, 66_850, 71_200, 1.57),
    ('000660', 'SK하이닉스', '코스피', 10, 182_400, 196_500, 2.08),
    ('035420', 'NAVER', '코스피', 12, 214_000, 201_500, -0.98),
    ('069500', 'KODEX 200', 'ETF', 46, 34_200, 35_050, 0.43),
]
PREV_TOTAL = 10_446_400  # 직전 장 마감 기록(DailyClose.totalAssets)


def mark_tone(symbol):
    """Same as tokens markColor: (hash * 19 + code) >>> 0, mixed with hash >>> 10, into markPalette (1-based)."""
    h = 0
    for c in symbol:
        h = (h * 19 + ord(c)) & 0xFFFFFFFF
    return ((h ^ (h >> 10)) % 8) + 1


def mark_initial(name):
    clean = re.sub(r'[^A-Za-z가-힣]', '', name.replace('KRW-', ''))
    return (clean[:1] or name[:1] or '?').upper()


def won(n, sign=False):
    s = f'{abs(round(n)):,}원'
    if sign:
        return ('+' if n > 0 else '−' if n < 0 else '') + s
    return ('−' if n < 0 else '') + s


def pct(r, sign=True):
    s = f'{abs(r):.2f}%'
    return (('+' if r > 0 else '−' if r < 0 else '') + s) if sign else s


def holding_rows():
    rows = []
    for sym, name, ex, q, avg, cur, chg in HOLDINGS:
        val, cost = q * cur, q * avg
        rows.append(dict(symbol=sym, name=name, ex=ex, qty=q, avg=avg, cur=cur, chg=chg, valuation=val,
                         profit=val - cost, rate=(val - cost) / cost * 100))
    return rows


VALUATION = sum(h['valuation'] for h in holding_rows())
TOTAL = CASH + VALUATION
TOTAL_GAIN = TOTAL - OPENING
TODAY_GAIN = TOTAL - PREV_TOTAL

STOCK = dict(symbol='005930', name='삼성전자', ex='코스피', price=71_200, prev=70_100, open=70_400, high=71_500,
             low=70_200, volume='12,384,201', tick=100, limit_rate=30)
TICKS = [-1, 0, 1]
QTYS = [1, 5, 12, 14]


def price_at(tick):
    return STOCK['price'] + tick * STOCK['tick']


def fee(amount):
    return round(amount * COMMISSION)


def order_numbers(tick, qty):
    amount = price_at(tick) * qty
    f = fee(amount)
    return dict(price=price_at(tick), amount=amount, fee=f, left=CASH - amount - f, share=amount / CASH * 100)


def max_qty(tick):
    per = price_at(tick) * (1 + COMMISSION)
    return int(min(CASH, ORDER_LIMIT) // per)


assert all(max_qty(t) == 14 for t in TICKS), 'quantity chips assume 최대 14주'
assert all((order_numbers(t, 12)['share'] >= 50) and (order_numbers(t, 5)['share'] < 50) for t in TICKS)

# VirtualOrder examples (status → 화면 글자는 copy 사전과 같음)
ORDERS = [
    dict(time='14:02', name='SK하이닉스', side='BUY', kind='지정가', qty=3, price=194_000, status='ACCEPTED', filled=0),
    dict(time='13:41', name='삼성전자', side='BUY', kind='지정가', qty=12, price=71_100, status='PARTIALLY_FILLED',
         filled=5),
    dict(time='11:15', name='NAVER', side='SELL', kind='시장가', qty=2, price=None, status='FILLED', filled=2,
         fill_price=201_000),
    dict(time='10:03', name='KODEX 200', side='BUY', kind='지정가', qty=30, price=35_000, status='REJECTED', filled=0,
         reason='한 번에 100만 원까지 주문할 수 있어요', next='수량을 28주 이하로 줄여 다시 주문해 주세요'),
    dict(time='어제 15:30', name='SK하이닉스', side='BUY', kind='지정가', qty=2, price=180_000, status='CANCELED',
         filled=0, reason='장이 끝나 자동으로 취소됐어요', next='다음 장에 다시 주문해 주세요'),
]
STATUS_TEXT = {'ACCEPTED': '기다리는 중', 'PARTIALLY_FILLED': '일부 체결', 'FILLED': '체결',
               'CANCELED': '취소됨', 'REJECTED': '거부됨', 'UNKNOWN': '확인 중'}
STATUS_VARIANT = {'ACCEPTED': 'Accepted', 'PARTIALLY_FILLED': 'Partial', 'FILLED': 'Filled',
                  'CANCELED': 'Canceled', 'REJECTED': 'Rejected', 'UNKNOWN': 'Checking'}
