"""Instances that show each component's variants next to its explanation on the 디자인 시스템 page."""
from .base import inst, row
from .components_a import BADGE, BTN, SIZES
from .components_c import STATUS, TONES
from .components_d import BANNER
from .illust import KINDS

H = {'Large': 56, 'Medium': 48, 'Small': 44}
LABELS = {'Primary': '다음', 'Secondary': '취소', 'Subtle': '자세히', 'Buy': '매수', 'Sell': '매도'}


def g(id, comp, values=None, overrides=None, w=320, h=48, **kw):
    return inst(id, comp, w, h, overrides, values, **kw)


def buttons():
    out = []
    for v in BTN:
        k = v.lower()
        cells = [g(f'gal-btn-{k}-{s.lower()}', 'ds-button', {'Variant': v, 'Size': s},
                   {'ds-button-label': {'text': LABELS[v]}}, 120, H[s]) for s in SIZES]
        cells.append(g(f'gal-btn-{k}-off', 'ds-button', {'Variant': v, 'State': 'Disabled'},
                       {'ds-button-label': {'text': LABELS[v]}}, 120, 56))
        out.append(row(f'gal-btn-{k}', cells, 12, name=v))
    return out


def rows():
    return [g('gal-row-up', 'ds-row', {'Trend': 'Up'}, w=480, h=72),
            g('gal-row-down', 'ds-row', {'Trend': 'Down'}, {
                'ds-row-name': {'text': 'NAVER'}, 'ds-row-sub': {'text': '12주 · 평균 214,000원'},
                'ds-row-value': {'text': '2,418,000원'}, 'ds-row-rate': {'text': '−150,000원 (−5.84%)'},
                'ds-row-mark': {'values': {'Tone': 'Violet'}}, 'ds-row-mark::ds-mark-letter': {'text': 'N'}}, 480, 72),
            g('gal-row-noquote', 'ds-row', {'Trend': 'NoQuote'}, {
                'ds-row-name': {'text': 'KODEX 200'}, 'ds-row-sub': {'text': '46주 · 평균 34,200원'},
                'ds-row-value': {'text': '시세 없음'}, 'ds-row-rate': {'text': '가격을 받으면 바로 계산해요'},
                'ds-row-mark': {'values': {'Tone': 'Teal'}}, 'ds-row-mark::ds-mark-letter': {'text': 'K'}}, 480, 72),
            g('gal-row-order', 'ds-row', {'Trend': 'Flat'}, {
                'ds-row-name': {'text': 'SK하이닉스'}, 'ds-row-sub': {'text': '매수 · 194,000원 · 3주'},
                'ds-row-value': {'text': '기다리는 중'}, 'ds-row-rate': {'text': '14:02'},
                'ds-row-mark': {'componentId': 'ds-status-icon'}}, 480, 72)]


def inputs():
    return [g('gal-input-default', 'ds-input', {'State': 'Default'}, w=320, h=110),
            g('gal-input-focus', 'ds-input', {'State': 'Focus'}, {'ds-input-label': {'text': '주문 금액'},
              'ds-input-value': {'text': '500,000'}, 'ds-input-unit': {'text': '원'},
              'ds-input-helper': {'text': '시장가로 이 금액만큼 사요'}}, w=320, h=110),
            g('gal-input-error', 'ds-input', {'State': 'Error'}, {'ds-input-value': {'text': '30'},
              'ds-input-helper': {'text': '496,000원 부족해요 · 최대 14주까지 살 수 있어요'}}, w=320, h=110)]


def galleries():
    seg = [g('gal-seg-1', 'ds-seg', {'Selected': 'First'}, w=240, h=44),
           g('gal-seg-2', 'ds-seg', {'Selected': 'Second'}, {'ds-seg-label-1': {'text': '지정가'},
                                                             'ds-seg-label-2': {'text': '시장가'}}, 240, 44),
           row('gal-seg-trade', [g(f'gal-seg-t{i}', 'ds-seg', {'Tone': 'Trade', 'Selected': s},
                                   {'ds-seg-label-1': {'text': '매수'}, 'ds-seg-label-2': {'text': '매도'}}, 240, 44)
                                 for i, s in enumerate(['First', 'Second'])], 12)]
    return {
        'ds-button': buttons(),
        'ds-badge': [row('gal-badge', [g(f'gal-badge-{v.lower()}', 'ds-badge', {'Variant': v},
                                         {'ds-badge-label': {'text': {'Neutral': '체결', 'Primary': '기다리는 중',
                                                                      'Warning': '거부됨', 'Buy': '매수',
                                                                      'Sell': '매도'}[v]}}, 80, 24)
                                       for v in BADGE], 8)],
        'ds-seg': seg,
        'ds-period': [g('gal-period', 'ds-period', w=320, h=44)],
        'ds-step': [g(f'gal-step-{s.lower()}', 'ds-step', {'Step': s}, w=140, h=21) for s in ['Price', 'Quantity', 'Confirm']],
        'ds-input': inputs(),
        'ds-search': [g('gal-search-typed', 'ds-search', w=480, h=56),
                      g('gal-search-empty', 'ds-search', {'State': 'Empty'}, w=480, h=56)],
        'ds-stepper': [g('gal-stepper', 'ds-stepper', w=360, h=84),
                       g('gal-stepper-err', 'ds-stepper', {'State': 'Error'}, {'ds-stepper-value': {'text': '71,250원'},
                         'ds-stepper-sub': {'text': '100원 단위로 주문할 수 있어요'}}, 360, 84)],
        'ds-mark': [row(f'gal-mark-{s.lower()}', [g(f'gal-mark-{s.lower()}-{t.lower()}', 'ds-mark', {'Tone': t, 'Size': s},
                                                    w=H[s], h=H[s]) for t in TONES], 12) for s in ['Small', 'Medium', 'Large']],
        'ds-row': rows(),
        'ds-status-icon': [row('gal-status', [g(f'gal-status-{s.lower()}', 'ds-status-icon', {'Status': s}, w=40, h=40)
                                              for s in STATUS], 12)],
        'ds-stackbar': [g('gal-stackbar', 'ds-stackbar', w=640, h=12)],
        'ds-banner': [g(f'gal-banner-{k.lower()}', 'ds-banner', {'Kind': k},
                        {'ds-banner-action': {'hidden': True}} if k in ('Info', 'Closed') else None, 480, 64)
                      for k in BANNER],
        'ds-result': [row('gal-result', [g(f'gal-result-{k.lower()}', 'ds-result', {'State': k}, w=350, h=260)
                                         for k in ['Filled', 'Rejected']], 24)],
        'ds-tabbar': [g(f'gal-tabbar-{k.lower()}', 'ds-tabbar', {'Active': k}, w=390, h=80) for k in ['Home', 'Orders']],
        'ds-illust': [row('gal-illust', [g(f'gal-illust-{k.lower()}', 'ds-illust', {'Kind': k}, w=120, h=120)
                                         for k in KINDS], 16)],
    }
