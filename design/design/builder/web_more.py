"""Web 코인 (요약 + 코인 고르기 + 주문 칸) and 내 정보 (섹션마다 흰 판)."""
from . import data as D
from . import data_series as S
from .base import card, col, inst, row, soft, text
from .parts import face, gain_line, hero, list_row
from .web_shell import kv, muted, title, web_page
from .web_stock import side_button

RULES = [('시작 금액', D.won(D.OPENING)), ('수수료', '매수·매도 금액의 0.015%'), ('매도 세금', '매도 금액의 0.20%'),
         ('한 번 주문', '100만 원까지'), ('주문 시간', '정규장 09:00–15:30')]


def coin_summary(id):
    gain = S.COIN_TOTAL - S.COIN_OPENING
    lines = [gain_line(f'{id}-start', '시작 금액보다', f'{D.won(gain, True)} ({D.pct(gain / S.COIN_OPENING * 100)})', gain),
             muted(f'{id}-cash', f'주문 가능 금액 {D.won(S.COIN_CASH)}', 15, num=True)]
    return card(id, [hero(f'{id}-hero', '코인 총자산 · 연습용 가상 돈', D.won(S.COIN_TOTAL), lines)], 0, pad=28,
                name='코인 총자산')


def coin_rows(id, link=None, held=False):
    out = []
    for c in S.coin_rows():
        if held and not c['qty']:
            continue
        unit = c['symbol'][4:]
        sub = f"{c['qty']:g} {unit}" if held else c['symbol']
        value = D.won(c['valuation'] if held else c['price'])
        out.append(list_row(f"{id}-{unit.lower()}", c['name'], c['symbol'], sub, value, D.pct(c['chg']),
                            'Up' if c['chg'] > 0 else 'Down', link))
    return out


def coin_order(id):
    btc = S.coin_rows()[0]
    who = row(f'{id}-who', [face(f'{id}-face', btc['name'], btc['symbol']),
                            col(f'{id}-names', [text(f'{id}-name', btc['name'], 18, 700),
                                                muted(f'{id}-price', D.won(btc['price']), num=True)], 0)], 12)
    chips = row(f'{id}-chips', [inst(f'{id}-c{i}', 'ds-button', 70, 44, {'ds-button-label': {'text': t}},
                                     {'Variant': 'Secondary', 'Size': 'Small'}, wm='fill', name=t)
                                for i, t in enumerate(['10만', '50만', '100만', '최대'])], 8)
    fx = soft(f'{id}-facts', [kv(f'{id}-cash', '주문 가능 금액', D.won(S.COIN_CASH)),
                              kv(f'{id}-qty', '예상 수량', '약 0.0035 BTC'), kv(f'{id}-fee', '수수료 (추정)', '약 250원')], 10)
    field = inst(f'{id}-amount', 'ds-input', 312, 110, {'ds-input-label': {'text': '주문 금액'},
                 'ds-input-value': {'text': '500,000'}, 'ds-input-unit': {'text': '원'},
                 'ds-input-helper': {'text': '시장가로 이 금액만큼 사요'}}, {'State': 'Focus'}, wm='fill')
    return card(id, [
        inst(f'{id}-side', 'ds-seg', 312, 44, {'ds-seg-label-1': {'text': '매수'}, 'ds-seg-label-2': {'text': '매도'}},
             {'Tone': 'Trade'}, wm='fill', name='매수/매도'),
        who, text(f'{id}-q', '얼마어치 살까요?', 24, 700, fill=True), field, chips, fx,
        side_button(f'{id}-next', '다음', 'Buy', 312)], 16, name='코인 주문 칸', position='sticky', pin={'top': 88})


def coin():
    pick = card('web-coin-pick', [title('web-coin-pick-h', '코인 고르기', size=18),
                                  col('web-coin-pick-list', coin_rows('web-coin-pick'), 0)], 8, name='코인 고르기')
    mine = card('web-coin-mine', [title('web-coin-mine-h', '내 코인', size=18),
                                  col('web-coin-mine-list', coin_rows('web-coin-mine', held=True), 0)], 8, name='내 코인')
    return web_page('web-coin', '웹 · 코인', 'Coin', [coin_summary('web-coin-sum'), mine, pick],
                    [coin_order('web-coin-order')], 8000)


def section(id, head, kids, gap=14):
    return card(id, [title(f'{id}-h', head, size=20), *kids], gap, pad=28, name=head)


def settings():
    pid = 'web-settings'
    rules = section(f'{pid}-rules', '계좌 규칙', [kv(f'{pid}-rule-{i}', k, v) for i, (k, v) in enumerate(RULES)] + [
        muted(f'{pid}-rules-how', '실제 시세로 체결해요. 호가를 보지 않고 현재가로 체결해서 실제 증권사와 체결 가격·시점이 '
              '다를 수 있어요.')])
    reset = section(f'{pid}-reset', '계좌 초기화', [
        text(f'{pid}-reset-d', f'보유 종목과 주문 내역을 지우고 {D.won(D.OPENING)}으로 다시 시작해요.', 16, 400, 'secondary',
             fill=True),
        inst(f'{pid}-reset-go', 'ds-button', 160, 48, {'ds-button-label': {'text': '계좌 초기화'}},
             {'Variant': 'Secondary', 'Size': 'Medium'}, name='계좌 초기화')])
    login = section(f'{pid}-login', '로그인 방법', [kv(f'{pid}-email', '이메일', 'm***@example.com'),
                                                kv(f'{pid}-google', 'Google', '연결됨')])
    pw = section(f'{pid}-pw', '비밀번호 변경', [
        inst(f'{pid}-pw-now', 'ds-input', 400, 110, {'ds-input-label': {'text': '지금 비밀번호'},
             'ds-input-value': {'text': '••••••••'}, 'ds-input-unit': {'hidden': True},
             'ds-input-helper': {'hidden': True}}, wm='fill'),
        inst(f'{pid}-pw-new', 'ds-input', 400, 110, {'ds-input-label': {'text': '새 비밀번호'},
             'ds-input-value': {'text': '••••'}, 'ds-input-unit': {'hidden': True},
             'ds-input-helper': {'text': '10자 이상, 글자와 숫자를 섞어 주세요'}}, {'State': 'Focus'}, wm='fill'),
        inst(f'{pid}-pw-go', 'ds-button', 160, 48, {'ds-button-label': {'text': '비밀번호 바꾸기'}},
             {'Size': 'Medium'}, name='비밀번호 바꾸기')])
    leave = section(f'{pid}-leave', '회원 탈퇴', [
        muted(f'{pid}-leave-d', '탈퇴하면 가상계좌와 기록이 모두 지워지고 되돌릴 수 없어요.', 15),
        inst(f'{pid}-leave-go', 'ds-button', 120, 44, {'ds-button-label': {'text': '탈퇴하기'}},
             {'Variant': 'Secondary', 'Size': 'Small'}, name='탈퇴하기')])
    body = col(f'{pid}-col', [text(f'{pid}-t', '내 정보', 28, 700), rules, reset, login, pw, leave], 24, wm='fixed',
               w=720, name='가운데 칸')
    return web_page(pid, '웹 · 내 정보', 'Me', [body], None, 9600, phone={f'{pid}-col': {'widthMode': 'fill'}})
