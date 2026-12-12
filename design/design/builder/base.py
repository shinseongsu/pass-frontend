"""Node helpers shared by every page builder. All sizes are px, colors are token names (see tokens.py)."""
FONT = "'Noto Sans KR Variable', 'Noto Sans KR', 'Apple SD Gothic Neo', sans-serif"
_ids = set()


def uid(i):
    assert i not in _ids, f'duplicate id {i}'
    _ids.add(i)
    return i


def T(name):
    """A token reference for a style value: T('text') -> var(--token-text)."""
    return f'var(--token-{name})'


def guess_width(t, size):
    return round(sum(size * (1.0 if ord(c) > 0x1100 else 0.58) for c in t)) + 2


def text(id, t, size=14, weight=400, color='text', fill=False, num=False, align=None, style=None, **kw):
    st = {'fontSize': size, 'fontWeight': weight, 'color': T(color), 'lineHeight': 1.5, 'fontFamily': FONT}
    if num:
        st['fontVariantNumeric'] = 'tabular-nums'
    if align:
        st['textAlign'] = align
    st.update(style or {})
    n = {'id': uid(id), 'type': 'text', 'name': t[:24], 'x': 0, 'y': 0, 'width': guess_width(t, size),
         'height': round(size * 1.5), 'text': t, 'widthMode': 'fill' if fill else 'hug', 'heightMode': 'hug', 'style': st}
    n.update(kw)
    return n


def _pad(lay, pad):
    if isinstance(pad, (tuple, list)):
        t, r, b, l = pad if len(pad) == 4 else (pad[0], pad[1], pad[0], pad[1])
        lay.update(padding=0, paddingTop=t, paddingRight=r, paddingBottom=b, paddingLeft=l)
    else:
        lay['padding'] = pad
    return lay


def layout(direction='column', gap=0, pad=0, align='start', justify='start'):
    return _pad({'direction': direction, 'gap': gap, 'align': align, 'justify': justify}, pad)


def stack(id, name, children, direction='column', gap=0, pad=0, align='start', justify='start',
          w=320, h=40, wm='hug', hm='hug', style=None, **kw):
    n = {'id': uid(id), 'type': 'frame', 'name': name, 'x': 0, 'y': 0, 'width': w, 'height': h,
         'widthMode': wm, 'heightMode': hm, 'layout': layout(direction, gap, pad, align, justify),
         'style': dict(style or {}), 'children': [c for c in children if c]}
    n.update(kw)
    return n


def row(id, children, gap=8, align='center', justify='start', wm='fill', **kw):
    return stack(id, kw.pop('name', '줄'), children, 'row', gap, kw.pop('pad', 0), align, justify, wm=wm, **kw)


def col(id, children, gap=8, wm='fill', **kw):
    return stack(id, kw.pop('name', '묶음'), children, 'column', gap, kw.pop('pad', 0), kw.pop('align', 'start'),
                 'start', wm=wm, **kw)


def card(id, children, gap=16, pad=24, **kw):
    """A section panel: white, radius 16 (radius.card, as measured on the reference web), no border. Never nested."""
    style = {'background': T('surface'), 'borderRadius': T('radius-card')}
    style.update(kw.pop('style', {}))
    return col(id, children, gap, pad=pad, name=kw.pop('name', '판'), style=style, **kw)


def soft(id, children, gap=12, pad=16, **kw):
    """A grey group inside a panel (facts list, summary): fill background, radius 16, no border."""
    style = {'background': T('fill'), 'borderRadius': T('radius-card')}
    return col(id, children, gap, pad=pad, name=kw.pop('name', '묶음 바탕'), style=style, **kw)


def rect(id, w, h, style, **kw):
    n = {'id': uid(id), 'type': 'rectangle', 'name': kw.pop('name', '도형'), 'x': 0, 'y': 0, 'width': w, 'height': h,
         'style': style}
    n.update(kw)
    return n


def spacer(id, h=1):
    return stack(id, '빈칸', [], w=1, h=h, wm='fill', hm='fixed')


def divider(id):
    return rect(id, 320, 1, {'background': T('line')}, widthMode='fill', name='구분선')


def inst(id, comp, w=320, h=48, overrides=None, values=None, **kw):
    n = {'id': uid(id), 'type': 'instance', 'componentId': comp, 'name': kw.pop('name', comp), 'x': 0, 'y': 0,
         'width': w, 'height': h, 'widthMode': kw.pop('wm', 'hug'), 'heightMode': kw.pop('hm', 'hug')}
    if overrides:
        n['overrides'] = overrides
    if values:
        n['values'] = values
    n.update(kw)
    return n


def show_if(node, variable, op, value):
    node.setdefault('prototype', {})['visible'] = {'variable': variable, 'operator': op, 'value': value}
    return node


def on_tap(node, *actions):
    node.setdefault('prototype', {}).setdefault('actions', []).extend(actions)
    return node


def act(variable, op, value, when=None):
    a = {'variable': variable, 'operation': op, 'value': value}
    if when:
        a['when'] = {'variable': when[0], 'operator': when[1], 'value': when[2]}
    return a


def fixed_bottom(node):
    node['position'] = 'fixed'
    node['pin'] = {'left': 0, 'right': 0, 'bottom': 0}
    return node


def ellipse_dot(id, size=8, color='muted', **kw):
    n = {'id': uid(id), 'type': 'ellipse', 'name': '점', 'x': 0, 'y': 0, 'width': size, 'height': size,
         'style': {'background': T(color)}}
    n.update(kw)
    return n
