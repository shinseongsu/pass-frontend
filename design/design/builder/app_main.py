"""App (390) 홈 · 종목 찾기 · 종목. Same tokens and components as the web."""
from . import data_series as S
from .base import T, card, col, fixed_bottom, inst, row, stack, text
from .boards import app_body, app_header, app_screen
from .parts import composition_panel, holdings_panel, market_line, total_hero, waiting_panel
from .stock_parts import details_fold, my_holding, price_head, range_panel
from .web_home import hit_row
from .web_shell import chevron_row, title

PAGE = 'page-app'


def tabbar(id, active):
    return fixed_bottom(inst(id, 'ds-tabbar', 390, 80, values={'Active': active}, wm='fill', name='아래 탭'))


def home(x=0, id='app-home', page=PAGE):
    head = app_header(f'{id}-head', 'pass', right=inst(f'{id}-seg', 'ds-seg', 150, 44, wm='fixed', name='국내/미국'))
    returns = card(f'{id}-returns', [chevron_row(f'{id}-returns-row', '수익 기록', '날마다 얼마였는지 봐요', 'app-returns',
                                                 'chart')], 0, pad=(12, 20))
    body = app_body(f'{id}-body', [total_hero(f'{id}-total', size=36), waiting_panel(f'{id}-waiting', 'app-orders'),
                                   holdings_panel(f'{id}-holdings', 'app-stock', pad=20), composition_panel(f'{id}-mix'),
                                   returns])
    return app_screen(id, '앱 · 홈', page, x, 0, [head, body, tabbar(f'{id}-tabbar', 'Home')])


def search(x=480):
    field = inst('app-search-input', 'ds-search', 358, 56, wm='fill', name='검색 칸')
    hits = card('app-search-hits', [title('app-search-hits-h', f'검색 결과 {len(S.SEARCH_HITS)}', size=18),
                                    col('app-search-list', [hit_row(f'app-search-hit-{i}', h, 'app-stock')
                                                            for i, h in enumerate(S.SEARCH_HITS)], 0)], 8, pad=20)
    body = app_body('app-search-body', [field, market_line('app-search-status'), hits])
    return app_screen('app-search', '앱 · 종목 찾기', PAGE, x, 0,
                      [app_header('app-search-head', '종목 찾기'), body, tabbar('app-search-tabbar', 'Search')])


def trade_bar(id, disabled_reason=None, overlay='ov-order'):
    kids = []
    if disabled_reason:
        kids.append(text(f'{id}-why', disabled_reason, 14, 500, 'secondary', align='center', fill=True))
    state = {'State': 'Disabled'} if disabled_reason else {}
    link = {} if disabled_reason else {'link': {'overlay': overlay}}
    btns = row(f'{id}-btns', [
        inst(f'{id}-sell', 'ds-button', 170, 56, {'ds-button-label': {'text': '매도'}}, {'Variant': 'Sell', **state},
             wm='fill', **link),
        inst(f'{id}-buy', 'ds-button', 170, 56, {'ds-button-label': {'text': '매수'}}, {'Variant': 'Buy', **state},
             wm='fill', **link)], 8)
    return stack(id, '아래 고정 버튼', kids + [btns], 'column', 8, (12, 16, 28, 16), 'center', w=390, h=96, wm='fill',
                 style={'background': T('surface'), 'borderTop': f"1px solid {T('line')}"})


def stock(x=960, id='app-stock', page=PAGE, banner=None, status=None, disabled=None):
    top = [banner] if banner else []
    head = card(f'{id}-head', [price_head(f'{id}-price', status, 36) if status else price_head(f'{id}-price', size=36)],
                0, pad=20)
    body = app_body(f'{id}-body', top + [head, range_panel(f'{id}-range', 320), my_holding(f'{id}-mine'),
                                         details_fold(f'{id}-more')], pad=(8, 16, 140, 16))
    return app_screen(id, '앱 · 종목', page, x, 0,
                      [app_header(f'{id}-head-bar', '', back='app-home'), body,
                       fixed_bottom(trade_bar(f'{id}-bar', disabled_reason=disabled))])
