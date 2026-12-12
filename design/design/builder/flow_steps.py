"""주문 3단계 (가격 → 수량 → 확인) as clickable phone pages on the 흐름 canvas page. The price step's content is also
the order bottom sheet (ov-order) opened from [매도][매수] on the 종목 screens."""
from . import data as D
from .base import T, col, fixed_bottom, inst, row, show_if, soft, stack, text
from .boards import app_body, app_header, app_screen
from .proto import by_qty, by_tick, choice_chips, numbers_text, stepper
from .stock_parts import help_link
from .web_shell import kv

PAGE = 'page-flow'
P0 = D.STOCK['price']


def bottom(id, children):
    return fixed_bottom(stack(id, '아래 버튼', children, 'column', 8, (12, 16, 28, 16), 'center', w=390, h=96,
                               wm='fill', style={'background': T('surface'), 'borderTop': f"1px solid {T('line')}"}))


def button(id, label, variant='Buy', link=None, disabled=False):
    vals = {'Variant': variant, **({'State': 'Disabled'} if disabled else {})}
    return inst(id, 'ds-button', 358, 56, {'ds-button-label': {'text': label}}, vals, wm='fill',
                **({'link': link} if link else {}))


def diff_text(k):
    if k == 0:
        return '현재가와 같아요'
    return f"현재가보다 {abs(k) * D.STOCK['tick']}원 {'높아요' if k > 0 else '낮아요'}"


def question(id, t):
    return text(id, t, 24, 700, fill=True, style={'lineHeight': 1.35})


def price_content(p):
    """가격 단계: 지정가/시장가 chips, a big price with −/+ (one tick), what happens, facts."""
    middle = col(f'{p}-mid', [
        by_tick(f'{p}-value', lambda k, i: text(i, D.won(D.price_at(k)), 28, 700, num=True, align='center')),
        by_tick(f'{p}-diff', lambda k, i: text(i, diff_text(k), 13, 500, 'secondary', align='center'))], 0,
        align='center')
    limit = col(f'{p}-limit', [
        stepper(f'{p}-stepper', middle),
        by_tick(f'{p}-explain', lambda k, i: text(i, f'{D.won(D.price_at(k))} 이하로 팔려는 사람이 있으면 사요. '
                                                       '없으면 장이 끝날 때까지 기다려요.', 15, 400, 'secondary',
                                                       fill=True))], 12, name='지정가')
    market = col(f'{p}-market', [
        text(f'{p}-market-t', f'지금 가격 {D.won(P0)} 근처에서 바로 사요', 18, 700, fill=True),
        text(f'{p}-market-d', '가격이 움직여도 살 수 있게 주문 가능 금액을 5% 더 잡아 둬요. 남는 돈은 체결 뒤 돌려받아요.',
             15, 400, 'secondary', fill=True)], 8, name='시장가')
    facts = soft(f'{p}-facts', [kv(f'{p}-now', '현재가', D.won(P0)), kv(f'{p}-cash', '주문 가능 금액', D.won(D.CASH))], 10)
    return [inst(f'{p}-step', 'ds-step', 140, 21, values={'Step': 'Price'}), question(f'{p}-q', '얼마에 살까요?'),
            choice_chips(f'{p}-mode', 'mode', [(0, '지정가'), (1, '시장가')],
                         extra={1: [{'variable': 'tick', 'operation': 'set', 'value': 0}]}),
            show_if(limit, 'mode', 'eq', 0), show_if(market, 'mode', 'eq', 1), facts, help_link(f'{p}-help')]


def price_step(x):
    body = app_body('f-price-body', price_content('f-price'), 20, pad=(8, 16, 140, 16))
    return app_screen('f-price', '흐름 · ① 가격', PAGE, x, 0, [
        app_header('f-price-head', '삼성전자 매수', back='app-stock'), body,
        bottom('f-price-bottom', [button('f-price-next', '다음', link={'frame': 'f-qty'})])], bg='surface')


def qty_step(x):
    big = by_qty('f-qty-big', lambda q, i: text(i, f'{q}주', 36, 700, 'muted' if q == 0 else 'text', num=True),
                 [0] + D.QTYS)
    price_line = col('f-qty-price', [
        show_if(by_tick('f-qty-limit', lambda k, i: text(i, f'지정가 {D.won(D.price_at(k))}', 15, 500, 'secondary',
                                                          num=True)), 'mode', 'eq', 0),
        show_if(text('f-qty-market', f'시장가 · 지금 가격 약 {D.won(P0)}', 15, 500, 'secondary', num=True),
                'mode', 'eq', 1)], 0, wm='hug')
    sums = soft('f-qty-sum', [
        row('f-qty-amount', [text('f-qty-amount-l', '주문 금액', 15, 400, 'secondary', fill=True),
                             show_if(text('f-qty-amount-0', '0원', 16, 600, 'muted', num=True), 'qty', 'eq', 0),
                             numbers_text('f-qty-amount-v', lambda n, q: D.won(n['amount']), 16, 600)], 12),
        kv('f-qty-cash', '주문 가능 금액', D.won(D.CASH)),
        show_if(text('f-qty-hint', '주문 가능 금액 안에서 최대 14주까지 살 수 있어요', 14, 400, 'muted', fill=True),
                'qty', 'eq', 0),
        show_if(text('f-qty-limit-note', '한 번에 100만 원까지 주문할 수 있어서 14주가 최대예요', 14, 500,
                     'secondary', fill=True), 'qty', 'eq', 14),
        show_if(text('f-qty-buffer', '시장가라서 실제 체결 금액은 조금 달라질 수 있어요', 14, 400, 'muted', fill=True),
                'mode', 'eq', 1)], 10)
    body = app_body('f-qty-body', [
        inst('f-qty-step', 'ds-step', 140, 21, values={'Step': 'Quantity'}), question('f-qty-q', '몇 주 살까요?'),
        price_line, big, choice_chips('f-qty-pick', 'qty', [(1, '1주'), (5, '5주'), (12, '12주'), (14, '최대')]), sums],
        20, pad=(8, 16, 140, 16))
    nxt = [show_if(button('f-qty-next-off', '다음', disabled=True), 'qty', 'eq', 0),
           show_if(button('f-qty-next', '다음', link={'frame': 'f-confirm'}), 'qty', 'gt', 0)]
    return app_screen('f-qty', '흐름 · ② 수량', PAGE, x, 0, [
        app_header('f-qty-head', '삼성전자 매수', back='f-price'), body, bottom('f-qty-bottom', nxt)], bg='surface')


def line(id, label, value_node):
    return row(id, [text(f'{id}-l', label, 15, 400, 'secondary', fill=True), value_node], 12, align='start')


def confirm_step(x):
    kind = col('f-cf-kind-v', [show_if(text('f-cf-kind-limit', '지정가', 15, 500), 'mode', 'eq', 0),
                               show_if(text('f-cf-kind-market', '시장가', 15, 500), 'mode', 'eq', 1)], 0, wm='hug')
    rows = [line('f-cf-kind', '주문 방식', kind),
            line('f-cf-price', '가격', numbers_text('f-cf-price-v', lambda n, q: D.won(n['price']))),
            line('f-cf-qty', '수량', by_qty('f-cf-qty-v', lambda q, i: text(i, f'{q}주', 15, 500, num=True))),
            line('f-cf-amount', '주문 금액', numbers_text('f-cf-amount-v', lambda n, q: D.won(n['amount']), 18, 700)),
            line('f-cf-fee', '수수료·세금 (추정)', numbers_text('f-cf-fee-v', lambda n, q: f"약 {D.won(n['fee'])}")),
            line('f-cf-left', '주문 뒤 남는 금액', numbers_text('f-cf-left-v', lambda n, q: D.won(n['left'])))]
    body = app_body('f-cf-body', [
        inst('f-cf-step', 'ds-step', 140, 21, values={'Step': 'Confirm'}),
        by_qty('f-cf-q', lambda q, i: question(i, f'삼성전자 {q}주를 매수할까요?')),
        soft('f-cf-sum', rows, 14),
        show_if(text('f-cf-market', '시장가는 체결 가격이 위 가격과 조금 다를 수 있어요', 14, 400, 'secondary', fill=True),
                'mode', 'eq', 1),
        text('f-cf-virtual', '가상 주문이라 실제 증권사로 나가지 않아요', 14, 400, 'muted', fill=True)],
        20, pad=(8, 16, 140, 16))
    go = [show_if(button('f-cf-buy', '매수하기', link={'frame': 'f-result'}), 'qty', 'lt', 12),
          show_if(button('f-cf-buy-big', '매수하기', link={'overlay': 'ov-big'}), 'qty', 'gt', 5)]
    return app_screen('f-confirm', '흐름 · ③ 확인', PAGE, x, 0, [
        app_header('f-cf-head', '주문 확인', back='f-qty'), body, bottom('f-cf-bottom', go)], bg='surface')
