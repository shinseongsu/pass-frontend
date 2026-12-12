"""Checks design/page.json the way the editor would trip over it: JSON, unique ids, component and variant
references, override keys, links, overlays, slots, prototype variables, tokens (check_tokens.py) and text sizes.

usage: python3 design/check_design.py   (exit 1 when something is wrong)
"""
import json
import os
import re
import sys
from itertools import product

import check_tokens

PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'page.json')
errors, warns = [], []


def walk(nodes, parent=None):
    for n in nodes:
        yield n, parent
        yield from walk(n.get('children', []), n)


def layer_ids(node):
    return {n['id'] for n, _ in walk([node])}


def main():
    with open(PATH, encoding='utf-8') as f:
        doc = json.load(f)
    nodes = doc['nodes']
    every = list(walk(nodes))
    ids = [n['id'] for n, _ in every]
    extra = [v['id'] for n, _ in every for v in n.get('variants', [])]
    extra += [b['id'] for n in nodes for b in n.get('breakpoints', [])]
    seen = set()
    for i in ids + extra:
        if i in seen:
            errors.append(f'duplicate id: {i}')
        seen.add(i)
    pages = {p['id'] for p in doc.get('pages', [])}
    comps = {n['id']: n for n, _ in every if n.get('component')}
    tops = {n['id']: n for n in nodes}
    frames = {i for i, n in tops.items() if n['type'] == 'frame' and not n.get('component') and not n.get('overlay')}
    overlays = {i for i, n in tops.items() if n.get('overlay')}
    tokens = {t['id'] for t in doc.get('tokens', [])}
    variables = set(doc.get('prototypeVariables', {}))
    for n in nodes:
        if n.get('page') not in pages:
            errors.append(f'{n["id"]}: page {n.get("page")} not in pages')

    def combos(c):
        out = [dict(c.get('values', {}))]
        base = out[0]
        return out + [{**base, **v['values']} for v in c.get('variants', [])]

    def check_keys(owner, comp, keys):
        layers = layer_ids(comp)
        for k in keys:
            head, _, tail = k.partition('::')
            if head not in layers:
                errors.append(f'{owner}: override key {k} not in {comp["id"]}')
            elif tail:
                nested = next(x for x, _ in walk([comp]) if x['id'] == head)
                if nested.get('type') != 'instance' or tail not in layer_ids(comps.get(nested['componentId'], {})):
                    errors.append(f'{owner}: nested key {k} not found')

    for c in comps.values():
        props = {p['name']: p for p in c.get('props', [])}
        for p in props.values():
            if p['type'] != 'variant' and p['layer'] not in layer_ids(c):
                errors.append(f'{c["id"]}: prop {p["name"]} layer {p["layer"]} missing')
        vprops = [p for p in props.values() if p['type'] == 'variant']
        if vprops:
            want = [dict(zip([p['name'] for p in vprops], vals)) for vals in product(*[p['values'] for p in vprops])]
            have = [{k: cb.get(k, c['values'].get(k)) for k in props if props[k]['type'] == 'variant'} for cb in combos(c)]
            for w in want:
                if have.count(w) != 1:
                    errors.append(f'{c["id"]}: combination {w} appears {have.count(w)} times')
        for v in c.get('variants', []):
            check_keys(v['id'], c, v.get('overrides', {}))
    for n, parent in every:
        if n['type'] == 'instance':
            c = comps.get(n['componentId'])
            if not c:
                errors.append(f'{n["id"]}: component {n["componentId"]} missing')
                continue
            check_keys(n['id'], c, n.get('overrides', {}))
            if 'values' in n:
                want = {**c.get('values', {}), **n['values']}
                if want not in combos(c):
                    errors.append(f'{n["id"]}: no variant {want} in {c["id"]}')
            for ch in n.get('children', []):
                slots = [p['layer'] for p in c.get('props', []) if p['type'] == 'slot']
                if ch.get('slot', slots[0] if slots else None) not in slots:
                    errors.append(f'{ch["id"]}: slot {ch.get("slot")} not in {c["id"]}')
        lk = n.get('link') or {}
        if 'frame' in lk and lk['frame'] not in frames:
            errors.append(f'{n["id"]}: link to unknown page {lk["frame"]}')
        if 'overlay' in lk and lk['overlay'] not in overlays:
            errors.append(f'{n["id"]}: link to unknown overlay {lk["overlay"]}')
        proto = n.get('prototype', {})
        used = [a['variable'] for a in proto.get('actions', [])] + [a['when']['variable'] for a in proto.get('actions', [])
                                                                    if 'when' in a]
        used += [proto['visible']['variable']] if 'visible' in proto else []
        errors.extend(f'{n["id"]}: unknown prototype variable {v}' for v in used if v not in variables)
        if n['type'] == 'text':
            size = n.get('style', {}).get('fontSize', 16)
            if size < 12:
                warns.append(f'{n["id"]}: font {size}px')
            if n.get('heightMode') != 'hug':
                warns.append(f'{n["id"]}: text height not hug')
            if not n.get('text', '').strip():
                warns.append(f'{n["id"]}: empty text')
    for t in set(re.findall(r'var\(--token-([a-z0-9-]+)\)', json.dumps(doc))):
        if t not in tokens:
            errors.append(f'unknown token {t}')
    for n in nodes:
        for b in n.get('breakpoints', []):
            keys = b.get('overrides', {})
            layers = layer_ids(n)
            for k in keys:
                if k.partition('::')[0] not in layers:
                    errors.append(f'{b["id"]}: override key {k} not in page')
    check_tokens.check(doc, errors)
    print(f'nodes {len(ids)}, components {len(comps)}, variants {len(extra)}, pages {len(frames)}, '
          f'overlays {len(overlays)}, tokens {len(tokens)}')
    for w in warns:
        print('warn:', w)
    for e in errors:
        print('error:', e)
    print('OK' if not errors else f'{len(errors)} errors')
    return 1 if errors else 0


if __name__ == '__main__':
    sys.exit(main())
