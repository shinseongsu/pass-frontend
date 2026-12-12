"""Choosing pieces: Segmented (two segments, 국내/미국 · 지정가/시장가 · 매수/매도), period Segmented (four) and the
order step indicator (가격 · 수량 · 확인)."""
from .base import T, stack, text
from .components_a import finish, register, tprop, vprop
from .tokens import TOKENS

RAISED = '0 1px 3px #161b221a'


def _segment(cid, i, label, on):
    return stack(f'{cid}-item-{i}', f'칸 {i}', [
        text(f'{cid}-label-{i}', label, 15, 600 if on else 500, 'text' if on else 'muted', align='center',
             lint={'max-lines': 1})],
        'row', 0, (0, 16), 'center', 'center', w=120, h=TOKENS['segmented'] - 8, wm='fill', hm='fixed',
        style={'background': T('surface') if on else 'transparent', 'borderRadius': 9,
               'boxShadow': RAISED if on else 'none'})


def _track(cid, name, items, w):
    return stack(cid, name, items, 'row', 4, 4, 'center', w=w, h=TOKENS['segmented'], wm='fixed', hm='fixed',
                 style={'background': T('fill'), 'borderRadius': T('radius-control')})


def _pick(cid, count, chosen, ink='text'):
    o = {}
    for i in range(1, count + 1):
        on = i == chosen
        o[f'{cid}-item-{i}'] = {'style': {'background': T('surface') if on else 'transparent',
                                          'boxShadow': RAISED if on else 'none'}}
        o[f'{cid}-label-{i}'] = {'style': {'color': T(ink if on else 'muted'), 'fontWeight': 600 if on else 500}}
    return o


def segmented():
    cid = 'ds-seg'
    n = _track(cid, 'Segmented', [_segment(cid, 1, '국내', True), _segment(cid, 2, '미국', False)], 240)
    props = [vprop(cid, 'Selected', ['First', 'Second']), vprop(cid, 'Tone', ['Neutral', 'Trade']),
             tprop(cid, 'First', f'{cid}-label-1'), tprop(cid, 'Second', f'{cid}-label-2')]
    main = {'Selected': 'First', 'Tone': 'Neutral'}

    def ov(v):
        chosen = 1 if v['Selected'] == 'First' else 2
        ink = 'text' if v['Tone'] == 'Neutral' else ('buy' if chosen == 1 else 'sell')
        return _pick(cid, 2, chosen, ink)
    finish(n, cid, props, main, ov)
    return register(n, '두 칸 선택 Segmented', '높이 44. 회색 트랙 안에서 고른 칸만 흰 바탕과 아주 작은 그림자. 국내/미국, '
                    '지정가/시장가, 전체/기다리는 중. Tone=Trade는 매수/매도: 고른 칸 글자만 빨강·남색.')


PERIODS = ['1주', '1달', '3달', '1년']
PERIOD_KEYS = ['Week', 'Month', 'Quarter', 'Year']


def period():
    cid = 'ds-period'
    n = _track(cid, 'Period', [_segment(cid, i + 1, p, i == 1) for i, p in enumerate(PERIODS)], 320)
    props = [vprop(cid, 'Selected', PERIOD_KEYS)]
    main = {'Selected': 'Month'}
    finish(n, cid, props, main, lambda v: _pick(cid, 4, PERIOD_KEYS.index(v['Selected']) + 1))
    return register(n, '기간 선택', '같은 Segmented의 네 칸 모양(1주·1달·3달·1년). 수익 기록 그래프의 기간.')


STEPS = ['Price', 'Quantity', 'Confirm']


def step_indicator():
    cid = 'ds-step'
    kids = []
    for i, (s, t) in enumerate(zip(STEPS, ['가격', '수량', '확인'])):
        if i:
            kids.append(text(f'ds-step-dot-{i}', '·', 14, 500, 'muted'))
        kids.append(text(f'ds-step-{s.lower()}', t, 14, 700 if i == 0 else 500, 'primary-text' if i == 0 else 'muted'))
    n = stack(cid, 'Step', kids, 'row', 6, 0, 'center', w=140, h=21)
    props = [vprop(cid, 'Step', STEPS)]
    main = {'Step': 'Price'}

    def ov(v):
        cur = STEPS.index(v['Step'])
        return {f'ds-step-{s.lower()}': {'style': {
            'color': T('primary-text' if i == cur else 'secondary' if i < cur else 'muted'),
            'fontWeight': 700 if i == cur else 500}} for i, s in enumerate(STEPS)}
    finish(n, cid, props, main, ov)
    return register(n, '주문 단계 표시', '가격 · 수량 · 확인. 지금 단계만 파란 굵은 글자, 지난 단계는 보조 회색, 남은 단계는 옅게.')
