"""More made-up examples: daily closes (DailyClose.totalAssets), search hits, coins and notifications."""
from . import data as D

# 장 마감 기록 for the last month (oldest first). The last close is PREV_TOTAL; today adds the live TOTAL.
CLOSES = [10_000_000, 10_012_000, 9_968_000, 9_941_000, 10_020_000, 10_085_000, 10_061_000, 10_132_000, 10_098_000,
          10_176_000, 10_214_000, 10_190_000, 10_262_000, 10_301_000, 10_248_000, 10_329_000, 10_377_000,
          10_352_000, 10_418_800, D.PREV_TOTAL]
TREND = CLOSES + [D.TOTAL]
DAY_NAMES = ['12월 11일(목)', '12월 10일(수)', '12월 9일(화)', '12월 8일(월)', '12월 5일(금)']


def days():
    """(date, total, change from the day before), newest first."""
    out = []
    for i, name in enumerate(DAY_NAMES):
        total, before = CLOSES[-1 - i], CLOSES[-2 - i]
        out.append((name, total, total - before))
    return out


# name, symbol, market, owned
SEARCH_HITS = [('삼성전자', '005930', '코스피', '보유 40주'), ('삼성SDI', '006400', '코스피', ''),
               ('삼성바이오로직스', '207940', '코스피', ''), ('삼성전기', '009150', '코스피', ''),
               ('KODEX 삼성그룹', '102780', 'ETF', '')]
RECENT = [('삼성전자', '005930', 71_200, 1.57), ('SK하이닉스', '000660', 196_500, 2.08), ('NAVER', '035420', 201_500, -0.98)]

NOTIFICATIONS = [  # GET /api/v1/notifications message 그대로 (서버가 만든 문장)
    ('11:15', 'NAVER 2주 매도 체결 (201,000원)'),
    ('10:03', 'KODEX 200 30주 매수 주문 거부 · 1회 주문 금액 초과'),
    ('09:12', '삼성전자 5주 매수 체결 (71,100원)'),
]

# Coin account (crypto-virtual, KRW). symbol, name, price, change %, quantity held
COIN_OPENING = 10_000_000
COIN_CASH = 6_812_000
COINS = [('KRW-BTC', '비트코인', 142_350_000, 1.24, 0.015), ('KRW-ETH', '이더리움', 5_120_000, -0.62, 0.21),
         ('KRW-XRP', '엑스알피', 3_410, 2.85, 300), ('KRW-SOL', '솔라나', 286_400, -1.12, 0)]


def coin_rows():
    return [dict(symbol=s, name=n, price=p, chg=c, qty=q, valuation=round(p * q)) for s, n, p, c, q in COINS]


COIN_VALUATION = sum(c['valuation'] for c in coin_rows())
COIN_TOTAL = COIN_CASH + COIN_VALUATION


def composition():
    """StackBar parts for the home: 주문 가능 금액 first (grey), then each holding with its face color."""
    parts = [('cash', '주문 가능 금액', D.CASH, 'line-strong')]
    parts += [(h['symbol'], h['name'], h['valuation'], f"mark-{D.mark_tone(h['symbol'])}") for h in D.holding_rows()]
    return parts
