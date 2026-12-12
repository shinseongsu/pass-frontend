"""Web 종목 (오른쪽 주문 칸, 휴대폰 폭에서는 아래 [매도][매수] → 주문 바텀시트) and 주문 내역."""
from . import data as D
from . import data_series as S
from .base import T, card, col, inst, row, soft, stack, text
from .icons import icon
from .order_rows import orders_list
from .stock_parts import details_fold, help_link, my_holding, price_head, range_panel
from .web_shell import kv, link_text, muted, title, web_page


def side_button(id, label, variant, w=170, **kw):
    return inst(id, 'ds-button', w, 56, {'ds-button-label': {'text': label}}, {'Variant': variant}, wm='fill', **kw)


def order_panel(id):
    """The price step of the order, inside the right column (sticky while the page scrolls)."""
    fx = soft(f'{id}-facts', [kv(f'{id}-now', '현재가', D.won(D.STOCK['price'])), kv(f'{id}-cash', '주문 가능 금액', D.won(D.CASH)),
                              kv(f'{id}-tick', '호가 단위', f"{D.STOCK['tick']}원")], 10)
    return card(id, [
        inst(f'{id}-side', 'ds-seg', 312, 44, {'ds-seg-label-1': {'text': '매수'}, 'ds-seg-label-2': {'text': '매도'}},
             {'Tone': 'Trade'}, wm='fill', name='매수/매도'),
        inst(f'{id}-step', 'ds-step', 140, 21, values={'Step': 'Price'}),
        text(f'{id}-q', '얼마에 살까요?', 24, 700, fill=True),
        inst(f'{id}-kind', 'ds-seg', 312, 44, {'ds-seg-label-1': {'text': '지정가'}, 'ds-seg-label-2': {'text': '시장가'}},
             wm='fill', name='지정가/시장가'),
        inst(f'{id}-price', 'ds-stepper', 312, 84, wm='fill', name='가격'),
        text(f'{id}-explain', '71,200원 이하로 팔려는 사람이 있으면 사요', 15, 400, 'secondary', fill=True),
        fx, help_link(f'{id}-help'),
        side_button(f'{id}-next', '다음', 'Buy', 312),
        muted(f'{id}-note', '이 칸 안에서 가격 → 수량 → 확인으로 바뀌어요. 단계 화면은 "흐름" 페이지에 있어요.', 13)],
        16, name='주문 칸', position='sticky', pin={'top': 88})


def bottom_bar(id):
    return stack(id, '아래 고정 버튼', [
        side_button(f'{id}-sell', '매도', 'Sell', link={'overlay': 'ov-order'}),
        side_button(f'{id}-buy', '매수', 'Buy', link={'overlay': 'ov-order'})],
        'row', 8, (12, 16, 24, 16), 'center', w=390, h=92, wm='fill',
        style={'background': T('surface'), 'borderTop': f"1px solid {T('line')}"}, hidden=True,
        position='fixed', pin={'left': 0, 'right': 0, 'bottom': 0})


def stock():
    head = card('web-stock-head', [price_head('web-stock-price')], 0, pad=28, name='종목')
    left = [link_text('web-stock-back', '‹ 종목 찾기', 'web-search', color='secondary'), head,
            range_panel('web-stock-range'), my_holding('web-stock-mine'), details_fold('web-stock-detail')]
    return web_page('web-stock', '웹 · 종목', 'Search', left, [order_panel('web-stock-order')], 3200,
                    bottom=bottom_bar('web-stock-bar'), phone={'web-stock-right': {'hidden': True},
                                                               'web-stock-price-value': {'style': {'fontSize': 36}}})


def note_row(id, time, msg):
    return row(id, [muted(f'{id}-t', time, 13, num=True, widthMode='hug', style={'width': 44}),
                    text(f'{id}-m', msg, 15, 400, fill=True)], 12, align='start', style={'minHeight': 44})


def notes_panel(id):
    head = row(f'{id}-h', [icon(f'{id}-bell', 'bell', 'text', 22), text(f'{id}-t', '알림', 20, 700, fill=True)], 10)
    rows = [note_row(f'{id}-{i}', t, m) for i, (t, m) in enumerate(S.NOTIFICATIONS)]
    return card(id, [head, col(f'{id}-list', rows, 8),
                     muted(f'{id}-src', '체결·거부 알림은 서버가 만든 문장을 그대로 보여 줘요', 13)], 16, name='알림')


def orders():
    filters = row('web-orders-filters', [
        inst('web-orders-market', 'ds-seg', 200, 44, wm='fixed', name='국내/미국'),
        inst('web-orders-tab', 'ds-seg', 260, 44, {'ds-seg-label-1': {'text': '전체'},
                                                  'ds-seg-label-2': {'text': '기다리는 중 2'}}, wm='fixed', name='보기')],
        12, name='고르기')
    lst = card('web-orders-list', [title('web-orders-list-h', '오늘', muted('web-orders-count', f'주문 {len(D.ORDERS)}건',
                                                                         14, widthMode='hug')),
                                   col('web-orders-rows', orders_list('web-orders-o', D.ORDERS), 0)], 4, name='주문 목록')
    return web_page('web-orders', '웹 · 주문 내역', 'Orders', [filters, lst], [notes_panel('web-orders-notes')], 4800,
                    phone={'web-orders-filters': {'layout': {'direction': 'column', 'gap': 12, 'padding': 0,
                                                             'align': 'start', 'justify': 'start'}}})

