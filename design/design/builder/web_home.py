"""Web 홈 (내 돈 먼저) and 종목 찾기."""
from . import data as D
from . import data_series as S
from .base import card, col, inst, row
from .parts import composition_panel, holdings_panel, list_row, market_line, total_hero, waiting_panel
from .web_shell import chevron_row, title, web_page


def market_bar(id):
    return row(id, [inst(f'{id}-seg', 'ds-seg', 240, 44, wm='fixed', name='국내/미국'), market_line(f'{id}-status')],
               16, justify='between', name='시장 선택')


def returns_panel(id, target):
    return card(id, [chevron_row(f'{id}-row', '수익 기록', '날마다 얼마였는지 그래프로 봐요', target, 'chart')], 0,
                pad=(16, 24), name='수익 기록')


def home():
    left = [market_bar('web-home-market'), total_hero('web-home-total'), composition_panel('web-home-mix'),
            holdings_panel('web-home-holdings', 'web-stock')]
    right = [waiting_panel('web-home-waiting', 'web-orders'), returns_panel('web-home-returns', 'web-returns')]
    phone = {'web-home-total-hero-value': {'style': {'fontSize': 36}}}
    return web_page('web-home', '웹 · 홈', 'Home', left, right, 0, phone=phone)


def hit_row(id, hit, link):
    name, symbol, market, owned = hit
    return list_row(id, name, symbol, f'{symbol} · {market}', owned or None, None, 'Flat', link)


def recent_panel(id, link):
    rows = [list_row(f'{id}-{i}', n, sym, sym, D.won(p), D.pct(c), 'Up' if c > 0 else 'Down', link)
            for i, (n, sym, p, c) in enumerate(S.RECENT)]
    return card(id, [title(f'{id}-h', '최근 본 종목', size=18), col(f'{id}-list', rows, 0)], 8, name='최근 본 종목')


def search():
    field = inst('web-search-input', 'ds-search', 736, 56, wm='fill', name='검색 칸')
    hits = card('web-search-hits', [
        title('web-search-hits-h', f'검색 결과 {len(S.SEARCH_HITS)}', size=18),
        col('web-search-list', [hit_row(f'web-search-hit-{i}', h, 'web-stock') for i, h in enumerate(S.SEARCH_HITS)],
            0)], 8, name='검색 결과')
    status = market_line('web-search-status', '국내 장 중 · 15:30 마감 · 미국은 오늘 23:30 시작')
    return web_page('web-search', '웹 · 종목 찾기', 'Search', [field, status, hits],
                    [recent_panel('web-search-recent', 'web-stock')], 1600)
