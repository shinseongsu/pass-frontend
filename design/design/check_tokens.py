"""Token checks for check_design.py: the document tokens match packages/tokens/src (2026-12-12 system), numbers stay
numbers, and nothing of the old ink-primary system (#1f242c, accent-*) is left."""
import json
import os
import re

SRC = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'packages', 'tokens', 'src')
OLD = ['#1f242c', '#205fc8', 'accent']


def _src(name):
    with open(os.path.join(SRC, name), encoding='utf-8') as f:
        return f.read()


def kebab(name):
    return re.sub(r'([A-Z])', lambda m: '-' + m.group(1).lower(), name)


def check(doc, errors):
    toks = {t['id']: t for t in doc.get('tokens', [])}
    colors = dict(re.findall(r"(\w+):\s*'(#[0-9a-fA-F]{6})'", _src('color.ts')))
    for name, value in colors.items():
        t = toks.get(kebab(name))
        if not t or t['value'].lower() != value.lower():
            errors.append(f'token {kebab(name)} should be {value} (tokens/src/color.ts)')
    for key, want in [('primary', '#1b64f2'), ('buy', colors.get('profit')), ('sell', colors.get('loss'))]:
        if toks.get(key, {}).get('value') != want:
            errors.append(f'token {key} should be {want}')
    sizes = dict(re.findall(r'(\w+):\s*(\d+)', re.search(r'size:\s*\{([^}]*)\}', _src('scale.ts')).group(1)))
    for k, v in sizes.items():
        if toks.get(f'font-size-{k}', {}).get('value') != int(v):
            errors.append(f'token font-size-{k} should be {v}')
    for t in toks.values():
        if t['kind'] == 'number' and (isinstance(t['value'], bool) or not isinstance(t['value'], (int, float))):
            errors.append(f'token {t["id"]} is {t["value"]!r}; number tokens must be JSON numbers')
    for b, h in [('large', 56), ('medium', 48), ('small', 44)]:
        if toks.get(f'button-height-{b}', {}).get('value') != h:
            errors.append(f'token button-height-{b} should be {h}')
    raw = json.dumps(doc).lower()
    for old in OLD:
        if old in raw:
            errors.append(f'old design value {old} is still in page.json')
