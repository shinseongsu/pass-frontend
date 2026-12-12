"""App 주문 내역 · 메뉴, and the bottom-sheet overlays (종목 자세히)."""
from . import data as D
from .app_main import PAGE, tabbar
from .base import card, col, inst, row, stack
from .boards import app_body, app_header, app_screen
from .order_rows import orders_list
from .stock_parts import detail_rows
from .web_more import RULES
from .web_shell import chevron_row, kv, muted, title


def orders(x=1440):
    filters = row('app-orders-filters', [
        inst('app-orders-market', 'ds-seg', 140, 44, wm='fixed', name='국내/미국'),
        inst('app-orders-tab', 'ds-seg', 210, 44, {'ds-seg-label-1': {'text': '전체'},
                                                  'ds-seg-label-2': {'text': '기다리는 중'}}, wm='fill', name='보기')], 8)
    lst = card('app-orders-list', orders_list('app-orders-o', D.ORDERS), 0, pad=(4, 16))
    body = app_body('app-orders-body', [filters, lst])
    return app_screen('app-orders', '앱 · 주문 내역', PAGE, x, 0,
                      [app_header('app-orders-head', '주문 내역'), body, tabbar('app-orders-tabbar', 'Orders')])


def menu(x=1920):
    me = card('app-menu-me', [title('app-menu-me-h', '내 정보', size=18), kv('app-menu-email', '이메일', 'm***@example.com'),
                              kv('app-menu-login', '로그인 방법', '이메일 · Google')], 12, pad=20)
    rules = card('app-menu-rules', [title('app-menu-rules-h', '계좌 규칙', size=18),
                                    *[kv(f'app-menu-rule-{i}', k, v) for i, (k, v) in enumerate(RULES)],
                                    muted('app-menu-rules-how', '실제 시세로 체결해요. 호가를 보지 않고 현재가로 체결해서 실제 '
                                          '증권사와 체결 가격·시점이 다를 수 있어요.')], 12, pad=20)
    acts = card('app-menu-acts', [
        chevron_row('app-menu-reset', '계좌 초기화', f'{D.won(D.OPENING)}으로 다시 시작해요', 'app-menu', 'reset'),
        chevron_row('app-menu-pw', '비밀번호 바꾸기', None, 'app-menu'),
        chevron_row('app-menu-out', '로그아웃', None, 'f-login'),
        chevron_row('app-menu-leave', '탈퇴하기', '가상계좌와 기록이 모두 지워져요', 'app-menu')], 8, pad=(12, 20))
    body = app_body('app-menu-body', [me, rules, acts])
    return app_screen('app-menu', '앱 · 메뉴', PAGE, x, 0,
                      [app_header('app-menu-head', '메뉴'), body, tabbar('app-menu-tabbar', 'Menu')])


def overlay_frame(id, name, page, x, y, child, placement='bottom', h=420):
    return stack(id, name, [child], 'column', 0, 0, w=390, h=h, wm='fixed', hm='hug', page=page, x=x, y=y,
                 overlay={'placement': placement, 'backdrop': 'rgba(22,27,34,0.45)', 'closeOnBackdrop': True,
                          'closeOnEsc': True},
                 appear={'trigger': 'load', 'preset': 'slideUp' if placement == 'bottom' else 'scale',
                         'transition': {'type': 'spring', 'duration': 320, 'bounce': 0}})


def sheet(id, title_t, body_children, button_label='닫기', show_button=True):
    o = {'ds-sheet-title': {'text': title_t}, 'ds-sheet-button::ds-button-label': {'text': button_label}}
    if not show_button:
        o['ds-sheet-button'] = {'hidden': True}
    n = inst(f'{id}-sheet', 'ds-sheet', 390, 380, o, wm='fill', name=title_t)
    n['children'] = [col(f'{id}-slot', body_children, 12, slot='ds-sheet-body')]
    return n


def stock_detail_overlay(x=2400):
    s = sheet('ov-stock-detail', '삼성전자 자세히', detail_rows('ov-stock-detail-r'))
    ov = overlay_frame('ov-stock-detail', '오버레이 · 종목 자세히', PAGE, x, 0, s)
    s['link'] = {'close': True}
    return ov
