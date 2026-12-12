"""상태 모음 추가: 전체 시세 장애 띠, 지정가가 현재가와 멀 때, 마감 동시호가, and the empty/finished pictures
(검색 결과 없음, 주문 없음, 초기화 완료)."""
from . import data as D
from .base import inst, soft, text
from .stock_parts import price_head
from .web_shell import kv, muted


def outage(banner):
    return [banner('st-out-b', 'Warning', '지금 시세를 받지 못하고 있어요 · 가격이 멈춰 있을 수 있어요'),
            text('st-out-n', '증권사 시세 연결 전체에 문제가 있을 때만 모든 화면 맨 위에 띠 하나를 보여요. 한 종목만 늦으면 '
                 '그 종목 화면과 주문 칸에만 알려요.', 15, 400, 'secondary', fill=True)]


def far_price():
    far = round(D.STOCK['price'] * 0.88, -2)
    return [soft('st-far-sum', [kv('st-far-p', '가격', f'지정가 {D.won(far)}'), kv('st-far-f', '수수료·세금 (추정)', '약 1,190원')],
                 10),
            text('st-far-w', f'지금 가격 {D.won(D.STOCK["price"])}보다 12% 낮아요. 이 가격이 맞는지 한 번 더 봐 주세요.', 15, 500,
                 'warning', fill=True),
            muted('st-far-n', '막지는 않아요. 시장가에는 보이지 않아요.')]


def closing_auction():
    return [price_head('st-auc-p', '마감 동시호가 중 · 15:30에 체결', 36),
            text('st-auc-n', '15:20부터 15:30까지 받은 주문은 15:30에 한꺼번에 체결돼요. 주문은 그대로 받아요.', 15, 400,
                 'secondary', fill=True)]


def no_results(art, btn):
    return [inst('st-nores-in', 'ds-search', 358, 56, {'ds-search-value': {'text': 'ㅋㅋㅋ전자'}}, wm='fill'),
            art('st-nores-art', 'NoResults'),
            text('st-nores-t', '"ㅋㅋㅋ전자"와 맞는 종목이 없어요', 18, 700, fill=True),
            muted('st-nores-d', '이름을 줄이거나 종목 코드 여섯 자리로 찾아보세요.', 15)]


def no_orders(art, btn):
    return [art('st-noord-art', 'NoOrders'),
            text('st-noord-t', '아직 주문이 없어요', 18, 700, fill=True),
            muted('st-noord-d', '종목 화면의 [매수]로 첫 주문을 넣으면 여기서 접수 → 체결을 따라가요.', 15),
            btn('st-noord-go', '종목 찾아보기', 'Secondary', 'Medium', 'app-search')]


def reset_done(art, btn):
    return [art('st-reset-art', 'ResetDone'),
            text('st-reset-t', f'{D.won(D.OPENING)}으로 다시 시작했어요', 18, 700, fill=True),
            muted('st-reset-d', '보유 종목과 주문 내역을 지웠어요. 계좌 규칙은 그대로예요.', 15),
            btn('st-reset-go', '홈으로', 'Primary', 'Medium', 'app-home')]


def states(banner, btn, art):
    return [
        ('전체 시세 장애', 'broker.health가 시세 연결 장애일 때만. 화면 맨 위 띠 하나, 정상이면 아무것도 없어요.', 'out',
         lambda: outage(banner)),
        ('지정가가 현재가와 멀어요', '확인 단계에서 지정가가 현재가와 ±10% 넘게 다를 때 경고 한 줄. 막지 않고 시장가는 제외.',
         'far', far_price),
        ('마감 동시호가', '15:20~15:30. 장 시간 한 줄이 "마감 동시호가 중 · 15:30에 체결"로 바뀌어요.', 'auc', closing_auction),
        ('검색 결과 없음', '검색어와 맞는 종목이 없을 때. 작은 그림 + 다르게 찾는 방법 한 줄.', 'nores',
         lambda: no_results(art, btn)),
        ('주문 없음', '주문 내역이 비었을 때. 작은 그림 + 첫 주문으로 가는 버튼 하나.', 'noord', lambda: no_orders(art, btn)),
        ('계좌 초기화 완료', '내 정보에서 초기화한 뒤. 끝났다는 그림과 홈으로 가는 버튼.', 'reset', lambda: reset_done(art, btn)),
    ]
