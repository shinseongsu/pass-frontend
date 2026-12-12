"""Design system canvas page: foundations (color, faces, type, spacing, radius, sizes) and every component."""
from .base import T, col, rect, row, text
from .boards import board, h1, h2, para
from .system_gallery import galleries
from .tokens import COLOR_NOTES, SIDE_ALIASES, TEXT_ROLES, kebab

PAGE = 'page-system'


def swatch(id, token, hexv, name, note):
    return row(id, [rect(f'{id}-chip', 56, 40, {'background': T(token), 'borderRadius': 8,
                                                 'boxShadow': f"inset 0 0 0 1px {T('line')}"}),
                    col(f'{id}-txt', [text(f'{id}-name', f'{name} · {hexv}', 15, 600, num=True, fill=True),
                                      text(f'{id}-note', note or '—', 13, 400, 'muted', fill=True)], 2)], 16)


def colors_board(t):
    now = [swatch(f'sw-{kebab(k)}', kebab(k), v, k, COLOR_NOTES.get(k, '')) for k, v in t['colors'].items()]
    side = [swatch(f'sw-{a}', a, t['colors'][s], f'{a} = {s}', '매수·매도 이름. 상승·하락과 같은 색') for a, s in SIDE_ALIASES]
    marks = [swatch(f'sw-mark-{i + 1}', f'mark-{i + 1}', v, f'markPalette[{i}]', '얼굴 칸 바탕(흰 글자 4.5:1)')
             for i, v in enumerate(t['marks'])]
    return board('ds-colors', '색', PAGE, 0, 0, 640, [
        h1('ds-colors-t', '색'),
        para('ds-colors-d', '강조는 밝은 파랑(primary) 하나로 화면의 가장 중요한 행동에만 써요. 빨강은 상승·매수, 남색은 '
             '하락·매도에만 써서 강조 파랑과 색상·깊이로 나눠요. 경고·오류는 갈색이고 빨강을 쓰지 않아요. 누를 수 없는 '
             '버튼은 흐리게 하지 않고 회색 바탕에 읽히는 글자를 둬요.'),
        h2('ds-colors-now', 'tokens 값 (packages/tokens/src/color.ts)'), *now,
        h2('ds-colors-side', '매수·매도 이름'), *side,
        h2('ds-colors-marks', '얼굴 색 markPalette (종목 코드 해시로 고름)'), *marks])


def type_board(t):
    kids = [h1('ds-type-t', '글자'), para('ds-type-d', f"{t['family']} 하나. 굵기 400·500·600·700. 숫자는 모두 "
                                         "tabular-nums. 본문은 15–16, 화면의 답이 되는 금액은 크게(44).")]
    for rid, s, w, lh, use in TEXT_ROLES:
        size, weight = t['size'][s], t['weight'][w]
        kids.append(col(f'ds-type-{rid}', [
            text(f'ds-type-{rid}-meta', f'{rid} · {size} · {weight} — {use}', 13, 500, 'muted', fill=True),
            text(f'ds-type-{rid}-sample', '10,483,300원' if size >= 28 else '삼성전자 40주 · 평균 66,850원',
                 size, weight, num=True, fill=True, style={'lineHeight': lh})], 4))
    return board('ds-type', '글자', PAGE, 700, 0, 600, kids)


def space_board(t):
    kids = [h1('ds-space-t', '간격 · 모서리 · 크기'),
            para('ds-space-d', '간격 4·8·16·24·32·48. 회색 바탕 위 흰 판(모서리 24)으로 묶고, 판 안에 판을 넣지 않아요. '
                 '줄에는 테두리가 없어요.')]
    for k, v in t['space'].items():
        kids.append(row(f'ds-space-{k}', [text(f'ds-space-{k}-n', f'space.{k} · {v}', 14, 500, 'secondary', num=True,
                                               style={'width': 150}),
                                          rect(f'ds-space-{k}-bar', v * 4, 12, {'background': T('primary-soft'),
                                                                                'borderRadius': 2})], 12))
    for k, v in t['radius'].items():
        kids.append(row(f'ds-radius-{k}', [
            rect(f'ds-radius-{k}-box', 64, 40, {'background': T('fill'), 'borderRadius': T(f'radius-{k}')}),
            text(f'ds-radius-{k}-n', f'radius.{k} · {v}', 14, 500, 'secondary', num=True)], 16))
    sizes = [('버튼 large · medium · small', ' · '.join(str(v) for v in t['button_height'].values())),
             ('두 칸 선택 높이', str(t['segmented'])), ('목록 줄 높이', str(t['row'])),
             ('입력 높이', str(t['control'])), ('얼굴 small · medium · large',
                                            ' · '.join(str(v) for v in t['mark_size'].values()))]
    kids.append(h2('ds-size-h', '크기 (packages/tokens/src/components.ts)'))
    kids += [row(f'ds-size-{i}', [text(f'ds-size-{i}-k', k, 15, 400, 'secondary', fill=True),
                                  text(f'ds-size-{i}-v', v, 15, 600, num=True)], 12) for i, (k, v) in enumerate(sizes)]
    return board('ds-space', '간격 · 모서리 · 크기', PAGE, 1360, 0, 520, kids)


def place_components(components, y0=2900):
    out, y, gal = [], y0, galleries()
    for node, label, desc in components:
        cid = node['id']
        items = gal.get(cid, [])
        node.update(page=PAGE, x=1040, y=y)
        out.append(node)
        kids = [h2(f'lb-{cid}-t', label), para(f'lb-{cid}-d', desc, size=15)]
        if items:
            kids.append(col(f'lb-{cid}-gal', items, 16, name='변형 모음'))
        out.append(board(f'lb-{cid}', label, PAGE, 0, y, 960, kids, gap=12, pad=32))
        est = 170 + sum(i.get('height', 48) + 16 for i in items)
        y += max(est, node['height'] + 80, 260) + 60
    return out


def build(t, components):
    return [colors_board(t), type_board(t), space_board(t)] + place_components(components)
