"""Builds the Michelangelo design file for pass 화면 기획 v2 (dashboard/docs/화면-기획-v2.md).

Canvas pages: 표지 / 디자인 시스템 / 웹 화면 (1440 + 390) / 앱 화면 (390) / ▶ 흐름 (주문 3단계 프로토타입) / 상태 모음.
Colors, type, spacing, radius and component sizes come from dashboard/packages/tokens/src (2026-12-12 system).
Numbers are made-up examples shaped like the real API answers (builder/data.py).

usage: python3 design/build_design.py           (writes design/page.json; refuses to overwrite unless --force)
       python3 design/check_design.py           (checks ids, references, variants, links, tokens)
"""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
OUT = os.path.join(HERE, 'page.json')

from builder import (app_main, app_more, components_a, components_b, components_c, components_d,  # noqa: E402
                     components_inputs, components_nav, cover, flow, illust, proto, returns, states, system, tokens,
                     web_home, web_more, web_stock)

PAGES = [('page-cover', '표지'), ('page-system', '디자인 시스템'), ('page-web', '웹 화면 (1440 · 390)'),
         ('page-app', '앱 화면 (390)'), ('page-flow', '▶ 흐름 (클릭 프로토타입 · ⌘P)'), ('page-states', '상태 모음')]
TEXT_LINT = {
    'rules': {'max-lines': 'off', 'no-clip': 'error', 'no-overflow': 'error', 'no-escape': 'warn',
              'min-font-size': ['warn', 12], 'max-length': 'off'},
    'fontScales': [1, 1.3],
    'lengthScales': [1, 1.3],
}
MAKERS = [components_a.button, components_a.badge, components_b.segmented, components_b.period,
          components_b.step_indicator, components_inputs.text_input, components_inputs.search_field,
          components_inputs.stepper, components_c.mark, components_c.status_icon, components_c.list_row,
          components_c.stackbar, components_d.sheet, components_d.banner, components_d.order_result,
          components_nav.topbar, components_nav.tabbar, illust.illustration]


def clean(n):
    if 'pin' in n:
        n['pin'] = {k: v for k, v in n['pin'].items() if v is not None}
    for c in n.get('children', []):
        clean(c)
    return n


def build():
    t = tokens.read_tokens()
    for make in MAKERS:
        make()
    comps = [c[0] for c in components_a.COMPONENTS]
    flow_nodes = flow.build()
    login = [n for n in flow_nodes if n['id'] == 'f-login']
    rest = [n for n in flow_nodes if n['id'] != 'f-login']
    nodes = login + cover.build() + system.build(t, components_a.COMPONENTS)
    nodes += [web_home.home(), web_home.search(), web_stock.stock(), web_stock.orders(), returns.web(),
              web_more.coin(), web_more.settings()]
    nodes += [app_main.home(), app_main.search(), app_main.stock(), app_more.orders(), app_more.menu(),
              app_more.stock_detail_overlay(), returns.app()]
    nodes += rest + states.build()
    assert all(c in nodes for c in comps)
    return {
        'version': 2,
        'pages': [{'id': i, 'name': n} for i, n in PAGES],
        'theme': 'light',
        'reducedMotion': 'user',
        'pageTransition': {'type': 'fade', 'transition': {'type': 'ease', 'duration': 200}},
        'tokens': tokens.document_tokens(t),
        'textStyles': tokens.text_styles(t),
        'textLint': TEXT_LINT,
        'prototypeVariables': dict(proto.VARIABLES),
        'nodes': [clean(n) for n in nodes],
    }


if __name__ == '__main__':
    if os.path.exists(OUT) and '--force' not in sys.argv:
        sys.exit(f'{OUT} exists; pass --force to rebuild (hand edits made in Michelangelo will be lost)')
    doc = build()
    with open(OUT, 'w', encoding='utf-8') as f:
        json.dump(doc, f, ensure_ascii=False, indent=1)
        f.write('\n')
    print(f'wrote {OUT}: {len(doc["nodes"])} top-level nodes, {os.path.getsize(OUT) // 1024} KB')
