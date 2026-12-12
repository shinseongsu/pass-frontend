"""Our own flat illustrations as vector shapes: a soft primarySoft circle, one primary accent shape, line detail in
secondary grey. One component (ds-illust) with a Kind variant per empty/finished state."""
from .base import T, rect, uid
from .components_a import finish, register, vprop
from .icons import icon

SIZE = 120
KINDS = ['NoHoldings', 'NoOrders', 'NoResults', 'Welcome', 'ResetDone']
LABEL = {'NoHoldings': '보유 없음', 'NoOrders': '주문 없음', 'NoResults': '검색 결과 없음', 'Welcome': '첫 방문',
         'ResetDone': '초기화 완료'}


def at(node, x, y):
    node.update(x=x, y=y)
    return node


def oval(id, w, h, style):
    return {'id': uid(id), 'type': 'ellipse', 'name': '원', 'x': 0, 'y': 0, 'width': w, 'height': h, 'style': style}


def free(id, name, children, hidden=False):
    """A frame without auto layout, so shapes keep their own x/y."""
    n = {'id': uid(id), 'type': 'frame', 'name': name, 'x': 0, 'y': 0, 'width': SIZE, 'height': SIZE,
         'style': {}, 'children': children}
    if hidden:
        n['hidden'] = True
    return n


def line(id, w, x, y, h=4):
    return at(rect(id, w, h, {'background': T('secondary'), 'borderRadius': 2}, name='선'), x, y)


def shapes(k):
    p = f'ds-illust-{k.lower()}'
    if k == 'NoHoldings':  # wallet
        return [at(rect(f'{p}-body', 60, 44, {'background': T('primary'), 'borderRadius': 10}), 30, 40),
                at(rect(f'{p}-clasp', 22, 14, {'background': T('surface'), 'borderRadius': 5}), 68, 55),
                line(f'{p}-l1', 36, 42, 94)]
    if k == 'NoOrders':  # receipt with a check
        return [at(rect(f'{p}-paper', 50, 64, {'background': T('surface'), 'borderRadius': 8,
                                                'border': f"2px solid {T('secondary')}"}), 32, 24),
                line(f'{p}-l1', 28, 43, 40), line(f'{p}-l2', 20, 43, 52),
                at(oval(f'{p}-dot', 30, 30, {'background': T('primary')}), 66, 66),
                at(icon(f'{p}-check', 'check', 'surface', 18), 72, 72)]
    if k == 'NoResults':  # magnifier
        return [at(oval(f'{p}-lens', 52, 52, {'background': T('surface'), 'border': f"6px solid {T('primary')}"}), 26, 24),
                at(rect(f'{p}-handle', 10, 30, {'background': T('secondary'), 'borderRadius': 5,
                                                 'transform': 'rotate(-45deg)'}), 76, 66)]
    if k == 'Welcome':  # a coin with a small sparkle
        return [at(oval(f'{p}-coin', 56, 56, {'background': T('primary')}), 32, 34),
                at(oval(f'{p}-ring', 36, 36, {'border': f"3px solid {T('surface')}"}), 42, 44),
                line(f'{p}-s1', 4, 92, 20, 14), at(rect(f'{p}-s2', 14, 4, {'background': T('secondary'),
                                                                          'borderRadius': 2}), 87, 25)]
    return [at(oval(f'{p}-done', 56, 56, {'background': T('primary')}), 32, 32),  # ResetDone
            at(icon(f'{p}-check', 'check', 'surface', 28), 46, 46),
            at(icon(f'{p}-arrow', 'reset', 'secondary', 22), 84, 18)]


def illustration():
    cid = 'ds-illust'
    base = oval('ds-illust-bg', 104, 104, {'background': T('primary-soft')})
    groups = [free(f'ds-illust-{k.lower()}', LABEL[k], shapes(k), hidden=k != 'NoHoldings') for k in KINDS]
    n = free(cid, 'Illustration', [at(base, 8, 8)] + groups)
    props = [vprop(cid, 'Kind', KINDS)]
    main = {'Kind': 'NoHoldings'}
    finish(n, cid, props, main, lambda v: {f'ds-illust-{k.lower()}': {'hidden': k != v['Kind']} for k in KINDS})
    return register(n, '그림', '빈 화면·끝난 일에만 쓰는 작은 평면 그림(120). 옅은 파란 원 + 파란 모양 하나 + 회색 선. '
                    '보유 없음, 주문 없음, 검색 결과 없음, 첫 방문, 초기화 완료.')
