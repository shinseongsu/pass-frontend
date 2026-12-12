"""Frames around screens: web top bar (64, white) and app tab bar, both with small line icons."""
from .base import T, row, stack, text
from .components_a import finish, register, vprop
from .icons import icon, icon_src

APP_TABS = [('Home', '홈', 'home', 'app-home'), ('Search', '종목 찾기', 'search', 'app-search'),
            ('Orders', '주문 내역', 'orders', 'app-orders'), ('Menu', '메뉴', 'menu', 'app-menu')]
WEB_MENU = [('Home', '홈', 'home', 'web-home'), ('Search', '종목 찾기', 'search', 'web-search'),
            ('Coin', '코인', 'coin', 'web-coin'), ('Orders', '주문 내역', 'orders', 'web-orders')]


def _active(cid, items, chosen, icon_layer, label_layer):
    o = {}
    for key, _, glyph, _ in items:
        on = key == chosen
        o[icon_layer(key)] = {'src': icon_src(glyph, 'text' if on else 'muted')}
        o[label_layer(key)] = {'style': {'color': T('text' if on else 'muted'), 'fontWeight': 600 if on else 500}}
    return o


def topbar():
    cid = 'ds-topbar'
    menu = []
    for key, label, glyph, target in WEB_MENU:
        k, on = key.lower(), key == 'Home'
        menu.append(row(f'ds-topbar-{k}', [
            icon(f'ds-topbar-{k}-icon', glyph, 'text' if on else 'muted', 20),
            text(f'ds-topbar-{k}-label', label, 16, 600 if on else 500, 'text' if on else 'muted',
                 lint={'max-lines': 1})], 6, wm='hug', name=label, link={'frame': target}, hover={'opacity': 0.7}))
    me = row('ds-topbar-me', [icon('ds-topbar-me-icon', 'user', 'secondary', 20),
                              text('ds-topbar-me-label', '김연습', 15, 500, 'secondary')], 6, wm='hug', name='내 정보',
             link={'frame': 'web-settings'}, hover={'opacity': 0.7})
    out = row('ds-topbar-logout', [icon('ds-topbar-logout-icon', 'logout', 'secondary', 20),
                                   text('ds-topbar-logout-label', '로그아웃', 15, 500, 'secondary')], 6, wm='hug',
              name='로그아웃', hover={'opacity': 0.7})
    right = row('ds-topbar-right', [me, out], 20, wm='hug')
    logo = text('ds-topbar-logo', 'pass', 24, 700, 'primary', link={'frame': 'web-home'},
                style={'letterSpacing': '-0.02em'})
    n = stack(cid, 'Top bar', [logo, row('ds-topbar-menu', menu, 28, wm='fill'), right],
              'row', 40, (0, 40), 'center', w=1440, h=64, wm='fixed', hm='fixed',
              style={'background': T('surface'), 'borderBottom': f"1px solid {T('line')}"})
    keys = [m[0] for m in WEB_MENU] + ['Me']
    props = [vprop(cid, 'Active', keys)]
    main = {'Active': 'Home'}

    def ov(v):
        o = _active(cid, WEB_MENU, v['Active'], lambda k: f'ds-topbar-{k.lower()}-icon',
                    lambda k: f'ds-topbar-{k.lower()}-label')
        if v['Active'] == 'Me':
            o['ds-topbar-me-label'] = {'style': {'color': T('text'), 'fontWeight': 600}}
        return o
    finish(n, cid, props, main, ov)
    return register(n, '웹 위쪽 메뉴', '흰 64 막대. "pass" 글자 로고, 홈 · 종목 찾기 · 코인 · 주문 내역(작은 선 아이콘 + 글자), '
                    '오른쪽 사용자 이름(→ 내 정보)과 로그아웃. 지금 메뉴만 진하게.')


def tabbar():
    cid = 'ds-tabbar'
    items = []
    for key, label, glyph, target in APP_TABS:
        k, on = key.lower(), key == 'Home'
        items.append(stack(f'ds-tabbar-{k}', label, [
            icon(f'ds-tabbar-{k}-icon', glyph, 'text' if on else 'muted', 24),
            text(f'ds-tabbar-{k}-label', label, 12, 600 if on else 500, 'text' if on else 'muted',
                 lint={'max-lines': 1})],
            'column', 4, (8, 0), 'center', 'center', w=90, h=56, wm='fill', link={'frame': target}))
    n = stack(cid, 'Tab bar', items, 'row', 0, (0, 8, 24, 8), 'center', w=390, h=80, wm='fixed',
              style={'background': T('surface'), 'borderTop': f"1px solid {T('line')}"})
    props = [vprop(cid, 'Active', [t[0] for t in APP_TABS])]
    main = {'Active': 'Home'}
    finish(n, cid, props, main, lambda v: _active(cid, APP_TABS, v['Active'], lambda k: f'ds-tabbar-{k.lower()}-icon',
                                                   lambda k: f'ds-tabbar-{k.lower()}-label'))
    return register(n, '앱 아래 탭', '홈 · 종목 찾기 · 주문 내역 · 메뉴. 선 아이콘 24 + 글자 12, 지금 탭만 진하게.')
