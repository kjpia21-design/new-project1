# 작업 명세 — 41단계: Claude Duet 튜토리얼 + 12월 신규 내용

작성: 기획 담당 · 구현: 코딩 에이전트 2명 (D1, D2)

배경: Claude Duet이 2026-12-10 리서치 프리뷰를 마치고 정식으로 열렸다(claude-news 12월 10일 항목, 루틴 PR #71). 사이트에 Duet 전용 글이 없다. 그 밖의 서비스도 12월 초 변경을 반영한다.

## 공통 규칙
- 영어와 한국어를 같이 쓴다. 사실은 공식 페이지로만 쓴다(WebFetch 또는 기본 옵션 curl, `-L` 허용). User-Agent 위장·우회 금지, VPN·지역 우회 안내 금지. 확인 못 한 것은 "확인하지 못함"으로 적는다. 날짜는 "2026-12-11 기준".
- 화면 메뉴 이름은 공식 문서 그대로 쓴다. 지어내지 않는다.
- **루틴 PR #71이 바꾸는 파일은 건드리지 않는다:** agents/13, automation/41, claude-news, claude/c08, c28, c29 (두 언어). `weekly.mdx`, `updates.mdx` 본문도 건드리지 않는다.
- 고친 기존 글은 `lastVerified: 2026-12-11`, 근거 URL을 `sources`에 추가한다.
- 한국어에서 `**…(괄호)**를`처럼 문장부호 바로 뒤 `**`에 한글이 붙으면 굵게가 깨진다. 쓴 뒤 `python3 scripts/fix-korean-bold.py <ko 파일들>`을 실행한다.
- PromptBox 안에 중괄호 금지. `requires`는 두 언어 동일.
- 빌드 `npx astro build --outDir /tmp/build-<담당>` 통과(링크 검사 포함), `npm run check:numbers` 통과. 새 의존성 설치 금지. git 커밋·푸시 금지.

## D1 — claude/c34: Claude Duet 시작하기 (새 글)
- 사이드바 "C34." 하위 그룹은 `src/data/topic-groups.mjs`의 에이전트·자동화 그룹에 넣는다(그 파일만 추가 수정 허용).
- 다룰 것: Duet이 무엇인지(먼저 살펴보는 에이전트, 아침 요약, 승인 후 실행), 쓸 수 있는 플랜·기기·지역(EEA·영국·스위스 제외, 한국 여부는 공식 문서로 확인), 처음 설정(연결할 앱, 권한), 승인 흐름과 맡기면 안 되는 일, 사용량(플랜 한도와의 관계), Team 관리자: 2026-12-17 기본 켜짐과 끄는 법, 끄기·연결 해제·데이터. 관련 글 링크: agents/13, c07 커넥터, c19 Cowork, c29 관리자, agents/05 안전.
- 근거: https://claude.com/changelog/claude-duet-out-of-research-preview , https://claude.com/resources/articles/claude-duet 와 거기서 연결된 support.claude.com 문서.
- 추가로 고칠 기존 글(PR #71과 겹치지 않음): basics/25 마감 일정 표에 "Team에서 Duet 기본 켜짐 2026-12-17" 행 추가, claude/c01 개요에 Duet 한 줄과 c34 링크(이미 Duet 언급이 있으면 리서치 프리뷰 → 정식으로 고침).

## D2 — 12월 초 다른 서비스 변경 반영
- 2026-12-01~12-11 사이 OpenAI(ChatGPT), Google(Gemini·Workspace), Meta(Muse), xAI(Grok), Microsoft(Copilot)의 공식 릴리스 노트·도움말·블로그를 확인한다.
- 사이트의 해당 튜토리얼에 이미 있는 내용이 바뀌었으면 고친다(위 금지 파일과 claude/ 폴더 제외). 특히 12-11 ChatGPT 음성 모드 종료가 실제로 반영됐는지 chat/56·basics/25를 확인한다.
- 새 글이 필요할 만큼 큰 변화가 있으면 쓰지 말고 보고만 한다.
- 조사 기록: `docs/research/updates-2026-12-11-others.md`.

## 보고
- 바꾼 파일과 한 줄 요약, 확인한 URL, 확인하지 못한 것, 빌드·check:numbers 결과
