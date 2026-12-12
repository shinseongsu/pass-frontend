"""Web page frame (1440 main + right column, 390 breakpoint in one column) and small text helpers shared by
web and app screens."""
from .base import FONT, T, col, inst, layout, row, stack, text
from .components_nav import WEB_MENU
from .icons import icon

PAGE = 'page-web'
MAIN_W, RIGHT_W = 1120, 360


def web_page(pid, name, active, left, right, x, bottom=None, phone=None):
    top = inst(f'{pid}-top', 'ds-topbar', 1440, 64, values={'Active': active}, wm='fill', name='위쪽 메뉴',
               position='sticky', pin={'top': 0})
    cols = [col(f'{pid}-left', left, 24, name='왼쪽 칸')]
    if right:
        cols.append(col(f'{pid}-right', right, 24, wm='fixed', w=RIGHT_W, name='오른쪽 칸'))
    main = col(f'{pid}-main', [row(f'{pid}-cols', cols, 24, align='start', name='두 칸')], 24, wm='fixed', w=MAIN_W,
               pad=(40, 0, 96, 0), name='본문')
    kids = [top, main] + ([bottom] if bottom else [])
    frame = stack(pid, name, kids, 'column', 0, 0, 'center', w=1440, h=900, wm='fixed', hm='hug',
                  style={'background': T('canvas'), 'minHeight': 900, 'fontFamily': FONT}, page=PAGE, x=x, y=0,
                  pageTransition={'type': 'fade', 'transition': {'type': 'ease', 'duration': 200}})
    over = {f'{pid}-main': {'widthMode': 'fill', 'layout': layout('column', 16, (16, 16, 120, 16))},
            f'{pid}-cols': {'layout': layout('column', 16, 0)},
            f'{pid}-top': {'layout': layout('row', 16, (0, 16), 'center', 'between')},
            f'{pid}-top::ds-topbar-right': {'hidden': True}}
    for key, *_ in WEB_MENU:
        over[f'{pid}-top::ds-topbar-{key.lower()}-label'] = {'hidden': True}
    if right:
        over[f'{pid}-right'] = {'widthMode': 'fill'}
    if bottom:
        over[bottom['id']] = {'hidden': False}
    over.update(phone or {})
    frame['breakpoints'] = [{'id': f'{pid}-phone', 'name': 'Phone', 'width': 390, 'overrides': over}]
    return frame


def title(id, t, right=None, size=20):
    kids = [text(f'{id}-t', t, size, 700, fill=True, lint={'max-lines': 1})]
    if right:
        kids.append(right)
    return row(id, kids, 12, name='판 제목')


def muted(id, t, size=14, **kw):
    return text(id, t, size, 400, 'muted', fill=True, **kw)


def link_text(id, t, target=None, overlay=None, color='primary-text', size=15):
    lk = {'frame': target} if target else {'overlay': overlay}
    return text(id, t, size, 600, color, link=lk, hover={'opacity': 0.7})


def chevron_row(id, title_t, sub, target=None, glyph=None, overlay=None):
    """A pressable line: optional round icon tile, title + small line, chevron at the end."""
    kids = []
    if glyph:
        kids.append(stack(f'{id}-tile', '아이콘 칸', [icon(f'{id}-icon', glyph, 'primary', 20)], 'row', 0, 0,
                          'center', 'center', w=40, h=40, wm='fixed', hm='fixed',
                          style={'background': T('primary-soft'), 'borderRadius': T('radius-pill')}))
    kids.append(col(f'{id}-txt', [text(f'{id}-t', title_t, 16, 600, fill=True),
                                  *([muted(f'{id}-s', sub)] if sub else [])], 2))
    kids.append(icon(f'{id}-go', 'chevron', 'muted', 20))
    lk = {'frame': target} if target else {'overlay': overlay}
    return row(id, kids, 14, name=title_t, link=lk, hover={'opacity': 0.85}, style={'minHeight': 56})


def kv(id, k, v, vcolor='text', strong=False):
    return row(id, [text(f'{id}-k', k, 15, 400, 'secondary', fill=True),
                    text(f'{id}-v', v, 16 if strong else 15, 700 if strong else 500, vcolor, num=True)], 12,
               justify='between')


def signed_runs(t, value_start, amount):
    """Color only the number part of a gain line (red up, indigo down)."""
    if amount == 0:
        return []
    return [{'start': value_start, 'end': len(t), 'color': T('profit' if amount > 0 else 'loss')}]


def gain_line(id, label, amount_text, amount, size=16):
    t = f'{label} {amount_text}'
    return text(id, t, size, 500, 'secondary', num=True, fill=True, textRuns=signed_runs(t, len(label) + 1, amount))
