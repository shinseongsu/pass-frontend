# 화면 기획 v2 · 필요한 API와 구현 순서 (2026-12-10)

- 본 문서: [화면-기획-v2.md](화면-기획-v2.md). 근거는 백엔드 `@*Mapping`과 `packages/api-client/src`를 직접 읽어 확인했다(파일 경로는 `backend/apps/` 기준).

## 1. 이미 있는 API

| 화면에서 쓰는 곳 | API | 근거 | api-client |
|---|---|---|---|
| 홈 계좌 목록·계좌 규칙(시작 금액·수수료·세금·시장가 여유율) | `GET /api/v1/accounts` | `account-server/.../VirtualAccountController.kt:25` | `fetchVirtualAccounts` |
| 홈 총자산·보유 종목 | `GET /api/v1/accounts/balance` | 같은 파일 :28 | `fetchVirtualBalance` |
| 주문 내역 | `GET /api/v1/accounts/orders` | :32 | `fetchVirtualOrders` |
| 오늘 수익, **자산 추이**(총자산 매일 기록, `from`·`to`, 최대 366일) | `GET /api/v1/accounts/daily` | :37, `DailyQueryService.kt` | `fetchVirtualDaily`(기간 인자 없음 → 추가) |
| 주문 결과가 상태를 따라감, 숫자 즉시 갱신 | `GET /api/v1/accounts/stream` (SSE `snapshot`·`valuation`·`order`) | `AccountStreamController.kt:27` | `accountStreamPath` |
| 주문 보내기 · 취소 | `POST /api/v1/orders`, `POST /api/v1/orders/{id}/cancel` | `trade-server/.../OrderController.kt:27,36` | `placeOrder`, `cancelOrder` |
| `UNKNOWN` 다시 확인 | `GET /api/v1/orders/{orderId}` | :33 | **없음 → `fetchOrder` 추가** |
| 1회·하루 한도(최대 수량 계산, 넘을 때만 안내) | `GET /api/v1/risk/limits` | `risk-server/.../RiskControllers.kt:59` | `fetchRiskLimits` |
| 종목 찾기 | `GET /api/v1/instruments/search` | `instrument-server/.../ReferenceController.kt:37` | `searchInstruments` |
| 호가 단위(−/+ 버튼, 틀린 가격 제안)·가격 제한·거래정지 | `GET /api/v1/instruments/{exchange}/{symbol}` | :46 | `fetchInstrument` |
| 장 상태 한 줄, 다음 장 시각 | `GET /api/v1/calendar` | :52 | `fetchCalendar` |
| 현재가·어제보다·자세히(시가·고가·저가·거래량) | `GET /api/v1/market/quotes/{market}/{symbol}`, SSE `/api/v1/market/stream` | `market-server/.../QuoteController.kt:20`, `StreamController.kt:30` | `fetchQuote`, `marketStreamPath` |
| 주문 내역 오른쪽 알림 | `GET /api/v1/notifications` | `notification-server/.../NotificationController.kt:26`, `backend/docs/점검/에이전트-메모.md` | **없음 → 추가** |
| 내 정보 | `/api/v1/me/*`, `/api/v1/auth/*` | `auth-server/.../MeController.kt`, `AuthController.kt` | `auth.ts` |
| 증권사 계좌(키 주인) | `GET /api/account` | `account-server/.../AccountController.kt:16` | `fetchAccount` |

## 2. 없는 것 (백엔드 작업)

| 필요한 것 | 화면 | 상태 | 어디서 |
|---|---|---|---|
| 종목 일봉 차트(1일·1주·1달·1년) | 종목 | 없음. market-server에 시세 조회만 있음 | market (`남은작업` 7단계 "차트"). 시세 재배포 규칙(P-15) 지킴 |
| 키 주인 여부 | 웹 위쪽 메뉴 "증권사 계좌" 숨김 | 없음. 아키텍처 점검 J-1이 같은 문제 | auth `/api/v1/me`에 표시 하나(작음) |
| 원금 기준점(초기화 뒤) | 시작 금액 대비 수익, 자산 추이 점선 | 지금은 `terms.openingCash`로 충분. 초기화(P-18)가 생기면 필요 | account (P-22 수익률 계산식) |
| 수익 계산 API | 홈 두 줄 | 화면 계산으로 지금 가능. 배당·초기화 생기면 서버 계산으로 옮김 | account (P-22) |
| 종목 상태 배지(투자경고·VI 등) | 종목, 확인 단계 | 출처 미정 | P-07 |
| 관심 종목 | 종목 찾기 | 설계만 | account `watchlist` |
| 알림 문장에 종목 이름 | 주문 내역 알림 | 지금은 "005930 2주 매수 체결"처럼 코드 | notification `Messages.kt` |
| 앱 로그인 | 앱 전체 | 방식 미정(`남은작업` 2장) | auth·gateway |

자산 추이는 "매일 평가금 기록"이 이미 있다(`daily_account_snapshot`, 장 마감 30분 뒤 기록). 그래서 디자인에는 "백엔드 필요"가 아니라 "API 있음"으로 표시했다. 오늘 장중 값은 `balance`의 총자산을 끝점으로 붙인다.

## 3. 구현 순서 (작은 것부터)

각 단계는 따로 끝나고 화면이 깨지지 않는다. 공통 검증: `dashboard`에서 `pnpm lint`, `pnpm typecheck`, `pnpm test:ui`(웹), `pnpm test:mobile`(앱 단계), `pnpm build`. 테스트는 가짜 API 응답만 쓴다.

| # | 할 일 | 파일 (예상) | 검증 |
|---|---|---|---|
| 1 | tokens: `accent`·`buy`·`sell`·soft 색, `radius.sheet`, 버튼 `variant`에 `buy`·`sell` | `packages/tokens/src/*`, `ds-web`·`ds-native` 버튼 | 타입 검사, 버튼 화면 스크린샷 비교. 디자인 파일 다시 만들어 값 일치(`build_design.py --force`) |
| 2 | 문구 사전 적용(상태·거부 코드 전부·해요체) | `lib/order-text.ts` → 공용 위치, `components/*` | 모든 `rejectCode`에 문장이 있는지 단위 테스트, Playwright 문구 갱신 |
| 3 | 주문 결과가 실제 상태를 따라감 + `fetchOrder` | `order-result.tsx`, `api-client/orders.ts` | 가짜 SSE로 ACCEPTED → FILLED, UNKNOWN → 재확인(새 `clientOrderId` 없음) 테스트 |
| 4 | 홈: 시작 금액 대비·오늘 수익, 기다리는 주문 카드, 주문 칸·최근 주문 표 제거(무엇을·왜·어디로 기록) | `virtual-summary.tsx`, 새 `use-account-return.ts`, `virtual-view.tsx` | 계산 단위 테스트(빈 기록·NO_QUOTE면 "—"), 화면 테스트 |
| 5 | 주문 내역 `/orders` + 알림 | 새 `app/orders`, `api-client` 알림 함수 | Playwright: 취소, 거부 이유 + 다음 할 일 |
| 6 | 종목 화면 주소 + 내 보유 + 자세히 접기 + 아래 고정 버튼 | 새 `app/instruments/[exchange]/[symbol]`, `instrument-page.tsx` | 검색 결과·보유 줄 링크, 390 폭 스크린샷 |
| 7 | 주문 3단계(가격 → 수량 → 확인), 최대·부족·50% 확인·호가 제안·수수료(추정) | `order-sheet.tsx`, `order-*-step.tsx`, `lib/order-estimate.ts` | 계산 단위 테스트(최대 수량 = min(현금, 1회 한도)), 같은 `clientOrderId` 재전송 테스트 |
| 8 | 상태 화면(시세 늦음·없음, 장 마감, 오류, 다시 연결) 띠 하나로 통일 | `ds-web` 배너, 각 화면 | 가짜 응답별 화면 테스트 |
| 9 | 자산 추이 그래프(daily + 원금 점선) | 새 `trend-chart.tsx` | 기록 0·1·30개 경우 |
| 10 | 앱: 가상계좌 홈·탭 네 개, 실투자 환경 제거 | `apps/mobile/*` | `pnpm test:mobile`. **앱 로그인 결정 후** |
| 11 | (백엔드) 종목 차트, 키 주인 표시, 알림 이름 | 각 서버 | 백엔드 `check`, 통합 테스트 |

화면을 바꾸면 `dashboard/design`도 같이 고친다: 값은 `builder/*.py`, 다시 만들고 `check_design.py`.
