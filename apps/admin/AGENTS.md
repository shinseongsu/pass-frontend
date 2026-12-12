# 관리자 화면 (`apps/admin`)

- 작업 규칙은 워크스페이스 루트 `../../AGENTS.md`를 따른다. 포트 3003, `/admin/v1` → `127.0.0.1:8080`만 넘긴다.
- 주문을 직접 내는 기능, 계좌번호·증권사 키·토큰 표시는 만들지 않는다(`서버구성_아키텍처.md` 9장).
- 로그인과 ADMIN 권한 확인이 연결되기 전에는 관리 API를 부르지 않고, 가짜 값을 실제 값처럼 보이지 않는다.
- 아래 블록은 `next dev`가 이 폴더에 자동으로 쓴다. 지우지 않는다.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
