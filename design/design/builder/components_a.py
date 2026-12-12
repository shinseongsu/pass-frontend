"""Component registry and the two smallest pieces: Button (variant × size × state) and Badge."""
from itertools import product

from .base import T, layout, stack, text
from .tokens import TOKENS

COMPONENTS = []  # (main node, label, description)


def register(node, label, desc):
    node.update({'component': True, 'description': desc})
    COMPONENTS.append((node, label, desc))
    return node


def make_variants(main_id, props, main_values, overrides_for):
    """Every combination except the main's own, so no instance ever falls back to a 'closest' variant."""
    names = [p['name'] for p in props if p['type'] == 'variant']
    pools = [p['values'] for p in props if p['type'] == 'variant']
    out = []
    for combo in product(*pools):
        values = dict(zip(names, combo))
        if values == main_values:
            continue
        vid = main_id + '--' + '-'.join(v.lower() for v in combo)
        out.append({'id': vid, 'values': values, 'overrides': overrides_for(values)})
    return out


def vprop(cid, name, values):
    return {'id': f'{cid}-prop-{name.lower()}', 'name': name, 'type': 'variant', 'values': values}


def tprop(cid, name, layer, kind='text', **kw):
    return {'id': f'{cid}-prop-{name.lower().replace(" ", "-")}', 'name': name, 'type': kind, 'layer': layer, **kw}


def finish(n, cid, props, main, ov):
    n.update(props=props, values=main, variants=make_variants(cid, props, main, ov))


BTN = {  # Variant: (background, label)
    'Primary': ('primary', 'surface'), 'Secondary': ('fill', 'text'), 'Subtle': ('primary-soft', 'primary-text'),
    'Buy': ('buy', 'surface'), 'Sell': ('sell', 'surface'),
}
SIZES = ['Large', 'Medium', 'Small']


def button():
    cid = 'ds-button'
    h, size = TOKENS['button_height'], 'large'
    label = text('ds-button-label', '매수하기', TOKENS['button_font'][size], 600, 'surface', lint={'max-lines': 1})
    n = stack(cid, 'Button', [label], 'row', 8, (0, 20), 'center', 'center', w=160, h=h[size], hm='fixed',
              style={'background': T('primary'), 'borderRadius': T('button-radius-large')}, press={'scale': 0.98})
    props = [vprop(cid, 'Variant', list(BTN)), vprop(cid, 'Size', SIZES), vprop(cid, 'State', ['Default', 'Disabled']),
             tprop(cid, 'Label', 'ds-button-label')]
    main = {'Variant': 'Primary', 'Size': 'Large', 'State': 'Default'}

    def ov(v):
        off = v['State'] == 'Disabled'
        bg, ink = ('disabled', 'disabled-text') if off else BTN[v['Variant']]
        key = v['Size'].lower()
        root = {'height': h[key], 'style': {'background': T(bg), 'borderRadius': T(f'button-radius-{key}')}}
        if key == 'small':
            root['layout'] = layout('row', 6, (0, 14), 'center', 'center')
        lab = {'style': {'color': T(ink), 'fontSize': TOKENS['button_font'][key]}}
        return {cid: root, 'ds-button-label': lab}
    finish(n, cid, props, main, ov)
    n['hover'] = {'opacity': 0.94}
    return register(n, '버튼 Button', '크기 Large 56 · Medium 48 · Small 44(손가락 44 보장). primary는 화면의 주된 행동 하나, '
                    'secondary는 회색 바탕, subtle은 옅은 파랑, buy 빨강·sell 남색은 주문에만. 누를 수 없으면 흐리게 '
                    '하지 않고 회색 바탕 + 읽히는 글자(#5f6a78), 이유는 버튼 위 한 줄로.')


BADGE = {  # Variant: (background, label)
    'Neutral': ('fill', 'secondary'), 'Primary': ('primary-soft', 'primary-text'),
    'Warning': ('warning-soft', 'warning'), 'Buy': ('buy-soft', 'buy-pressed'), 'Sell': ('sell-soft', 'sell'),
}


def badge():
    cid = 'ds-badge'
    n = stack(cid, 'Badge', [text('ds-badge-label', '매수', 13, 600, 'buy-pressed', lint={'max-lines': 1})],
              'row', 4, (0, 8), 'center', 'center', w=44, h=24, hm='fixed',
              style={'background': T('buy-soft'), 'borderRadius': 6})
    props = [vprop(cid, 'Variant', list(BADGE)), tprop(cid, 'Label', 'ds-badge-label')]
    main = {'Variant': 'Buy'}

    def ov(v):
        bg, ink = BADGE[v['Variant']]
        return {cid: {'style': {'background': T(bg)}}, 'ds-badge-label': {'style': {'color': T(ink)}}}
    finish(n, cid, props, main, ov)
    return register(n, '배지 Badge', '높이 24, 모서리 6. 매수/매도 표시, 상태 한 단어. neutral 회색, primary 파랑, '
                    'warning 갈색(오류·거부), buy 빨강, sell 남색.')
