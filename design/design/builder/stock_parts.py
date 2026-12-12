"""Pieces of the 종목 screen shared by web and app: price head, today's range, my holding, folded details."""
from . import data as D
from .base import card, col, row, text
from .charts import chart_image, range_bar
from .parts import face, hero
from .web_shell import chevron_row, gain_line, kv, link_text, muted, title

S = D.STOCK
CHANGE = S['price'] - S['prev']


def price_head(id, status='장 중 · 15:30 마감 · 14:05:12 기준', size=44):
    who = row(f'{id}-who', [face(f'{id}-face', S['name'], S['symbol'], 'Large'),
                            col(f'{id}-names', [text(f'{id}-name', S['name'], 22, 700),
                                                muted(f'{id}-code', f"{S['symbol']} · {S['ex']}", num=True)], 0)], 14)
    chg = gain_line(f'{id}-chg', '어제보다', f"{D.won(CHANGE, True)} ({D.pct(CHANGE / S['prev'] * 100)})", CHANGE)
    price = col(f'{id}-price', [
        text(f'{id}-value', D.won(S['price']), size, 700, num=True, style={'lineHeight': 1.2, 'letterSpacing': '-0.02em'}),
        chg, muted(f'{id}-status', status, 13, num=True)], 6)
    return col(id, [who, price], 20, name='가격')


def range_panel(id, w=640):
    """오늘 가격 범위 from the quote (저가–고가, 시가, 전일가). No price-history chart until an API exists."""
    ends = row(f'{id}-ends', [
        col(f'{id}-low', [muted(f'{id}-low-l', '저가', 13), text(f'{id}-low-v', D.won(S['low']), 15, 600, num=True)], 0,
            wm='hug'),
        col(f'{id}-high', [muted(f'{id}-high-l', '고가', 13, align='right'),
                           text(f'{id}-high-v', D.won(S['high']), 15, 600, num=True, align='right')], 0, wm='hug',
            align='end')], 12, justify='between')
    bar = chart_image(f'{id}-bar', range_bar(S['low'], S['high'], S['price'], w), 20,
                      f"오늘 가격 범위, 저가 {D.won(S['low'])}에서 고가 {D.won(S['high'])} 사이 지금 {D.won(S['price'])}",
                      w, fit='contain')
    facts = row(f'{id}-facts', [kv(f'{id}-open', '시가', D.won(S['open'])), kv(f'{id}-prev', '전일가', D.won(S['prev']))],
                32)
    return card(id, [title(f'{id}-h', '오늘 가격 범위', size=18), bar, ends, facts], 14, name='오늘 가격 범위')


def my_holding(id):
    h = D.holding_rows()[0]
    lines = [gain_line(f'{id}-gain', '수익', f"{D.won(h['profit'], True)} ({D.pct(h['rate'])})", h['profit']),
             muted(f'{id}-avg', f"평균 매수가 {D.won(h['avg'])} · 매도 가능 {h['qty']}주", num=True)]
    return card(id, [title(f'{id}-h', '내 보유', size=18),
                     hero(f'{id}-hero', f"{h['qty']}주 · 평가금", D.won(h['valuation']), lines, 28)], 12, name='내 보유')


DETAILS = [('거래량', S['volume'] + '주'), ('가격 제한', f"어제 가격의 ±{S['limit_rate']}%"),
           ('호가 단위', f"{S['tick']}원 (이 가격대)"), ('출처', '한국투자증권 시세')]


def detail_rows(id):
    return [kv(f'{id}-{i}', k, v) for i, (k, v) in enumerate(DETAILS)]


def details_fold(id, overlay=None):
    """자세히, folded: one line that opens the details (web: below it, app: a bottom sheet)."""
    return card(id, [chevron_row(f'{id}-row', '자세히', '거래량 · 가격 제한 · 호가 단위', overlay=overlay or 'ov-stock-detail')],
                0, pad=(16, 24), name='자세히 (접힘)')


def help_link(id):
    return link_text(id, '지정가·시장가가 뭐예요?', overlay='ov-price-help', size=14)
