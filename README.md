# pass 프런트엔드

개인용 주식 계좌 대시보드입니다. Next.js와 TypeScript로 화면을 만들고, 별도 Spring Boot 서버가 한국투자증권 인증과 계좌 조회를 처리합니다. 자동주문 기능은 없습니다.

## 시작하기

Node.js 22.13 이상과 pnpm 10.18.1이 필요합니다.

```bash
git clone https://github.com/shinseongsu/pass-frontend.git
cd pass-frontend
pnpm install --frozen-lockfile
pnpm dev
```

브라우저에서 http://127.0.0.1:3000 을 엽니다. 계좌를 조회하려면 Spring Boot API 서버가 같은 컴퓨터의 8080번 포트에서 실행 중이어야 합니다. Next.js는 브라우저의 `/api` 요청을 `http://127.0.0.1:8080/api`로 전달합니다.

## 화면과 상태

- 국내 실투자·미국 실투자·국내 모의투자·미국 모의투자 선택
- 첫 방문 시 국내 모의투자, 이후에는 이 브라우저의 마지막 선택 사용
- 계좌 요약과 보유 종목, 종목 검색과 수익·손실 필터
- 조회 중·새로고침 중·오류·빈 결과를 구분해 표시
- 데스크톱 표와 모바일 종목 목록
- 종목 선택과 상세 정보, 평가금액·수익률 정렬, 보유 종목 평가비중
- `/` 단축키로 빠른 검색, 한글 초성 검색, 방향키와 Enter로 종목 선택

실제 조회 가능 환경은 API 서버의 인증 설정과 지원 범위에 따릅니다. 브라우저에 계좌 인증정보를 보관하지 않습니다.

## 계좌 연결

앱 키·시크릿·접근 토큰·계좌번호는 API 서버에서만 관리합니다. 프런트에는 인증정보나 `.env` 파일을 복사하지 않습니다. 계좌 연결 설정이 부족하면 오류 안내가 표시됩니다. 필요한 설정은 사용하는 API 서버의 문서를 확인하세요.

## 검사와 빌드

```bash
pnpm lint
pnpm typecheck
pnpm exec playwright install chromium
pnpm test:ui
pnpm build
```

화면 테스트의 계좌 응답은 가짜 데이터입니다. 증권사나 실제 계좌를 호출하지 않고 환경 전환·저장, 검색·필터, 오류·재시도, 새로고침, 작은 화면의 표시를 확인합니다. 테스트 응답을 실제 실행 화면의 대체 데이터로 사용하지 않습니다.

배포용 실행은 `pnpm build` 후 `pnpm start`입니다. 화면은 3000번 포트로 열리며 별도의 API 서버도 필요합니다. 배포 서비스는 아직 정하지 않았습니다.

## 개발 기준

- 스타일: vanilla-extract
- 공유 상태: Jotai
- 검색창 관리: Toss [overlay-kit](https://github.com/toss/overlay-kit), MIT 라이선스
- 한글 초성 검색: Toss [es-hangul](https://es-hangul.slash.page/), MIT 라이선스
- 아이콘: Lucide
- 한글 글꼴: Noto Sans KR, 프로젝트에서 직접 제공
- ESLint: 빈 줄과 주석을 포함해 파일당 최대 149줄
- 설치 재현: 이 저장소의 `pnpm-lock.yaml` 사용

프로젝트 자체 공통 컴포넌트를 사용하며 공식 Toss Design System 패키지를 포함하지 않습니다.

화면 작업에는 Damir Sokolovsky의 [unslop](https://github.com/heydamir/unslop)을 적용했습니다. 스킬은 `.codex/skills/unslop`에 있으며 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)으로 제공됩니다.
