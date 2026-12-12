"""표지: what this file is, the principles, and how to read the canvas pages."""
from .base import col, row, text
from .boards import board, h1, h2, kicker, para

PAGE = 'page-cover'
PRINCIPLES = [
    ('한 화면 핵심 하나', '홈은 "내 돈 얼마", 종목은 "지금 얼마고 내 건 얼마", 주문 단계마다 질문 하나.'),
    ('큰 숫자, 넉넉한 여백', '가장 큰 숫자(44 굵게)가 그 화면의 답. 회색 바탕 위 흰 판(모서리 24)으로 묶고 판 안에 판을 넣지 않아요.'),
    ('목록 중심, 절제된 색', '빽빽한 표 대신 얼굴 칸이 있는 목록 줄. 색은 강조 파랑 하나 + 상승 빨강·하락 남색만.'),
    ('기다림 없애기', '보낸 주문은 접수 → 체결을 화면이 스스로 따라가요. 새로 고침 버튼에 기대지 않아요.'),
    ('꼭 필요한 것만', '호가창·지수판·수익률 순위·빠른 주문·미수·신용·옵션·퀴즈·보상은 만들지 않아요.'),
    ('한 말투, 다음 할 일', '해요체 하나. 막히면 이유 한 줄 + 다음에 할 일로 끝내요.'),
    ('실제 용어는 남겨요', '매수·매도, 지정가·시장가는 그대로 쓰고 쉬운 설명을 붙여요(연습 목적).'),
]
PAGES = [
    ('디자인 시스템', 'tokens 값(색·얼굴 색·글자·간격·모서리·크기), 컴포넌트와 변형'),
    ('웹 화면', '홈 · 종목 찾기 · 종목 · 주문 내역 · 수익 기록 · 코인 · 내 정보. 1440 기본, 390 브레이크포인트'),
    ('앱 화면', '홈 · 종목 찾기 · 종목 · 주문 내역 · 메뉴 · 수익 기록 (390)'),
    ('흐름', '로그인부터 주문 3단계(바텀시트)와 결과까지 눌러 보는 프로토타입'),
    ('상태 모음', '빈 계좌, 시세 늦음·없음, 장 마감, 오류, 거부, 부족, 호가 단위, 확인 중, 검색·주문 없음, 초기화 완료'),
]


def build():
    pr = [col(f'cover-p{i}', [text(f'cover-p{i}-t', t, 17, 600, fill=True),
                              text(f'cover-p{i}-d', d, 14, 400, 'secondary', fill=True)], 4)
          for i, (t, d) in enumerate(PRINCIPLES)]
    pg = [row(f'cover-g{i}', [text(f'cover-g{i}-t', t, 15, 600), text(f'cover-g{i}-d', d, 14, 400, 'secondary', fill=True)],
              16, align='start') for i, (t, d) in enumerate(PAGES)]
    return [board('cover', '표지', PAGE, 0, 0, 1200, [
        kicker('cover-k', 'pass · 화면 기획 v2 · 디자인 시스템 2026-12-12'),
        h1('cover-t', '가상 돈으로 실제처럼 연습하는 증권 화면'),
        para('cover-d', '디자인을 먼저 정하고 만들기 위한 파일이에요. 숫자와 문구는 실제 API 응답 모양에 맞춘 예시(가상 '
             '데이터)예요. 기획 설명은 dashboard/docs/화면-기획-v2.md에 있어요.'),
        h2('cover-pr-h', '원칙'), col('cover-pr', pr, 16),
        h2('cover-pg-h', '페이지'), col('cover-pg', pg, 10),
        h2('cover-tag-h', '표시'),
        para('cover-tag', '종목 화면에는 여러 기간 가격 차트가 없어요(가격 이력 API가 아직 없어서 지어낸 그림 대신 오늘 가격 '
             '범위만). 자산 흐름은 장 마감 기록으로 그려요. 색은 파랑 = 강조, 빨강 = 상승·매수, 남색 = 하락·매도, '
             '갈색 = 경고·오류.'),
        para('cover-gen', '이 파일은 design/build_design.py가 packages/tokens/src 값을 읽어 만들어요. 앱에서 손으로 고친 뒤 '
             '스크립트를 다시 돌리면 덮어써지니 --force는 조심해서 써요.', 'muted', 13)], gap=20, pad=56)]
