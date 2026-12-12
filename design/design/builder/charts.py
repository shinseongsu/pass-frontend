"""Charts drawn as SVG images from the example data: small trend line, area chart, daily change bars, today's
price range and the composition bar. Only data the API has (daily closes, quote) — no invented price history."""
from . import data as D
from . import data_series as S
from .icons import data_uri, image
from .tokens import hexof

SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" preserveAspectRatio="none">{body}</svg>'
NS = 'vector-effect="non-scaling-stroke"'


def _scale(values, h, pad, lo=None, hi=None):
    lo = min(values) if lo is None else lo
    hi = max(values) if hi is None else hi
    return lambda v: round(h - pad - (v - lo) / (hi - lo) * (h - 2 * pad), 1)


def _points(values, w, y, pad=4):
    step = (w - 2 * pad) / (len(values) - 1)
    return [(round(pad + i * step, 1), y(v)) for i, v in enumerate(values)]


def trend_line(w=640, h=72):
    """Home: a quiet line of total assets from daily closes (primary blue, no axes)."""
    y = _scale(S.TREND, h, 6)
    pts = _points(S.TREND, w, y)
    path = ' '.join(f'{"M" if i == 0 else "L"}{x},{v}' for i, (x, v) in enumerate(pts))
    body = f'<path d="{path}" fill="none" stroke="{hexof("primary")}" stroke-width="2" stroke-linejoin="round" {NS}/>'
    return data_uri(SVG.format(w=w, h=h, body=body))


def area_chart(w=680, h=220):
    """수익 기록: total assets as a blue line over a light fill, the opening amount as a dashed line."""
    y = _scale(S.TREND + [D.OPENING], h, 14, lo=9_880_000, hi=10_540_000)
    pts = _points(S.TREND, w, y, 8)
    line = ' '.join(f'{"M" if i == 0 else "L"}{x},{v}' for i, (x, v) in enumerate(pts))
    fill = f'{line} L{pts[-1][0]},{h} L{pts[0][0]},{h} Z'
    base = y(D.OPENING)
    body = (f'<path d="{fill}" fill="{hexof("primary-soft")}"/>'
            f'<line x1="0" x2="{w}" y1="{base}" y2="{base}" stroke="{hexof("muted")}" stroke-width="1" '
            f'stroke-dasharray="4 4" {NS}/>'
            f'<path d="{line}" fill="none" stroke="{hexof("primary")}" stroke-width="2.5" stroke-linejoin="round" {NS}/>')
    return data_uri(SVG.format(w=w, h=h, body=body))


def daily_bars(w=680, h=120):
    """Change from the day before for each close: red bars up, indigo bars down, from a middle line."""
    diffs = [b - a for a, b in zip(S.TREND, S.TREND[1:])]
    top = max(abs(d) for d in diffs)
    mid, slot = h / 2, w / len(diffs)
    bars = []
    for i, d in enumerate(diffs):
        bh = max(2, abs(d) / top * (mid - 6))
        y0 = mid - bh if d > 0 else mid
        color = hexof('profit' if d > 0 else 'loss')
        bars.append(f'<rect x="{round(i * slot + slot * 0.2, 1)}" y="{round(y0, 1)}" width="{round(slot * 0.6, 1)}" '
                    f'height="{round(bh, 1)}" rx="2" fill="{color}"/>')
    body = f'<line x1="0" x2="{w}" y1="{mid}" y2="{mid}" stroke="{hexof("line")}" stroke-width="1" {NS}/>' + ''.join(bars)
    return data_uri(SVG.format(w=w, h=h, body=body))


def range_bar(low, high, now, w=640, h=20):
    """오늘 가격 범위: a grey track from 저가 to 고가 with the current price as a dot."""
    x = round(8 + (now - low) / (high - low) * (w - 16), 1)
    body = (f'<rect x="0" y="{h / 2 - 3}" width="{w}" height="6" rx="3" fill="{hexof("fill")}"/>'
            f'<rect x="0" y="{h / 2 - 3}" width="{x}" height="6" rx="3" fill="{hexof("primary-soft")}"/>'
            f'<circle cx="{x}" cy="{h / 2}" r="7" fill="{hexof("primary")}" stroke="#ffffff" stroke-width="3"/>')
    return data_uri(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}">{body}</svg>')


def stack_bar(parts, w=640, h=12):
    """StackBar: one 12px bar split by share, 2px gaps, colors per part."""
    total = sum(p[2] for p in parts)
    gap = 2
    usable = w - gap * (len(parts) - 1)
    x, rects = 0.0, []
    for _, _, value, color in parts:
        pw = max(3, value / total * usable)
        rects.append(f'<rect x="{round(x, 1)}" y="0" width="{round(pw, 1)}" height="{h}" fill="{hexof(color)}"/>')
        x += pw + gap
    return data_uri(SVG.format(w=w, h=h, body=''.join(rects)))


def chart_image(id, src, h, alt, w=680, fit='fill'):
    return image(id, src, w, h, alt, fit=fit, widthMode='fill')
