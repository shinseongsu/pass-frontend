"""수익 기록: hero gain since start, period Segmented, total-assets area chart, daily change bars, and 장 마감 기록
as a list (date, total, 전날보다). Drawn only from daily closes (DailyClose)."""
from . import data as D
from . import data_series as S
from .base import card, col, inst, row, text
from .boards import app_body, app_header, app_screen
from .charts import area_chart, chart_image, daily_bars
from .parts import hero
from .web_shell import gain_line, muted, title, web_page


def summary(id, size=44):
    gain = D.TOTAL - D.OPENING
    lines = [gain_line(f'{id}-gain', '시작 금액보다', f'{D.won(gain, True)} ({D.pct(gain / D.OPENING * 100)})', gain),
             muted(f'{id}-n', f'{D.won(D.OPENING)}으로 시작 · 국내 계좌만 계산해요')]
    return card(id, [hero(f'{id}-hero', '지금 총자산', D.won(D.TOTAL), lines, size)], 0, pad=28, name='시작 금액 대비')


def charts_panel(id, compact=False):
    legend = row(f'{id}-legend', [muted(f'{id}-l1', '파란 선 총자산', 13, widthMode='hug'),
                                  muted(f'{id}-l2', f'점선 시작 금액 {D.won(D.OPENING)}', 13, widthMode='hug')], 16)
    return card(id, [
        title(f'{id}-h', '총자산 흐름', size=18),
        inst(f'{id}-period', 'ds-period', 320, 44, wm='fill' if compact else 'fixed', name='기간'),
        chart_image(f'{id}-area', area_chart(), 160 if compact else 220, '최근 한 달 총자산 면 그래프와 시작 금액 점선'),
        legend,
        text(f'{id}-bars-h', '날마다 바뀐 금액', 16, 600, fill=True),
        chart_image(f'{id}-bars', daily_bars(), 96 if compact else 120, '날마다 전날보다 바뀐 금액 막대(빨강 오름, 남색 내림)'),
    ], 16, name='총자산 흐름')


def day_row(id, day):
    date, total, gain = day
    return row(id, [text(f'{id}-d', date, 15, 500, 'secondary', fill=True),
                    col(f'{id}-v', [text(f'{id}-t', D.won(total), 16, 600, num=True, align='right'),
                                    gain_line(f'{id}-g', '전날보다', D.won(gain, True), gain, 14)], 2, wm='hug',
                        align='end')], 16, style={'minHeight': 64})


def days_panel(id):
    rows = [day_row(f'{id}-{i}', d) for i, d in enumerate(S.days())]
    return card(id, [title(f'{id}-h', '장 마감 기록', size=18), col(f'{id}-list', rows, 0),
                     muted(f'{id}-note', '장이 끝나고 30분 뒤에 그날 값을 적어요', 13)], 8, name='장 마감 기록')


def web():
    return web_page('web-returns', '웹 · 수익 기록', 'Home', [summary('web-returns-sum'), charts_panel('web-returns-charts')],
                    [days_panel('web-returns-days')], 6400,
                    phone={'web-returns-sum-hero-value': {'style': {'fontSize': 36}}})


def app(x=2880):
    body = app_body('app-returns-body', [summary('app-returns-sum', 36), charts_panel('app-returns-charts', True),
                                         days_panel('app-returns-days')], 16, pad=(8, 16, 120, 16))
    return app_screen('app-returns', '앱 · 수익 기록', 'page-app', x, 0,
                      [app_header('app-returns-head', '수익 기록', back='app-home'), body])
