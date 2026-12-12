"""주문 내역 rows: status icon tile, name, 매수/매도 badge + order facts, state · time, small cancel button."""
from . import data as D
from .base import col, inst, row, text
from .web_shell import muted

TILE = {'ACCEPTED': 'Waiting', 'PARTIALLY_FILLED': 'Partial', 'FILLED': 'Filled', 'CANCELED': 'Canceled',
        'REJECTED': 'Rejected', 'UNKNOWN': 'Checking'}


def side_badge(id, side):
    buy = side == 'BUY'
    return inst(id, 'ds-badge', 44, 24, {'ds-badge-label': {'text': '매수' if buy else '매도'}},
                {'Variant': 'Buy' if buy else 'Sell'}, name='매수/매도')


def facts(o):
    price = f"{o['kind']} {D.won(o['price'])}" if o['price'] else '시장가'
    t = f"{price} · {o['qty']}주"
    if o['status'] == 'PARTIALLY_FILLED':
        t += f" 중 {o['filled']}주 체결"
    if o['status'] == 'FILLED' and o.get('fill_price'):
        t += f" · {D.won(o['fill_price'])}에 체결"
    return t


def order_line(id, o, show_cancel=True):
    left = [text(f'{id}-name', o['name'], 16, 600, fill=True),
            row(f'{id}-facts', [side_badge(f'{id}-side', o['side']),
                                text(f'{id}-desc', facts(o), 14, 400, 'secondary', num=True, fill=True)], 8)]
    if o.get('reason'):
        left.append(text(f'{id}-why', f"{o['reason']} · {o['next']}", 14, 500, 'warning', fill=True))
    state = text(f'{id}-state', D.STATUS_TEXT[o['status']], 15, 600,
                 'primary-text' if o['status'] in ('ACCEPTED', 'PARTIALLY_FILLED') else 'secondary', align='right')
    right = [state, muted(f'{id}-time', o['time'], 13, num=True, align='right', widthMode='hug')]
    if show_cancel and o['status'] in ('ACCEPTED', 'PARTIALLY_FILLED'):
        right.append(inst(f'{id}-cancel', 'ds-button', 64, 44, {'ds-button-label': {'text': '취소'}},
                          {'Variant': 'Secondary', 'Size': 'Small'}, name='취소'))
    return row(id, [inst(f'{id}-tile', 'ds-status-icon', 40, 40, values={'Status': TILE[o['status']]}),
                    col(f'{id}-l', left, 6), col(f'{id}-r', right, 6, wm='hug', align='end')], 14, align='start',
               name=o['name'], style={'paddingTop': 14, 'paddingBottom': 14})


def orders_list(id, orders, show_cancel=True):
    return [order_line(f'{id}-{i}', o, show_cancel) for i, o in enumerate(orders)]
