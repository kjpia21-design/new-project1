# 작업 명세 — 44단계: 에이전트 비교에 Claude Duet 반영 + 오래된 글 최신화

작성: 기획 담당 · 구현: 코딩 에이전트 5명 (H1–H5)

배경: 사용자 지적 — "AI 에이전트 비교에 Claude Duet이 없다." Duet은 2026-12-10 정식 출시된 Claude의 개인 에이전트(먼저 살펴보고, 중요한 행동 전 승인, 아침 요약, 앱 연결, 미국 한정 결제)로, Muse·Dots·Grok Bot과 직접 비교 대상이다. 사이트에는 C34–C39 Duet 시리즈가 있다. 함께, `lastVerified`가 2026-12-10 이전인 글을 최신 공식 정보로 점검한다.

## 공통 규칙
- 영어와 한국어 두 언어를 같이 고친다. 사실은 공식 페이지로만(WebFetch 또는 기본 옵션 curl, `-L` 허용). User-Agent 위장·우회 금지, VPN·지역 우회 안내 금지. 확인 못 한 것은 그렇다고 쓴다. 날짜 "2026-12-14 기준".
- 점검한 글은 바뀐 게 없어도 `lastVerified: 2026-12-14`. 근거 URL을 `sources`에 추가.
- Duet 사실은 C34–C39(`src/content/docs/claude/c34-claude-duet.mdx` ~ `c39-duet-playbook.mdx`)와 그 sources의 공식 페이지를 기준으로 한다. 결제(Link·Shop Pay)는 미국·Pro/Max/Ultra 한정, Mac 캘린더·미리 알림 미국 한정, 한국은 Duet 지원 국가 목록에 있음, EEA·영국·스위스 미지원, Team 2026-12-17 기본 켜짐, 백그라운드 작업은 주간 한도에 포함.
- **루틴 관리 파일 금지:** `claude-news.mdx`, `weekly.mdx`, `updates.mdx`. 담당 외 파일 수정 금지. `title`·라벨 번호는 바꾸지 않는다(내용이 크게 바뀌어 꼭 필요하면 보고만).
- 한국어 수정 뒤 `python3 scripts/fix-korean-bold.py <ko 파일들>`. PromptBox 안 중괄호 금지. `npm run check:numbers` 통과. **빌드하지 않는다.** 새 의존성·git 커밋 금지.
- 조사 기록: `docs/research/refresh-2026-12-14-<담당>.md`(확인한 URL, 바꾼 것, 확인 못 한 것).

## H1 — agents 섹션: Duet 반영 + 점검
- agents/01-agents-compared: 비교표의 "Claude" 열을 Claude Duet 중심으로 바꾼다(열 제목 예: "Claude Duet"; Cowork·Chrome·루틴 등 다른 Claude 기능은 셀 안 보조 설명이나 한 줄로). 기본 정보·한국 제공·한국어·에이전트 능력(상시 작동, 연동, 결제, 승인) 모든 행, "제품별로 한 줄씩", "나에게 맞는 선택", 자주 막히는 지점에 Duet 반영. C34–C39 링크. Summary·description도 Duet 포함하게.
- agents/index, `about.mdx`(두 언어): 소개 문구의 에이전트 목록에 Claude Duet 추가.
- agents/02, 03, 04: 다른 에이전트와 비교하는 문장이 있으면 Duet을 반영(없으면 그대로).
- agents/05(안전), 06(브라우저), 07, 08, 10(브리핑 — Duet 아침 요약), 11(소상공인), 12(멀티 에이전트), 15(쇼핑 — Duet 결제): 최신 사실 점검 + 자연스러운 곳에 Duet 반영.

## H2 — claude 섹션 점검 1
- c02(요금·한도): 도움말 8325606은 Pro에 "혼잡 시간 우선 이용"을 적고 claude.com/pricing은 Pro: No — 두 출처가 다르다는 사실을 그대로 적는다(한쪽으로 단정하지 않음).
- c03, c05, c07, c08, c11, c12, c13, c14, c15, c17, c18: 최신 공식 정보로 점검. c17(업무 흐름)·c18(반복 자동화)에는 Duet(C34, C39)을 자연스럽게 연결.

## H3 — claude 섹션 점검 2 + automation/23
- c19, c21, c22, c26, c28, c29, c30, c31, c32, c33: 최신 공식 정보로 점검. c19(Cowork)는 Cowork Dispatch 종료(2026-12-11, https://claude.com/changelog/dispatch-is-now-retired)와 Duet과의 관계 반영. c21·automation/23: Excel·PowerPoint 추가 기능 대상 플랜(문서는 Ultra 누락, 요금표는 "Max의 모든 것") — 출처 차이를 그대로 적는다. c26(모바일)·c22(데스크톱)는 Duet 앱이 별도라는 점 확인.

## H4 — coding 섹션 점검
- coding/06, 07, 08, 09, 10, 27, 28, 35, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47: Claude Code 변경 기록(https://code.claude.com/docs/en/changelog, 2.1.3xx), Cursor·GitHub Copilot 공식 문서 기준 점검. 2.1.340 accept edits `mv` 변경 반영 여부 확인.

## H5 — chat·media·basics 점검
- chat/01, 03, 04, 22, 39, 42, 47, 49, 50, 51, 54; media/12; basics/09, 10. chat/39(개인 비서)에는 Duet을 자연스럽게 연결. 접속이 막힌 사이트(canva.com, perplexity.ai 등)는 무리하지 말고 기존 내용 유지 + 기록.

## 보고
- 바꾼 파일과 한 줄 요약, 확인한 URL, 확인하지 못한 것, check:numbers 결과
