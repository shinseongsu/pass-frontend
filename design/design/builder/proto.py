"""Prototype pieces driven by prototypeVariables: tick (−1·0·+1 호가), mode (0 지정가 · 1 시장가), qty (0·1·5·12·14)."""
from . import data as D
from .base import T, act, on_tap, show_if, stack, text
from .icons import icon

VARIABLES = {'tick': 0, 'mode': 0, 'qty': 0}


def key(k):
    return {-1: 'm1', 0: 'z', 1: 'p1'}[k]


def by_tick(id, make):
    """One child per price step, only the current one visible."""
    kids = [show_if(make(k, f'{id}-{key(k)}'), 'tick', 'eq', k) for k in D.TICKS]
    return stack(id, '호가별', kids, 'column', 0, 0, w=160, h=24)


def by_qty(id, make, qtys=None):
    kids = [show_if(make(q, f'{id}-q{q}'), 'qty', 'eq', q) for q in (qtys or D.QTYS)]
    return stack(id, '수량별', kids, 'column', 0, 0, w=160, h=24)


def numbers_text(id, fmt, size=15, weight=500, color='text', align=None):
    """Text that follows both the price step and the quantity, e.g. 주문 금액."""
    return by_tick(id, lambda k, tid: by_qty(tid, lambda q, qid: text(
        qid, fmt(D.order_numbers(k, q), q), size, weight, color, num=True, align=align)))


def chip(id, label, on, size=15):
    st = {'background': T('primary-soft') if on else T('fill'), 'borderRadius': T('radius-control')}
    return stack(id, label, [text(f'{id}-t', label, size, 700 if on else 500, 'primary-text' if on else 'secondary',
                                  lint={'max-lines': 1})],
                 'row', 0, (0, 14), 'center', 'center', w=80, h=44, wm='fill', hm='fixed', style=st,
                 press={'scale': 0.97})


def choice_chips(id, var, options, extra=None):
    """Each option is two chips: the selected look (shown when var == value) and the tap target (shown otherwise)."""
    kids = []
    for value, label in options:
        kids.append(show_if(chip(f'{id}-{value}-on', label, True), var, 'eq', value))
        off = show_if(chip(f'{id}-{value}-off', label, False), var, 'neq', value)
        kids.append(on_tap(off, act(var, 'set', value), *((extra or {}).get(value, []))))
    return stack(id, '선택', kids, 'row', 8, 0, 'center', w=350, h=44, wm='fill')


def square(id, glyph, action):
    btn = stack(id, glyph, [icon(f'{id}-icon', glyph, 'text', 22)], 'row', 0, 0, 'center', 'center', w=52, h=52,
                wm='fixed', hm='fixed', style={'background': T('surface'), 'borderRadius': T('radius-control'),
                                               'boxShadow': '0 1px 2px #161b220a'}, press={'scale': 0.95})
    return on_tap(btn, action)


def stepper(id, middle):
    """Same look as ds-stepper, with − / + that move the price one tick (prototype variable tick)."""
    return stack(id, '가격 고르기', [square(f'{id}-minus', 'minus', act('tick', 'add', -1, when=('tick', 'gt', -1))),
                                 middle,
                                 square(f'{id}-plus', 'plus', act('tick', 'add', 1, when=('tick', 'lt', 1)))],
                 'row', 8, 8, 'center', 'between', w=358, h=84, wm='fill', hm='fixed',
                 style={'background': T('fill'), 'borderRadius': T('radius-card')})


def pct_of_cash(n):
    return f"{n['share']:.0f}%"
