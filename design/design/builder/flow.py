"""흐름 canvas page: guide board, 첫 로그인, 시작 안내, 주문 3단계, 결과, 확인 오버레이."""
from . import data as D
from .app_more import overlay_frame, sheet
from .base import act, card, col, inst, on_tap, row, stack, text
from .boards import app_body, app_screen, board, h1, para
from .flow_steps import PAGE, bottom, button, confirm_step, price_content, price_step, qty_step
from .proto import numbers_text, pct_of_cash

STEPS = [('f-login', '① 로그인'), ('f-welcome', '② 시작 안내 (처음 한 번)'), ('app-home', '③ 홈 · 내 돈 먼저'),
         ('app-search', '④ 종목 찾기'), ('app-stock', '⑤ 종목 · [매수] → 주문 바텀시트'), ('f-price', '⑥ 가격'),
         ('f-qty', '⑦ 수량'), ('f-confirm', '⑧ 확인 (주문 가능 금액의 50% 이상이면 한 번 더)'),
         ('f-result', '⑨ 결과 · 접수 → 체결을 따라감'), ('app-home', '⑩ 홈으로')]


def guide():
    links = [text(f'flow-guide-{i}', label, 16, 500, 'text', link={'frame': fid}, hover={'opacity': 0.7})
             for i, (fid, label) in enumerate(STEPS)]
    return board('flow-guide', '흐름 안내', PAGE, 0, 0, 480, [
        h1('flow-guide-t', '주문 흐름'),
        para('flow-guide-d', '미리보기(⌘P)를 열고 로그인 화면부터 눌러 보세요. 아래 줄을 누르면 그 화면으로 바로 가요.'),
        col('flow-guide-list', links, 10),
        para('flow-guide-v', '미리보기 상태: tick(지정가 −100·0·+100원), mode(0 지정가 · 1 시장가), qty(0·1·5·12·14주). '
             '가격과 수량을 바꾸면 주문 금액·수수료·남는 금액이 함께 바뀌어요. 12주 이상은 주문 가능 금액의 50%가 넘어 '
             '한 번 더 확인해요. 새로 고침하면 처음 값으로 돌아가요.', size=14)])


def login(x):
    body = app_body('f-login-body', [
        text('f-login-logo', 'pass', 32, 700, 'primary'), text('f-login-t', '로그인', 28, 700, fill=True),
        inst('f-login-email', 'ds-input', 350, 110, {'ds-input-label': {'text': '이메일'},
             'ds-input-value': {'text': 'you@example.com'}, 'ds-input-unit': {'hidden': True},
             'ds-input-helper': {'hidden': True}}, wm='fill'),
        inst('f-login-pw', 'ds-input', 350, 110, {'ds-input-label': {'text': '비밀번호'},
             'ds-input-value': {'text': '••••••••••'}, 'ds-input-unit': {'hidden': True},
             'ds-input-helper': {'hidden': True}}, {'State': 'Focus'}, wm='fill'),
        button('f-login-go', '로그인', 'Primary', {'frame': 'f-welcome'}),
        row('f-login-more', [text('f-login-join', '처음이에요? 가입하기', 14, 500, 'secondary'),
                             text('f-login-forgot', '비밀번호 찾기', 14, 500, 'secondary')], 16, justify='between')],
        20, pad=(56, 16, 40, 16))
    return app_screen('f-login', '흐름 · 로그인', PAGE, x, 0, [body], bg='surface')


def welcome(x):
    points = ['실제 시세로 사고팔아요', '실제 돈은 들어가지도 나가지도 않아요', '수수료와 세금도 실제처럼 빠져요 (추정)']
    body = app_body('f-welcome-body', [
        inst('f-welcome-art', 'ds-illust', 120, 120, values={'Kind': 'Welcome'}, name='그림 · 첫 방문'),
        text('f-welcome-t', f'가상 돈 {D.won(D.OPENING)}으로\n시작해요', 28, 700, fill=True, style={'lineHeight': 1.35}),
        para('f-welcome-d', '실제 증권사에서 쓰는 말과 순서 그대로 연습하는 계좌예요.', size=16),
        col('f-welcome-list', [text(f'f-welcome-p{i}', f'· {p}', 17, 500, fill=True) for i, p in enumerate(points)], 12)],
        24, pad=(56, 16, 140, 16))
    return app_screen('f-welcome', '흐름 · 시작 안내', PAGE, x, 0,
                      [body, bottom('f-welcome-bottom', [button('f-welcome-go', '시작하기', 'Primary', {'frame': 'app-home'})])],
                      bg='surface')


def reset(node):
    return on_tap(node, act('qty', 'set', 0), act('tick', 'set', 0), act('mode', 'set', 0))


def result(x):
    body = app_body('f-result-body', [inst('f-result-card', 'ds-result', 350, 260, values={'State': 'Waiting'}, wm='fill'),
                                      text('f-result-note', '주문 내역에서 언제든 취소할 수 있어요', 14, 400, 'muted',
                                           align='center', fill=True)], pad=(96, 16, 180, 16))
    home = reset(stack('f-result-home-wrap', '홈으로', [button('f-result-home', '확인', 'Primary')], 'column', 0, 0,
                       w=358, h=56, wm='fill', link={'frame': 'app-home'}))
    orders = reset(stack('f-result-orders-wrap', '주문 내역', [button('f-result-orders', '주문 내역 보기', 'Subtle')],
                         'column', 0, 0, w=358, h=56, wm='fill', link={'frame': 'app-orders'}))
    return app_screen('f-result', '흐름 · ④ 결과', PAGE, x, 0, [body, bottom('f-result-bottom', [home, orders])],
                      bg='surface')


def big_order_overlay(x, y):
    box = card('ov-big-card', [
        text('ov-big-t', '주문 가능 금액의 절반이 넘어요', 22, 700, fill=True),
        numbers_text('ov-big-amount', lambda n, q: f"{D.won(n['amount'])} · 주문 가능 금액의 {pct_of_cash(n)}", 16, 600),
        text('ov-big-d', '실제 증권사도 큰 주문은 한 번 더 물어봐요. 금액이 맞으면 매수해 주세요.', 15, 400, 'secondary',
             fill=True),
        row('ov-big-btns', [
            inst('ov-big-back', 'ds-button', 150, 56, {'ds-button-label': {'text': '다시 볼게요'}}, {'Variant': 'Secondary'},
                 wm='fill', link={'close': True}),
            inst('ov-big-go', 'ds-button', 150, 56, {'ds-button-label': {'text': '매수하기'}}, {'Variant': 'Buy'},
                 wm='fill', link={'frame': 'f-result'})], 8)], 16, pad=24,
        style={'boxShadow': '0 20px 64px #161b2229'}, wm='fixed', w=340)
    return overlay_frame('ov-big', '오버레이 · 큰 주문 확인', PAGE, x, y, box, placement='center', h=300)


def price_help_overlay(x, y):
    kids = [text('ov-help-limit', '지정가 · 가격 정하기', 16, 600, fill=True),
            text('ov-help-limit-d', '정한 가격이나 더 좋은 가격에만 사고팔아요. 맞는 사람이 없으면 기다려요.', 14, 400,
                 'secondary', fill=True),
            text('ov-help-market', '시장가 · 지금 가격', 16, 600, fill=True),
            text('ov-help-market-d', '지금 가격에 바로 사고팔아요. 체결 가격은 조금 달라질 수 있어요.', 14, 400, 'secondary',
                 fill=True)]
    s = sheet('ov-price-help', '지정가와 시장가', kids, '확인했어요')
    s['link'] = {'close': True}
    return overlay_frame('ov-price-help', '오버레이 · 지정가 설명', PAGE, x, y, s)


def order_sheet_overlay(x, y):
    """휴대폰 폭의 주문: [매수]를 누르면 같은 가격 단계가 바텀시트로 올라와요. 다음은 ② 수량."""
    kids = price_content('ov-order-p') + [button('ov-order-next', '다음', link={'frame': 'f-qty'})]
    s = sheet('ov-order', '삼성전자 매수', kids, show_button=False)
    return overlay_frame('ov-order', '오버레이 · 주문 바텀시트', PAGE, x, y, s, h=640)


def build():
    xs = [560 + i * 480 for i in range(6)]
    return [guide(), login(xs[0]), welcome(xs[1]), price_step(xs[2]), qty_step(xs[3]), confirm_step(xs[4]),
            result(xs[5]), big_order_overlay(xs[2], 1100), price_help_overlay(xs[3], 1100),
            order_sheet_overlay(xs[4], 1100)]
