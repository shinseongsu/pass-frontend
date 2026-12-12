"""상태 모음: empty, stale/no quote, market closed, errors, order refusals and in-between order states."""
from . import data as D
from .app_main import trade_bar
from .base import inst, row, soft, text
from .boards import caption_board, phone_piece
from .order_rows import order_line
from .parts import hero, list_row
from .states_more import states as more_states
from .stock_parts import price_head
from .web_shell import kv, muted

PAGE = 'page-states'


def banner(id, kind, msg, action=None):
    o = {'ds-banner-message': {'text': msg}}
    o['ds-banner-action'] = {'text': action} if action else {'hidden': True}
    return inst(id, 'ds-banner', 390, 64, o, {'Kind': kind}, wm='fill')


def btn(id, label, variant='Primary', size='Large', link=None):
    h = {'Large': 56, 'Medium': 48, 'Small': 44}[size]
    return inst(id, 'ds-button', 200, h, {'ds-button-label': {'text': label}}, {'Variant': variant, 'Size': size},
                wm='fill', **({'link': {'frame': link}} if link else {}))


def art(id, kind):
    return inst(id, 'ds-illust', 120, 120, values={'Kind': kind}, name='그림')


def empty():
    return [hero('st-empty-hero', '총자산 · 연습용 가상 돈', D.won(D.OPENING),
                 [muted('st-empty-same', '시작 금액 그대로예요', 16)], 36),
            art('st-empty-art', 'NoHoldings'),
            text('st-empty-t', '아직 가진 종목이 없어요', 18, 700, fill=True),
            btn('st-empty-go', '종목 찾아보기', 'Primary', 'Medium', 'app-search')]


def stale():
    return [banner('st-stale-b', 'Warning', '시세가 늦게 들어오고 있어요 · 14:02:10 기준 가격이에요', '다시 불러오기'),
            price_head('st-stale-p', '지연 · 14:02:10 기준', 36),
            text('st-stale-n', '주문은 할 수 있어요. 시장가는 체결 가격이 이 가격과 많이 다를 수 있어요.', 15, 400,
                 'secondary', fill=True)]


def no_quote():
    return [list_row('st-noq-row', 'KODEX 200', '069500', '46주 · 평균 34,200원', '시세 없음', '가격을 받으면 바로 계산해요',
                     'NoQuote'),
            text('st-noq-n', '총자산은 "—"로 두고 추측해서 더하지 않아요. 종목 화면의 매수 버튼은 "가격을 받으면 주문할 수 '
                 '있어요"와 함께 잠가요.', 15, 400, 'secondary', fill=True)]


def closed():
    return [banner('st-closed-b', 'Closed', '장이 끝났어요 · 다음 장 월 09:00'),
            price_head('st-closed-p', '장 마감 가격 · 15:30 기준', 36),
            trade_bar('st-closed-bar', disabled_reason='월 09:00부터 주문할 수 있어요'),
            muted('st-closed-hol', '휴장일: "오늘은 휴장이에요 · 다음 장 12월 15일(월) 09:00"', 13)]


def load_error():
    return [banner('st-err-b', 'Error', '계좌 정보를 불러오지 못했어요', '다시 시도'),
            hero('st-err-hero', '총자산 · 연습용 가상 돈', '—', [muted('st-err-n', '지금은 확인할 수 없어요', 16)], 36),
            text('st-err-id', '오류 확인 번호 보기 ›', 14, 500, 'muted')]


def reconnect():
    return [banner('st-rc-b', 'Info', '계좌 정보를 다시 연결하는 중이에요 · 숫자는 14:05 기준이에요'),
            text('st-rc-n', '연결되면 띠가 사라지고 숫자가 바로 바뀌어요. 따로 할 일은 없어요.', 15, 400, 'secondary', fill=True)]


def refused():
    return [inst('st-ref-r', 'ds-result', 358, 240, values={'State': 'Rejected'}, wm='fill'),
            btn('st-ref-go', '수량 바꾸기', link='f-qty')]


def short():
    n = 30 * D.STOCK['price']
    return [inst('st-short-in', 'ds-stepper', 358, 84, {'ds-stepper-value': {'text': '30주'},
                 'ds-stepper-sub': {'text': f'{D.won(n - D.CASH)} 부족해요 · 지금은 최대 14주'}},
                 {'State': 'Error'}, wm='fill'),
            soft('st-short-sum', [kv('st-short-amount', '주문 금액', D.won(n), strong=True),
                                  kv('st-short-cash', '주문 가능 금액', D.won(D.CASH))], 10),
            btn('st-short-max', '최대 14주로 바꾸기', 'Secondary', 'Medium')]


def tick_fix():
    return [inst('st-tick-in', 'ds-stepper', 358, 84, {'ds-stepper-value': {'text': '71,250원'},
                 'ds-stepper-sub': {'text': '이 가격대는 100원 단위로 주문할 수 있어요'}}, {'State': 'Error'}, wm='fill'),
            row('st-tick-fix', [btn('st-tick-down', '71,200원으로', 'Secondary', 'Small'),
                                btn('st-tick-up', '71,300원으로', 'Secondary', 'Small')], 8)]


def checking():
    return [inst('st-chk-s', 'ds-status-icon', 40, 40, values={'Status': 'Checking'}),
            text('st-chk-t', '주문 결과를 확인하고 있어요', 22, 700, fill=True),
            text('st-chk-d', '같은 주문이 두 번 나가지 않게 막아 두었어요. 결과가 나오면 주문 내역과 알림에 바로 보여요.', 15,
                 400, 'secondary', fill=True),
            btn('st-chk-home', '홈에서 기다리기', 'Secondary', link='app-home')]


def partial():
    return [order_line('st-part-o', D.ORDERS[1]),
            text('st-part-n', '체결된 5주는 이미 보유 종목에 들어갔어요. 남은 7주는 71,100원 이하로 팔려는 사람이 나오면 사요.',
                 15, 400, 'secondary', fill=True)]


def auto_cancel():
    return [order_line('st-cancel-o', D.ORDERS[4], show_cancel=False)]


STATES = [
    ('빈 계좌 (보유 없음)', '처음 들어온 사람. 시작 금액, 작은 그림, 다음 할 일 하나(종목 찾기)만 둬요.', 'empty', empty),
    ('시세 늦음', 'state=STALE·DELAYED. 숫자 옆에 기준 시각을 붙이고, 주문은 막지 않되 시장가 위험을 한 줄로 알려요.',
     'stale', stale),
    ('시세 없음', 'priceStatus=NO_QUOTE. 0원이나 추측값 대신 "시세 없음".', 'noq', no_quote),
    ('장 마감 · 휴장', 'state=CLOSED, MARKET_CLOSED. 버튼은 잠그고(회색 + 읽히는 글자) 언제 다시 되는지 알려 줘요.',
     'closed', closed),
    ('불러오기 오류', '숫자는 "—", 띠에 다시 시도. 확인 번호는 접어 둬요. 오류는 갈색, 빨강 아님.', 'err', load_error),
    ('다시 연결 중', '계좌 SSE가 끊겼을 때만 보이는 띠. 정상일 때는 아무것도 없어요.', 'rc', reconnect),
    ('주문 거부', 'REJECTED. 이유 한 줄 + 다음 할 일 + 그 일을 하는 버튼.', 'ref', refused),
    ('금액 부족', '보내기 전에 막아요. 부족한 금액과 살 수 있는 최대 수량.', 'short', short),
    ('호가 단위 틀림', '틀린 가격을 받으면 가까운 맞는 값 두 개를 바로 제안해요(tickBands로 계산).', 'tick', tick_fix),
    ('결과 확인 중', 'UNKNOWN. 새 주문을 만들지 않고 같은 주문(clientOrderId)을 확인해요.', 'chk', checking),
    ('일부 체결', 'PARTIALLY_FILLED. 몇 주가 됐고 몇 주가 남았는지.', 'part', partial),
    ('장 마감 자동 취소', 'CANCELED(장 마감). 다음에 할 일로 끝내요.', 'cancel', auto_cancel),
]


def build():
    out = []
    for i, (title, why, key, make) in enumerate(STATES + more_states(banner, btn, art)):
        x, y = (i % 4) * 520, (i // 4) * 820
        out.append(caption_board(f'st-{key}', PAGE, x, y, title, why, phone_piece(f'st-{key}-phone', make())))
    return out
