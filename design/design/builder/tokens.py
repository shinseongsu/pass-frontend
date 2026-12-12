"""Reads the real design values from dashboard/packages/tokens/src (2026-12-12 system) for the design file.

Numbers stay numbers in the document tokens (kind "number" = px). buy/sell are names for profit/loss so one meaning
keeps one color; mark-1..8 are the face-tile palette (markPalette).
"""
import os
import re

SRC = os.path.join(os.path.dirname(__file__), '..', '..', '..', 'packages', 'tokens', 'src')

SIDE_ALIASES = [('buy', 'profit'), ('buy-pressed', 'profitPressed'), ('buy-soft', 'profitSoft'),
                ('sell', 'loss'), ('sell-pressed', 'lossPressed'), ('sell-soft', 'lossSoft')]
COLOR_NOTES = {
    'primary': '강조 · 화면에서 가장 중요한 버튼 하나, 선택, 포커스', 'primaryPressed': '강조 버튼 누름',
    'primarySoft': '옅은 강조 바탕(옅은 버튼·그림)', 'primaryText': '옅은 바탕 위 강조 글자',
    'canvas': '화면 바탕(회색)', 'surface': '흰 판', 'fill': '입력·두 칸 선택 바탕', 'line': '구분선',
    'lineStrong': '입력 테두리', 'text': '본문', 'secondary': '보조 글자', 'muted': '작은 설명(바탕 위에서도 4.5:1)',
    'profit': '상승 · 매수', 'profitPressed': '매수 버튼 누름', 'profitSoft': '매수 옅은 바탕',
    'loss': '하락 · 매도(남색)', 'lossPressed': '매도 버튼 누름', 'lossSoft': '매도 옅은 바탕',
    'disabled': '누를 수 없는 버튼 바탕', 'disabledText': '누를 수 없는 버튼 글자(읽힘)',
    'warning': '경고·오류 글자(갈색, 빨강 아님)', 'warningSoft': '경고 바탕',
}


def kebab(name):
    return re.sub(r'([A-Z])', lambda m: '-' + m.group(1).lower(), name)


def _read(name):
    with open(os.path.join(SRC, name), encoding='utf-8') as f:
        return f.read()


def _obj(src, key):
    """`key: { a: 1, b: '2' }` or `key: Record<…> = { … }` → {'a': '1', 'b': '2'}."""
    m = re.search(r'\b' + key + r'\b[^={]*[:=]\s*\{([^{}]*)\}', src)
    assert m, f'{key} not found in tokens'
    return {k: v for k, v in re.findall(r"(\w+):\s*'?([^,'\s}]+)'?", m.group(1))}


def _num(src, key):
    m = re.search(r'\b' + key + r'\s*=\s*(\d+)', src)
    assert m, f'{key} not found in tokens'
    return int(m.group(1))


def _ints(d):
    return {k: int(v) for k, v in d.items()}


def read_tokens():
    color_src, scale, comp = _read('color.ts'), _read('scale.ts'), _read('components.ts')
    palette = re.search(r'markPalette\s*=\s*\[([^\]]*)\]', color_src).group(1)
    return dict(
        colors=dict(re.findall(r"(\w+):\s*'(#[0-9a-fA-F]{6})'", color_src)),
        marks=re.findall(r"'(#[0-9a-fA-F]{6})'", palette),
        space=_ints(_obj(scale, 'space')), radius=_ints(_obj(scale, 'radius')),
        size=_ints(_obj(scale, 'size')), weight=_ints(_obj(scale, 'weight')),
        family=re.search(r"web:\s*\"([^\"]+)\"", scale).group(1),
        button_height=_ints(_obj(comp, 'buttonHeight')), button_radius=_ints(_obj(comp, 'buttonRadius')),
        button_font=_ints(_obj(comp, 'buttonFontSize')), mark_size=_ints(_obj(comp, 'markSizes')),
        segmented=_num(comp, 'segmentedHeight'), row=_num(comp, 'listRowHeight'), control=_num(comp, 'controlHeight'))


TOKENS = read_tokens()
HEX = dict(TOKENS['colors'], **{a: TOKENS['colors'][s] for a, s in SIDE_ALIASES})
MARKS = TOKENS['marks']


def hexof(name):
    """Hex value for a token name (kebab or camel), for SVG pictures that cannot use CSS variables."""
    if name.startswith('mark-'):
        return MARKS[int(name[5:]) - 1]
    camel = re.sub(r'-([a-z])', lambda m: m.group(1).upper(), name)
    return HEX[camel] if camel in HEX else HEX[name]


def _color(tid, name, value):
    return {'id': tid, 'name': name, 'kind': 'color', 'value': value}


def _number(tid, name, value):
    assert isinstance(value, int)
    return {'id': tid, 'name': name, 'kind': 'number', 'value': value}


def document_tokens(t):
    out = [_color(kebab(k), f'color.{k}', v) for k, v in t['colors'].items()]
    out += [_color(a, f'{a} = {s}', t['colors'][s]) for a, s in SIDE_ALIASES]
    out += [_color(f'mark-{i + 1}', f'markPalette[{i}]', v) for i, v in enumerate(t['marks'])]
    groups = [('space', 'space'), ('radius', 'radius'), ('size', 'font-size'), ('button_height', 'button-height'),
              ('button_radius', 'button-radius'), ('button_font', 'button-font'), ('mark_size', 'mark')]
    for key, prefix in groups:
        out += [_number(f'{prefix}-{k}', f'{key}.{k}', v) for k, v in t[key].items()]
    out += [_number('segmented-height', 'segmentedHeight', t['segmented']),
            _number('list-row-height', 'listRowHeight', t['row']),
            _number('control-height', 'controlHeight', t['control'])]
    return out


TEXT_ROLES = [  # id, size key, weight key, line height, 쓰임
    ('hero', 'hero', 'bold', 1.25, '홈 총자산, 종목 현재가'),
    ('display', 'display', 'bold', 1.25, '주문 수량·가격 같은 단계의 답'),
    ('heading', 'heading', 'bold', 1.3, '화면 제목'),
    ('title', 'title', 'bold', 1.4, '주문 단계 질문, 판 제목'),
    ('subtitle', 'subtitle', 'strong', 1.4, '판 안 작은 제목'),
    ('base', 'base', 'strong', 1.5, '목록 줄 이름·금액'),
    ('body', 'body', 'regular', 1.6, '본문, 설명'),
    ('small', 'small', 'regular', 1.5, '목록 줄 아래 설명'),
    ('caption', 'caption', 'medium', 1.5, '기준 시각, 출처, 작은 안내'),
]


def text_styles(t):
    return [{'id': rid, 'name': f'{rid} · {t["size"][s]}', 'fontFamily': t['family'], 'fontSize': t['size'][s],
             'fontWeight': t['weight'][w], 'lineHeight': lh, 'letterSpacing': 0}
            for rid, s, w, lh, _ in TEXT_ROLES]
