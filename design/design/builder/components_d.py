"""Bigger pieces: bottom sheet, status banner and order result."""
from .base import T, col, ellipse_dot, inst, rect, row, stack, text
from .components_a import finish, register, tprop, vprop


def sheet():
    cid = 'ds-sheet'
    handle = row('ds-sheet-handle-row', [rect('ds-sheet-handle', 40, 5, {'background': T('line-strong'),
                                                                         'borderRadius': 3})], justify='center')
    body = col('ds-sheet-body', [text('ds-sheet-body-text', '내용이 들어가는 자리예요', 15, 400, 'secondary', fill=True)],
               12, name='내용 (slot)')
    btn = inst('ds-sheet-button', 'ds-button', 350, 56, {'ds-button-label': {'text': '확인했어요'}},
               {'Variant': 'Primary'}, wm='fill', name='시트 버튼', expose=True)
    n = stack(cid, 'Bottom sheet', [handle, text('ds-sheet-title', '지정가와 시장가', 22, 700, fill=True), body, btn],
              'column', 20, (12, 24, 32, 24), w=390, h=320, wm='fixed',
              style={'background': T('surface'), 'borderRadius': f"{T('radius-sheet')} {T('radius-sheet')} 0 0",
                     'boxShadow': '0 -8px 24px #161b2214'})
    n['props'] = [tprop(cid, 'Title', 'ds-sheet-title'), tprop(cid, 'Body', 'ds-sheet-body', 'slot'),
                  tprop(cid, 'Show button', 'ds-sheet-button', 'boolean')]
    return register(n, '바텀시트', '위 모서리 24, 손잡이, 제목 22 굵게, 내용 자리(slot), 아래 56 버튼. 휴대폰 폭의 주문, '
                    '종목 자세히, 설명에 써요.')


BANNER = {'Info': ('fill', 'secondary', 'muted'), 'Warning': ('warning-soft', 'warning', 'warning'),
          'Closed': ('fill', 'secondary', 'line-strong'), 'Error': ('warning-soft', 'text', 'warning')}


def banner():
    cid = 'ds-banner'
    msg = col('ds-banner-text', [text('ds-banner-message', '시세가 늦게 들어오고 있어요 · 14:02:10 기준 가격이에요', 15, 500,
                                      'warning', fill=True),
                                 text('ds-banner-action', '다시 불러오기', 14, 600, 'primary-text')], 4)
    n = stack(cid, 'Banner', [ellipse_dot('ds-banner-dot', 8, 'warning', style={'background': T('warning'),
                                                                                'marginTop': 8}), msg],
              'row', 12, (14, 18), 'start', w=360, h=52, wm='fixed',
              style={'background': T('warning-soft'), 'borderRadius': T('radius-card')})
    props = [vprop(cid, 'Kind', list(BANNER)), tprop(cid, 'Message', 'ds-banner-message'),
             tprop(cid, 'Action', 'ds-banner-action'), tprop(cid, 'Show action', 'ds-banner-action', 'boolean')]
    main = {'Kind': 'Warning'}

    def ov(v):
        bg, ink, dot = BANNER[v['Kind']]
        return {cid: {'style': {'background': T(bg)}}, 'ds-banner-message': {'style': {'color': T(ink)}},
                'ds-banner-dot': {'style': {'background': T(dot)}}}
    finish(n, cid, props, main, ov)
    return register(n, '상태 띠', '문제가 있을 때만 보이는 한 줄 + 다음에 할 일. 정상일 때는 없어요. 장 마감·연결 중은 회색, '
                    '지연·오류는 갈색(빨강 아님).')


RESULT = {  # State: (status tile, title, body)
    'Waiting': ('Waiting', '주문을 받았어요', '71,200원 이하로 팔려는 사람이 나오면 바로 사요. 오늘 장이 끝날 때까지 '
                '체결되지 않으면 자동으로 취소돼요.'),
    'Filled': ('Filled', '삼성전자를 샀어요', '71,200원에 체결됐어요. 홈의 보유 종목에 바로 넣었어요.'),
    'Rejected': ('Rejected', '주문하지 못했어요', '한 번에 100만 원까지 주문할 수 있어요. 수량을 14주 이하로 줄여 다시 '
                 '주문해 주세요.'),
}


def order_result():
    cid = 'ds-result'
    track = row('ds-result-track', [text('ds-result-step-1', '접수', 14, 600, 'text'),
                                    text('ds-result-arrow', '→', 14, 500, 'muted'),
                                    text('ds-result-step-2', '체결 기다리는 중', 14, 500, 'muted')], 8, justify='center')
    kids = [inst('ds-result-mark', 'ds-status-icon', 40, 40, values={'Status': 'Waiting'}, name='상태 칸'),
            text('ds-result-title', RESULT['Waiting'][1], 24, 700, align='center', fill=True),
            text('ds-result-body', RESULT['Waiting'][2], 16, 400, 'secondary', align='center', fill=True), track]
    n = stack(cid, 'Order result', kids, 'column', 14, (24, 8), 'center', w=350, h=260, wm='fixed')
    props = [vprop(cid, 'State', list(RESULT))]
    main = {'State': 'Waiting'}

    def ov(v):
        status, title, body = RESULT[v['State']]
        o = {'ds-result-mark': {'values': {'Status': status}}, 'ds-result-title': {'text': title},
             'ds-result-body': {'text': body}}
        if v['State'] == 'Filled':
            o['ds-result-step-2'] = {'text': '체결', 'style': {'color': T('text'), 'fontWeight': 600}}
        if v['State'] == 'Rejected':
            o['ds-result-track'] = {'hidden': True}
        return o
    finish(n, cid, props, main, ov)
    n.update(transition={'type': 'ease', 'ease': 'easeOut', 'duration': 240},
             interactions=[{'on': 'delay', 'from': {'State': 'Waiting'}, 'to': {'State': 'Filled'}, 'delay': 2600}])
    return register(n, '주문 결과', '보낸 뒤 화면이 실제 상태를 따라가요: 접수 → 체결. 미리보기에서는 2.6초 뒤 체결로 바뀌어요'
                    '(실제는 계좌 SSE order 이벤트). 거부는 이유와 다음 할 일.')
