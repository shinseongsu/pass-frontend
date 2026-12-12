"""Documentation boards (cover, design system, captions) and screen frames."""
from .base import FONT, T, col, stack, text
from .icons import icon

APP_W, APP_H = 390, 844
WEB_W = 1440


def board(id, name, page, x, y, w, children, gap=24, pad=40, **kw):
    return stack(id, name, children, 'column', gap, pad, w=w, h=400, wm='fixed', hm='hug',
                 style={'background': T('surface'), 'borderRadius': T('radius-sheet'), 'fontFamily': FONT},
                 page=page, x=x, y=y, **kw)


def h1(id, t):
    return text(id, t, 36, 700, fill=True, style={'lineHeight': 1.25})


def h2(id, t):
    return text(id, t, 22, 700, fill=True, style={'lineHeight': 1.4})


def para(id, t, color='secondary', size=15):
    return text(id, t, size, 400, color, fill=True, style={'lineHeight': 1.7})


def kicker(id, t):
    return text(id, t, 13, 600, 'muted')


def app_screen(id, name, page, x, y, children, bg='canvas', **kw):
    """A phone page (390 wide). Height hugs the content, at least one phone screen tall."""
    return stack(id, name, children, 'column', 0, 0, w=APP_W, h=APP_H, wm='fixed', hm='hug',
                 style={'background': T(bg), 'minHeight': APP_H, 'fontFamily': FONT, 'borderRadius': 24,
                        'border': f"1px solid {T('line')}"}, page=page, x=x, y=y,
                 pageTransition={'type': 'fade', 'transition': {'type': 'ease', 'duration': 200}}, **kw)


def app_body(id, children, gap=16, pad=(8, 16, 120, 16)):
    return col(id, children, gap, pad=pad, name='내용')


def app_header(id, title, back=None, right=None):
    kids = []
    if back:
        kids.append(icon(f'{id}-back', 'back', 'text', 24, link={'frame': back}))
    if title:
        kids.append(text(f'{id}-title', title, 18 if back else 24, 700, fill=True, lint={'max-lines': 1}))
    if right:
        kids.append(right)
    return stack(id, '머리', kids, 'row', 12, (12, 16), 'center', w=APP_W, h=60, wm='fill')


def caption_board(id, page, x, y, title, why, screen, w=470):
    """A state example: title, one or two lines of why, then the phone piece."""
    return board(id, title, page, x, y, w, [h2(f'{id}-title', title), para(f'{id}-why', why, size=14), screen],
                 gap=12, pad=32)


def phone_piece(id, children, gap=16):
    return col(id, children, gap, pad=(16, 16), name='휴대폰 화면 일부',
               style={'background': T('canvas'), 'borderRadius': T('radius-sheet')})
