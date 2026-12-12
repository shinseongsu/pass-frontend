"""Screen pieces shared by web and app: faces, list rows, the total-assets hero and the composition panel."""
from . import data as D
from . import data_series as S
from .base import card, col, ellipse_dot, inst, row, text
from .charts import chart_image, stack_bar, trend_line
from .components_c import tone
from .web_shell import gain_line, muted, title


def face(id, name, symbol, size='Medium'):
    px = {'Small': 32, 'Medium': 40, 'Large': 48}[size]
    return inst(id, 'ds-mark', px, px, {'ds-mark-letter': {'text': D.mark_initial(name)}},
                {'Tone': tone(D.mark_tone(symbol)), 'Size': size}, name=f'얼굴 · {name}')


def face_over(name, symbol):
    """Overrides for the face inside a ds-row."""
    return {'ds-row-mark': {'values': {'Tone': tone(D.mark_tone(symbol))}},
            'ds-row-mark::ds-mark-letter': {'text': D.mark_initial(name)}}


def list_row(id, name, symbol, sub, value=None, rate=None, trend='Flat', link=None, w=400):
    o = {'ds-row-name': {'text': name}, 'ds-row-sub': {'text': sub}, **face_over(name, symbol)}
    if value is None:
        o['ds-row-right'] = {'hidden': True}
    else:
        o['ds-row-value'] = {'text': value}
        o['ds-row-rate'] = {'text': rate} if rate else {'hidden': True}
    return inst(id, 'ds-row', w, 72, o, {'Trend': trend}, wm='fill', name=name,
                **({'link': {'frame': link}} if link else {}))


def holding_row(id, h, link):
    rate = f"{D.won(h['profit'], True)} ({D.pct(h['rate'])})"
    return list_row(id, h['name'], h['symbol'], f"{h['qty']}주 · 평균 {D.won(h['avg'])}", D.won(h['valuation']), rate,
                    'Up' if h['profit'] > 0 else 'Down', link)


def holdings_panel(id, link, pad=24):
    rows = D.holding_rows()
    return card(id, [title(f'{id}-h', f'보유 종목 {len(rows)}'),
                     col(f'{id}-list', [holding_row(f"{id}-{h['symbol']}", h, link) for h in rows], 0)], 8, pad=pad,
                name='보유 종목')


def hero(id, label, value, lines, size=44):
    return col(id, [text(f'{id}-label', label, 16, 500, 'secondary'),
                    text(f'{id}-value', value, size, 700, num=True, style={'lineHeight': 1.2, 'letterSpacing': '-0.02em'}),
                    col(f'{id}-lines', lines, 4)], 8, name='큰 숫자')


def total_hero(id, trend=True, size=44):
    lines = [gain_line(f'{id}-start', '시작 금액보다',
                       f'{D.won(D.TOTAL_GAIN, True)} ({D.pct(D.TOTAL_GAIN / D.OPENING * 100)})', D.TOTAL_GAIN),
             gain_line(f'{id}-today', '오늘', f'{D.won(D.TODAY_GAIN, True)} ({D.pct(D.TODAY_GAIN / D.PREV_TOTAL * 100)})',
                       D.TODAY_GAIN)]
    kids = [hero(f'{id}-hero', '총자산 · 연습용 가상 돈', D.won(D.TOTAL), lines, size)]
    if trend:
        kids += [chart_image(f'{id}-trend', trend_line(), 72, '최근 한 달 총자산 선 (장 마감 기준)'),
                 muted(f'{id}-trend-n', '최근 한 달 · 장 마감 기록으로 그려요', 13)]
    return card(id, kids, 16, pad=28, name='총자산')


def legend_row(id, label, amount, share, color):
    return row(id, [ellipse_dot(f'{id}-dot', 10, color),
                    text(f'{id}-l', label, 15, 500, fill=True, lint={'max-lines': 1}),
                    text(f'{id}-p', f'{share:.0f}%', 15, 500, 'muted', num=True, style={'width': 48}, align='right'),
                    text(f'{id}-v', D.won(amount), 15, 600, num=True, style={'width': 120}, align='right')], 12,
               style={'minHeight': 36})


def composition_panel(id):
    parts = S.composition()
    total = sum(p[2] for p in parts)
    bar = inst(f'{id}-bar', 'ds-stackbar', 640, 12, {'ds-stackbar-img': {'src': stack_bar(parts)}}, wm='fill',
               name='구성 막대')
    rows = [legend_row(f'{id}-{key}', label, value, value / total * 100, color) for key, label, value, color in parts]
    return card(id, [title(f'{id}-h', '내 돈 구성'), bar, col(f'{id}-legend', rows, 4)], 16, name='내 돈 구성')


def order_mini(id, o, link):
    """A waiting order in one line: status tile, name, side · price · qty, time."""
    word = '매수' if o['side'] == 'BUY' else '매도'
    left = 'Partial' if o['status'] == 'PARTIALLY_FILLED' else 'Waiting'
    sub = f"{word} · {D.won(o['price'])} · {o['qty']}주"
    if o['filled']:
        sub += f" 중 {o['filled']}주 체결"
    return row(id, [inst(f'{id}-tile', 'ds-status-icon', 40, 40, values={'Status': left}),
                    col(f'{id}-txt', [text(f'{id}-n', o['name'], 16, 600, fill=True), muted(f'{id}-s', sub, num=True)],
                        2)], 14, link={'frame': link}, style={'minHeight': 64}, name=o['name'])


def waiting_panel(id, link):
    waiting = [o for o in D.ORDERS if o['status'] in ('ACCEPTED', 'PARTIALLY_FILLED')]
    head = row(f'{id}-h', [text(f'{id}-h-t', f'기다리는 주문 {len(waiting)}건', 18, 700, fill=True),
                           text(f'{id}-h-go', '주문 내역 ›', 15, 600, 'primary-text')], 12, link={'frame': link})
    return card(id, [head, *[order_mini(f'{id}-{i}', o, link) for i, o in enumerate(waiting)]], 8, name='기다리는 주문')


def market_line(id, t='국내 장 중 · 15:30 마감'):
    return row(id, [ellipse_dot(f'{id}-dot', 8, 'primary'), text(f'{id}-t', t, 14, 500, 'secondary')], 8, wm='hug',
               name='장 상태')

