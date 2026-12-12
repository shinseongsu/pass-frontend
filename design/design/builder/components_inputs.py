"""Inputs: labelled field (이메일·비밀번호·주문 금액), big search field and the price/quantity stepper with −/+."""
from .base import T, col, stack, text
from .components_a import finish, register, tprop, vprop
from .icons import icon
from .tokens import TOKENS

H = TOKENS['control']


def text_input():
    cid = 'ds-input'
    field = stack('ds-input-field', '입력 칸', [
        text('ds-input-value', '12', 18, 600, num=True, fill=True),
        text('ds-input-unit', '주', 16, 500, 'secondary')],
        'row', 8, (0, 16), 'center', 'between', w=320, h=H, wm='fill', hm='fixed',
        style={'background': T('surface'), 'border': f"1px solid {T('line-strong')}",
               'borderRadius': T('radius-control')})
    kids = [text('ds-input-label', '수량', 14, 600, 'secondary'), field,
            text('ds-input-helper', '최대 14주까지 살 수 있어요', 14, 400, 'muted', fill=True)]
    n = stack(cid, 'Input', kids, 'column', 8, 0, w=320, h=110, wm='fixed')
    props = [vprop(cid, 'State', ['Default', 'Focus', 'Error']), tprop(cid, 'Label', 'ds-input-label'),
             tprop(cid, 'Value', 'ds-input-value'), tprop(cid, 'Unit', 'ds-input-unit'),
             tprop(cid, 'Helper', 'ds-input-helper'), tprop(cid, 'Show helper', 'ds-input-helper', 'boolean')]
    main = {'State': 'Default'}

    def ov(v):
        c = 'primary' if v['State'] == 'Focus' else 'warning'
        o = {'ds-input-field': {'style': {'border': f'1px solid {T(c)}', 'boxShadow': f'0 0 0 1px {T(c)}'}}}
        if v['State'] == 'Error':
            o['ds-input-helper'] = {'style': {'color': T('warning')}}
        return o
    finish(n, cid, props, main, ov)
    return register(n, '입력 Input', f'높이 {H}, 모서리 12, 흰 바탕 + 진한 선. 포커스는 파란 테두리, 틀리면 갈색 테두리와 '
                    '아래 한 줄(고칠 값을 알려 줘요). 단위(원·주)는 칸 안 오른쪽.')


def search_field():
    cid = 'ds-search'
    kids = [icon('ds-search-icon', 'search', 'muted', 22),
            text('ds-search-value', '삼성', 17, 500, fill=True, lint={'max-lines': 1}),
            icon('ds-search-clear', 'x', 'muted', 20)]
    n = stack(cid, 'Search', kids, 'row', 12, (0, 18), 'center', w=600, h=56, wm='fixed', hm='fixed',
              style={'background': T('fill'), 'borderRadius': T('radius-card')})
    props = [vprop(cid, 'State', ['Typed', 'Empty']), tprop(cid, 'Value', 'ds-search-value')]
    main = {'State': 'Typed'}

    def ov(v):
        return {'ds-search-value': {'text': '종목 이름이나 코드, 초성', 'style': {'color': T('muted'), 'fontWeight': 400}},
                'ds-search-clear': {'hidden': True}}
    finish(n, cid, props, main, ov)
    return register(n, '검색 칸', '높이 56, 회색 바탕, 테두리 없음. 왼쪽 돋보기, 글자를 넣으면 오른쪽 지우기(×).')


def _square(id, name):
    return stack(id, name, [icon(f'{id}-icon', name, 'text', 22)], 'row', 0, 0, 'center', 'center', w=52, h=52,
                 wm='fixed', hm='fixed', style={'background': T('surface'), 'borderRadius': T('radius-control'),
                                                'boxShadow': '0 1px 2px #161b220a'}, press={'scale': 0.95})


def stepper():
    cid = 'ds-stepper'
    mid = col('ds-stepper-mid', [
        text('ds-stepper-value', '71,200원', 28, 700, num=True, align='center', fill=True, lint={'max-lines': 1}),
        text('ds-stepper-sub', '현재가와 같아요', 13, 500, 'secondary', align='center', fill=True)], 0, align='center')
    n = stack(cid, 'Stepper', [_square('ds-stepper-minus', 'minus'), mid, _square('ds-stepper-plus', 'plus')],
              'row', 8, 8, 'center', 'between', w=360, h=84, wm='fixed', hm='fixed',
              style={'background': T('fill'), 'borderRadius': T('radius-card')})
    props = [vprop(cid, 'State', ['Default', 'Error']), tprop(cid, 'Value', 'ds-stepper-value'),
             tprop(cid, 'Sub', 'ds-stepper-sub')]
    main = {'State': 'Default'}

    def ov(v):
        return {cid: {'style': {'boxShadow': f"inset 0 0 0 2px {T('warning')}"}},
                'ds-stepper-sub': {'style': {'color': T('warning')}}}
    finish(n, cid, props, main, ov)
    return register(n, '숫자 고르기 Stepper', '가격·수량의 큰 숫자(28 굵게)와 양옆 52 버튼(−/+). 가격은 호가 단위만큼, 수량은 '
                    '1주씩 움직여요. 아래 한 줄은 현재가와의 차이나 고칠 값.')
