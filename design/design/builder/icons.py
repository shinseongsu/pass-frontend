"""Small line icons (24 grid, 2px round strokes) drawn for pass, plus a helper that turns SVG into an image node.

Our own simple drawings in a Lucide-like line style; no brand icons. SVG cannot read CSS variables, so colors are
the token hex values (tokens.hexof).
"""
import base64

from .base import uid
from .tokens import hexof

PATHS = {
    'home': '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    'search': '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    'coin': '<circle cx="12" cy="12" r="9"/><path d="M12 7v10M9.5 9.5h5M9.5 14.5h5"/>',
    'orders': '<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>',
    'menu': '<path d="M4 6h16M4 12h16M4 18h16"/>',
    'user': '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    'logout': '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    'bell': '<path d="M6 9a6 6 0 0 1 12 0c0 6 3 8 3 8H3s3-2 3-8M10.3 21a2 2 0 0 0 3.4 0"/>',
    'clock': '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    'check': '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    'x': '<path d="M6 6l12 12M18 6 6 18"/>',
    'chevron': '<path d="m9 6 6 6-6 6"/>',
    'back': '<path d="m15 6-6 6 6 6"/>',
    'plus': '<path d="M12 5v14M5 12h14"/>',
    'minus': '<path d="M5 12h14"/>',
    'chart': '<path d="M4 4v16h16"/><path d="m7 15 4-4 3 3 5-6"/>',
    'reset': '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
}


def data_uri(svg):
    return 'data:image/svg+xml;base64,' + base64.b64encode(svg.encode()).decode()


def icon_src(name, color='secondary', stroke=2):
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="{hexof(color)}" '
           f'stroke-width="{stroke}" stroke-linecap="round" stroke-linejoin="round">{PATHS[name]}</svg>')
    return data_uri(svg)


def image(id, src, w, h, alt='', fit='contain', **kw):
    n = {'id': uid(id), 'type': 'image', 'name': kw.pop('name', alt or '그림'), 'x': 0, 'y': 0, 'width': w,
         'height': h, 'src': src, 'imageFit': fit, 'alt': alt}
    n.update(kw)
    return n


def icon(id, name, color='secondary', size=20, **kw):
    return image(id, icon_src(name, color), size, size, '', name=f'아이콘 · {name}', **kw)
