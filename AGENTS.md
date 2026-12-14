# 프런트엔드 작업 지침 (웹·관리자·모바일 앱)

- 이 폴더는 `pass`의 독립 프런트엔드 저장소이자 pnpm 워크스페이스다. 화면은 TypeScript로 만들고, 인증과 증권사 연동은 별도 Spring Boot + Kotlin 서버가 담당한다.
- 구조: `apps/web`(Next.js 대시보드, 3000), `apps/admin`(Next.js 관리자 화면, 3003), `apps/mobile`(Expo React Native 앱), `packages/tokens`(디자인 값), `packages/ds-web`(웹 컴포넌트), `packages/ds-native`(앱 컴포넌트), `packages/api-client`(응답 타입·조회), `packages/state`(Jotai 상태), `packages/config`(tsconfig·ESLint 공통). 설계는 `docs/프런트-아키텍처.md`를 따른다.
- 의존 방향: 앱 → 패키지만 가져온다. 앱끼리, 패키지 → 앱은 가져오지 않는다. `ds-web`·`ds-native`는 `tokens`만, `state`는 `api-client`만 쓴다. `tokens`·`api-client`·`state`에서 `window`·`localStorage`·`react-native` 같은 플랫폼 전용 기능을 쓰지 않는다.
- 공통 컴포넌트는 `ds-web`과 `ds-native`에 같은 이름·같은 `variant`로 함께 만들고, `variant` 목록은 `tokens`에 둔다. React는 Expo가 요구하는 버전 하나로 워크스페이스 전체를 맞춘다.
- `.env`를 읽거나 수정하거나 삭제하지 않는다. 환경변수가 필요하면 `.env.example`의 이름과 형식만 확인한다. `.env`에 새 변수를 요구하는 변경을 만들지 않는다.
- 증권사 API와 인증 처리는 Spring Boot에서만 한다. 웹은 `/api`, 관리자 화면은 `/admin/v1` 경로의 자체 서버만 호출하며 Next.js가 내부 gateway로 전달한다(사용자 API 8080, 실시간 스트림 8180, 관리자 API 8190). 앱은 설정된 gateway 주소만 부른다.
- 이 폴더에는 앱 키, 시크릿, 접근 토큰, 계좌번호를 저장하거나 화면으로 전달하지 않는다.
- pnpm을 사용하고 루트의 `pnpm-lock.yaml` 하나를 함께 관리한다. 개발은 `pnpm dev`(웹 3000), `pnpm dev:admin`(3003), `pnpm dev:mobile`(Expo)이며 내부 gateway는 사용자 API 8080, 실시간 스트림 8180, 관리자 API 8190이다. HTTP 환경에서도 동작해야 한다.
- 웹·관리자 스타일은 vanilla-extract의 `.css.ts`, 앱 스타일은 React Native `StyleSheet`, 공유 상태는 Jotai를 사용한다. 각 코드 파일은 빈 줄·주석을 포함해 최대 149줄이며 제한을 피하려고 코드를 한 줄에 몰아넣지 않는다.
- 공식 TDS 패키지는 사용 범위와 React 호환성을 먼저 확인한다. 자체 컴포넌트를 공식 TDS로 표시하지 않는다.
- 화면 작업에는 `.codex/skills/unslop/SKILL.md`를 사용한다. Next.js 코드를 쓰기 전에는 해당 앱의 `node_modules/next/dist/docs/`를 읽는다(`apps/*/AGENTS.md`의 자동 생성 블록). 기존 기능과 데이터의 의미를 유지한다.
- 필요한 것만 둔다. 없앨 때는 무엇을·왜·어디로 갔는지 `docs/화면-정리-2026-12-10.md`에 기록한다. 데이터 의미와 기능은 유지한다. 조회 오류가 나도 화면 구조는 유지하고, 확인할 수 없는 값은 명확히 구분한다.
- 투자 환경을 구분하고 처음에는 국내 모의투자를 선택한다. 환경이 유효하지 않으면 실투자로 대신 연결하지 않는다. 개발·테스트에서 실투자 주문을 실행하지 않는다.
- 테스트는 가짜 API 응답을 사용하며 증권사 실서버에 요청하지 않는다. API 명세 변경이 필요하면 백엔드의 `kis-docs`로 먼저 확인하고, 확인할 수 없는 내용은 추측하지 않는다.
- 변경 후 실제로 존재하는 `lint`, `typecheck`, `test:ui`, `test:mobile`, `build` 명령과 관련 화면 동작을 확인한다. 3000·3003 포트를 이미 쓰고 있으면 `WEB_TEST_PORT`·`ADMIN_TEST_PORT`로 다른 포트에서 테스트한다. 실패하거나 생략한 검증과 이유를 보고하고 미검증 내용을 성공으로 말하지 않는다.
- 비밀정보·개인정보를 응답, 브라우저, 로그, 오류 및 테스트 결과에 노출하지 않는다. 진단 기록은 환경·단계·결과·요청 식별자로 구분하고 민감한 값은 제거한다.
- 혼자 관리하는 개인 프로젝트다. 불필요한 승인·리뷰·티켓 절차와 복잡한 구조를 추가하지 않는다. 관련 없는 기존 작업을 덮어쓰거나 삭제하지 않는다.
- 진행 상황과 최종 결과는 쉬운 한글로 설명한다. 완료 시 변경 내용·검증 결과·필요한 사용자 작업과 한글 커밋 메시지를 제시한다. 별도 요청이 없으면 커밋하지 않는다.
