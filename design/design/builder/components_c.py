"""List pieces: SymbolMark (face tile), ListRow, status icon tile and StackBar."""
from . import data_series as S
from .base import T, col, inst, stack, text
from .charts import stack_bar
from .components_a import finish, register, tprop, vprop
from .icons import icon, icon_src, image
from .tokens import TOKENS

TONES = ['Blue', 'Teal', 'Rust', 'Violet', 'Plum', 'Green', 'Ochre', 'Slate']
MARK_FONT = {'Small': 14, 'Medium': 17, 'Large': 20}


def tone(n):
    """1-based markPalette index → Tone value."""
    return TONES[n - 1]


def mark():
    cid = 'ds-mark'
    sz = TOKENS['mark_size']
    n = stack(cid, 'SymbolMark', [text('ds-mark-letter', '삼', 17, 700, 'surface', align='center',
                                       style={'lineHeight': 1})],
              'row', 0, 0, 'center', 'center', w=sz['medium'], h=sz['medium'], wm='fixed', hm='fixed',
              style={'background': T('mark-1'), 'borderRadius': T('radius-pill')})
    props = [vprop(cid, 'Tone', TONES), vprop(cid, 'Size', ['Medium', 'Small', 'Large']),
             tprop(cid, 'Letter', 'ds-mark-letter')]
    main = {'Tone': 'Blue', 'Size': 'Medium'}

    def ov(v):
        px = sz[v['Size'].lower()]
        return {cid: {'width': px, 'height': px, 'style': {'background': T(f"mark-{TONES.index(v['Tone']) + 1}")}},
                'ds-mark-letter': {'style': {'fontSize': MARK_FONT[v['Size']]}}}
    finish(n, cid, props, main, ov)
    return register(n, '얼굴 SymbolMark', '종목·코인의 얼굴: 이름 첫 글자(흰색 굵게)를 둥근 칸에. 색은 종목 코드 해시로 '
                    'markPalette 8색 중 하나라 같은 종목은 늘 같은 색. 회사 로고는 쓰지 않아요. 32 · 40 · 48.')


TREND_INK = {'Up': 'profit', 'Down': 'loss', 'Flat': 'secondary', 'NoQuote': 'muted'}


def list_row():
    cid = 'ds-row'
    lead = inst('ds-row-mark', 'ds-mark', 40, 40, name='얼굴', expose=True)
    left = col('ds-row-left', [text('ds-row-name', '삼성전자', 16, 600, fill=True, lint={'max-lines': 1}),
                               text('ds-row-sub', '40주 · 평균 66,850원', 14, 400, 'muted', num=True, fill=True)], 2)
    right = col('ds-row-right', [text('ds-row-value', '2,848,000원', 16, 600, num=True, align='right'),
                                 text('ds-row-rate', '+174,000원 (+6.51%)', 14, 500, 'profit', num=True,
                                      align='right')], 2, wm='hug', align='end')
    n = stack(cid, 'ListRow', [lead, left, right], 'row', 14, (12, 0), 'center', 'between', w=400,
              h=TOKENS['row'], wm='fixed', hover={'opacity': 0.85})
    props = [vprop(cid, 'Trend', list(TREND_INK)), tprop(cid, 'Name', 'ds-row-name'), tprop(cid, 'Sub', 'ds-row-sub'),
             tprop(cid, 'Value', 'ds-row-value'), tprop(cid, 'Rate', 'ds-row-rate'),
             tprop(cid, 'Show value', 'ds-row-right', 'boolean'),
             tprop(cid, 'Face', 'ds-row-mark', 'swap', preferred=['ds-mark', 'ds-status-icon'])]
    main = {'Trend': 'Up'}

    def ov(v):
        o = {'ds-row-rate': {'style': {'color': T(TREND_INK[v['Trend']])}}}
        if v['Trend'] == 'NoQuote':
            o['ds-row-value'] = {'style': {'color': T('muted'), 'fontWeight': 500}}
        return o
    finish(n, cid, props, main, ov)
    return register(n, '목록 줄 ListRow', f"높이 {TOKENS['row']}, 테두리 없음. 왼쪽 얼굴(40), 이름과 작은 설명, 오른쪽 금액과 "
                    '변화. 변화 글자만 상승 빨강·하락 남색. 시세가 없으면 "시세 없음" 회색. 줄 전체를 눌러요.')


STATUS = {  # Status: (tile background, icon, icon color)
    'Waiting': ('primary-soft', 'clock', 'primary'), 'Partial': ('primary-soft', 'clock', 'primary'),
    'Filled': ('fill', 'check', 'text'), 'Canceled': ('fill', 'x', 'muted'),
    'Rejected': ('warning-soft', 'x', 'warning'), 'Checking': ('fill', 'clock', 'muted'),
}


def status_icon():
    cid = 'ds-status-icon'
    n = stack(cid, 'Status icon', [icon('ds-status-icon-glyph', 'clock', 'primary', 20)], 'row', 0, 0, 'center',
              'center', w=40, h=40, wm='fixed', hm='fixed',
              style={'background': T('primary-soft'), 'borderRadius': T('radius-pill')})
    props = [vprop(cid, 'Status', list(STATUS))]
    main = {'Status': 'Waiting'}

    def ov(v):
        bg, name, color = STATUS[v['Status']]
        return {cid: {'style': {'background': T(bg)}}, 'ds-status-icon-glyph': {'src': icon_src(name, color)}}
    finish(n, cid, props, main, ov)
    return register(n, '상태 칸', '주문 줄 왼쪽 둥근 칸(40). 시계 = 기다리는 중·일부 체결, 체크 = 체결, × = 취소(회색)·'
                    '거부(갈색), 흐린 시계 = 확인 중. 빨강·남색은 쓰지 않아요.')


def stackbar():
    cid = 'ds-stackbar'
    img = image('ds-stackbar-img', stack_bar(S.composition()), 640, 12, '내 돈 구성 막대', fit='fill', widthMode='fill')
    n = stack(cid, 'StackBar', [img], 'row', 0, 0, w=640, h=12, wm='fixed', hm='fixed',
              style={'background': T('fill'), 'borderRadius': 6, 'overflow': 'hidden'})
    n['props'] = [tprop(cid, 'Picture', 'ds-stackbar-img', 'boolean')]
    return register(n, '구성 막대 StackBar', '높이 12, 둥근 막대 하나를 몫만큼 나눠요(주문 가능 금액 회색 + 종목마다 얼굴 색). '
                    '막대 아래 같은 내용을 글(이름·금액·%)로 꼭 함께 보여 줘요.')
