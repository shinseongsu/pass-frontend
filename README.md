# pass 프런트엔드

개인용 모의투자 서비스의 화면입니다. 가상 돈으로 국내·미국 주식과 코인을 사고팔며 연습합니다. 웹·관리자 화면은 Next.js, 모바일 앱은 Expo(React Native)로 만들고, 로그인·주문·시세·증권사 연결은 별도 Spring Boot API 서버가 처리합니다. **실제 증권사 주문은 없습니다.** 직접 낸 주문과 자동 주문 모두 API 서버의 가상계좌로만 갑니다.

## 아키텍처

![pass 아키텍처](docs/images/architecture.png)

### 관리자

![pass 관리자 아키텍처](docs/images/admin-architecture.png)

## 구성

pnpm 워크스페이스입니다. 설계와 규칙은 [docs/프런트-아키텍처.md](docs/프런트-아키텍처.md)에 있습니다.

| 위치 | 내용 |
|---|---|
| `apps/web` | 사용자 화면 (Next.js 16, 3000번 포트) |
| `apps/admin` | 관리자 화면 (Next.js, 3003번 포트). 운영자 로그인(아이디·비밀번호·OTP), 주문·한도·원장 대사·전략·배당·공시·통계·추적 검색 |
| `apps/mobile` | 앱 (Expo SDK 58, expo-router). 국내·미국 가상계좌 홈 한 화면. 앱 로그인이 아직 없어 "로그인 필요"를 그대로 보여 줍니다 |
| `packages/tokens` | 색·간격·모서리·글자·그림자·화면 너비, 컴포넌트 크기와 `variant` 목록 |
| `packages/ds-web`, `packages/ds-native` | 같은 이름·같은 props의 웹용·앱용 공통 컴포넌트 |
| `packages/api-client` | 응답 타입과 조회: 로그인·계좌·주문·종목·시세·코인·수익·알림, 값 표시 형식, 수수료 추정 |
| `packages/state` | Jotai 상태: 로그인, 가상계좌, 코인, 시세, 검색 |
| `packages/config` | 공통 tsconfig와 ESLint 규칙 |

앱은 패키지만 가져오고, 앱끼리 또는 패키지가 앱을 가져오지 않습니다. `ds-web`·`ds-native`는 `tokens`만, `state`는 `api-client`만 씁니다.

## 화면 (웹)

위쪽 메뉴는 **홈 · 종목 찾기 · 코인 · 주문 내역** 네 개이고, 오른쪽 이름을 누르면 내 정보로 갑니다.

| 주소 | 화면 | 내용 |
|---|---|---|
| `/` | 홈 | 국내/미국 가상계좌: 총자산, 시작 금액 대비 수익, 오늘 수익, 주문 가능 금액, 총자산 흐름선, 자산 구성 막대, 보유 종목, 기다리는 주문 |
| `/returns` | 수익 기록 | 시작부터의 수익, 총자산 그래프(원금 선), 하루 변화 막대, 장 마감 기록 |
| `/instruments` | 종목 찾기 | 이름·코드·한글 초성 검색, 보유 수량, 장 상태 |
| `/instruments/[exchange]/[symbol]` | 종목 | 현재가와 어제 대비, 오늘 가격 범위, 내 보유(수량·평가금·수익·평균 매수가), 자세히(접힘), 주문 칸 |
| (종목 화면 안) | 주문 | 가격 → 수량 → 확인 → 결과 단계. 지정가·시장가, 수수료·세금 추정, 주문 가능 금액의 큰 몫을 쓰는 매수는 한 번 더 확인 |
| `/orders` | 주문 내역 | 기다리는 주문(취소) / 전체, 거부·취소 이유와 다음 할 일, 알림 목록 |
| `/coins` | 코인 | 코인 계좌 요약, 코인 찾기, 현재가, 주문(지정가·시장가 매수 금액·시장가 매도, 최소 5,000원), 최근 주문 취소, 보유 코인 |
| `/settings` | 내 정보 | 로그인 방법, 비밀번호 변경, 계좌 규칙(시작 금액·수수료·세금), **계좌 초기화**(국내 주식·미국 주식·코인 각각, 하루 1번, 주식은 장이 끝난 뒤), 탈퇴 |
| `/login`, `/signup`, `/verify-email`, `/reset-password` | 로그인·가입 | 이메일·비밀번호와 소셜 로그인(카카오·구글·네이버·애플), 초대받은 주소만 가입 |
| `/broker` | 증권사 계좌 | KIS 모의계좌 잔고. 서버가 지정한 키 주인 전용이라 메뉴에는 없습니다. 예전 `/virtual`은 `/`로 이동 |

- 잔고·주문 상태와 시세는 실시간 스트림(SSE)으로 갱신하고, 주문 뒤 화면이 접수 → 체결을 따라갑니다.
- 시세 연결에 문제가 있을 때만 위쪽에 띠 하나를 보여 줍니다.
- 조회 중·오류·빈 결과를 구분하고, 확인할 수 없는 값은 확인할 수 없다고 표시합니다.
- 시세는 API 서버의 출처별 노출 설정에 따라 보이지 않을 수 있습니다. 이때도 주문은 할 수 있습니다.

## 디자인 기준 (2026-12-12)

자세한 값과 근거는 [docs/디자인-기준-2026-12-12.md](docs/디자인-기준-2026-12-12.md)에 있습니다. 토스증권 화면의 느낌과 비율만 참고했고, 이미지·글꼴·아이콘·코드·색값은 복사하지 않았습니다.

- 색: 강조(primary)는 밝고 선명한 파랑 `#1b64f2`. 매수·상승은 빨강 `#e02d3c`, 매도·하락은 남색 `#3d4ed8`, 경고·오류는 빨강이 아닌 갈색 `#9a5a0c`. 회색 바탕 위 흰 판.
- 글자: 13 · 14 · 15(본문) · 16 · 18 · 22 · 28 · 36 · 44, 이름·숫자 600, 큰 숫자 700.
- 버튼: large 56 / medium 48 / small 44, 변형 primary·secondary·subtle·buy·sell. 주문 버튼은 꽉 찬 폭 56.
- 공통 컴포넌트(웹·앱 같은 이름·props): `Button`, `Badge`, `Segmented`, `ListRow`, `SymbolMark`, `StackBar`.
- 종목 얼굴(`SymbolMark`): 회사 로고 대신 이름 첫 글자 + 8색 중 하나(종목 코드로 늘 같은 색).
- 그래프: 실제 데이터만 그립니다. 총자산 흐름선, 자산 구성 막대, 수익 그래프, 하루 변화 막대, 오늘 가격 범위. 점과 점은 곧은 선으로 잇고 점이 2개 미만이면 그리지 않습니다.
- 숫자 입력은 입력 중에도 천 단위 쉼표를 보여 줍니다.
- 빈 상태 그림: 직접 그린 작은 SVG(`apps/web/components/illust/`) — 보유 없음, 주문 없음, 검색 결과 없음, 첫 방문, 초기화 완료. 장식이라 화면 읽기 프로그램에는 숨깁니다. 앱은 그림 없이 글로만 보여 줍니다.

## 시작하기

Node.js 22.13 이상과 pnpm 10.18.1이 필요합니다.

```bash
git clone https://github.com/shinseongsu/pass-frontend.git
cd pass-frontend
pnpm install --frozen-lockfile
pnpm dev          # 웹 3000
pnpm dev:admin    # 관리자 3003
pnpm dev:mobile   # Expo 개발 서버
```

브라우저에서 http://127.0.0.1:3000 을 엽니다. 화면을 쓰려면 Spring Boot 입구(gateway)가 같은 컴퓨터에서 실행 중이어야 합니다. gateway는 한 프로그램을 세 번 띄웁니다: 사용자 API 8080, 실시간 스트림 8180, 관리자 API 8190. Next.js는 브라우저의 `/api` 요청을 `http://127.0.0.1:8080/api`로, 실시간 스트림(`/api/v1/market/stream`, `/api/v1/market/streams/**`, `/api/v1/accounts/stream`)은 `http://127.0.0.1:8180`으로, 관리자 화면의 `/admin/v1` 요청을 `http://127.0.0.1:8190/admin/v1`로 전달합니다. 루트의 `pnpm dev`·`pnpm dev:api`가 셋을 함께 띄웁니다.

모바일 앱은 `apps/mobile/app.json`의 `extra.apiBaseUrl`(기본 `http://127.0.0.1:8080`)로 API 서버를, 실시간 스트림을 붙일 때는 `extra.streamBaseUrl`(기본 `http://127.0.0.1:8180`)을 부릅니다. iOS 시뮬레이터는 그대로, 안드로이드 에뮬레이터는 `10.0.2.2`, 실제 휴대폰은 같은 와이파이의 컴퓨터 주소로 바꿔야 합니다.

## 계좌 연결

앱 키·시크릿·접근 토큰·계좌번호는 API 서버에서만 관리합니다. 프런트에는 인증정보나 `.env` 파일을 복사하지 않고, 브라우저에 계좌 인증정보를 보관하지 않습니다. 필요한 설정은 API 서버의 문서를 확인하세요.

## 검사와 빌드

```bash
pnpm lint
pnpm typecheck
pnpm exec playwright install chromium
pnpm test:ui      # 웹 Playwright + 관리자 테스트
pnpm test:mobile  # 앱 JS 묶음 만들기 확인 (expo export)
pnpm build        # 웹·관리자 빌드
```

3000·3003번 포트를 이미 쓰고 있으면 `WEB_TEST_PORT=3100 pnpm test:ui`처럼 다른 포트에서 테스트합니다. 관리자는 `ADMIN_TEST_PORT`입니다.

화면 테스트의 응답은 가짜 데이터입니다. 증권사·거래소나 실제 계좌를 호출하지 않고 로그인·가입, 가상계좌, 종목·시세, 주문, 코인, 계좌 규칙·초기화, 작은 화면 표시를 확인합니다. 테스트 응답을 실제 실행 화면의 대체 데이터로 쓰지 않습니다.

배포용 실행은 `pnpm build` 후 `pnpm --filter @pass/web start`입니다. 화면은 3000번 포트로 열리며 별도의 API 서버도 필요합니다. 배포 서비스는 아직 정하지 않았습니다.

## 개발 기준

- 스타일: vanilla-extract(웹·관리자), React Native StyleSheet(앱). 값은 `packages/tokens`에서 함께 사용
- 공유 상태: Jotai
- 한글 초성 검색: Toss [es-hangul](https://es-hangul.slash.page/), MIT 라이선스
- 아이콘: Lucide
- 한글 글꼴: Noto Sans KR, 프로젝트에서 직접 제공
- ESLint: 빈 줄과 주석을 포함해 파일당 최대 149줄
- 설치 재현: 이 저장소 루트의 `pnpm-lock.yaml` 하나 사용
- React: Expo SDK 58이 요구하는 19.3.0으로 웹·관리자·앱을 모두 맞춤

프로젝트 자체 공통 컴포넌트를 사용하며 공식 Toss Design System 패키지를 포함하지 않습니다.

화면 작업에는 Damir Sokolovsky의 [unslop](https://github.com/heydamir/unslop)을 적용했습니다. 스킬은 `.codex/skills/unslop`에 있으며 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)으로 제공됩니다.
