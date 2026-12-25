# 작업 명세 — 45단계: Opus·Sonnet 5.6 반영, 지난 날짜 정리, 새 기능 글

작성: 기획 담당 · 구현: 코딩 에이전트 4명 (J1–J4) · 기준일 2026-12-25

배경: 2026-12-21 Claude Opus 5.6·Sonnet 5.6 출시(claude-news 12월 21일 항목). 5.5만 언급하는 글이 약 38쌍 남았다. Claude Code advisor는 2027-01-05 기본 꺼짐. Team Duet 기본 켜짐(12-17), Gem 삭제(12-17) 등 날짜가 지났다. 3D Builds(12-21), Claude Sheets·Whiteboards 정식 출시(12-17)는 전용 글이 없다.

## 공통 규칙
- 영어와 한국어를 같이 고친다. 사실은 공식 페이지로만(WebFetch 또는 기본 옵션 curl, `-L` 허용). User-Agent 위장·우회 금지, VPN·지역 우회 안내 금지. 확인 못 한 것은 그렇다고 쓴다. 날짜 "2026-12-25 기준", 점검한 글은 `lastVerified: 2026-12-25`, 근거 URL을 `sources`에 추가.
- 출발점: `src/content/docs/claude-news.mdx` 12월 14~25일 항목과 그 링크(https://claude.com/changelog/claude-opus-5-6-and-sonnet-5-6 , https://claude.com/changelog/claude-code-advisor-turns-off-by-default , https://platform.claude.com/docs/en/release-notes/overview , https://platform.claude.com/docs/en/about-claude/models/overview , https://code.claude.com/docs/en/changelog). claude-news 자체는 근거 목록일 뿐, 사실은 공식 페이지에서 다시 확인.
- **루틴 관리 파일 금지:** `claude-news.mdx`, `weekly.mdx`, `updates.mdx`. 담당 외 파일 수정 금지. `title`·라벨 번호는 J3의 chat/53 외에는 바꾸지 않는다.
- 모델 표기: 5.5를 지우지 말고 "최신은 5.6, 5.5도 계속 선택 가능" 식으로 사실대로(퇴역 일정이 공식으로 나오지 않았으면 단정하지 않음). Enterprise는 소유자가 켜기 전까지 꺼져 있고 2027-01-05 기본값 갱신 예정이라는 점 등 플랜 차이 반영. API 가격은 공식 페이지로 재확인.
- 한국어 수정 뒤 `python3 scripts/fix-korean-bold.py <ko 파일들>`. PromptBox 안 중괄호 금지. YAML frontmatter 따옴표 짝 확인. `npm run check:numbers` 통과. **빌드하지 않는다.** 새 의존성·git 커밋 금지.
- 조사 기록: `docs/research/refresh-2026-12-25-<담당>.md`.

## J1 — 앱·Claude Code 쪽 5.6 반영 + advisor
- 5.5만 언급하는 글 중 dev/ 를 뺀 전부(찾기: `grep -rL 'Opus 5.6\|Sonnet 5.6' src/content/docs --include=*.mdx | xargs grep -l 'Opus 5.5\|Sonnet 5.5'`에서 dev/, 루틴 파일 제외. 예: agents/08, chat/02, claude/c10, c13, c36, coding/42 등)과 c01(개요), c02(요금), c15(모델 나누기 — advisor 2027-01-05 기본 꺼짐, 대안은 서브에이전트), c33, c12, c14. 이미 5.6이 들어간 글도 c01·c02·c15는 정확성 점검.
- C2·basics/22: claude.com/pricing FAQ의 "Pro는 Free보다 5시간 세션당 최소 5배 사용량" 문구가 공식 페이지에 있으면 반영.

## J2 — dev 섹션 5.6 이전 안내
- dev/ 중 5.5만 언급하는 글 전부(dev/01, 02, 03, 04, 07, 08, 10, 14, 16, 18, 19, 21, 23 등)와 dev/25(모델 퇴역·이전), dev/13(구조화 출력: 5.5 이후 모델은 스키마 일치 보장 안 함, `schema_enforcement_failed`). 모델 ID `claude-opus-5-6`, `claude-sonnet-5-6`, 가격, Sonnet 5.6 thinking 상시·기본 effort medium, thinking 요약 지연, Opus 5.6 30일 데이터 보존 요구, thinking titles 베타를 공식 문서로 확인해 해당 글에 반영. 코드 예시의 모델 ID를 바꿀 때는 그 예시가 5.6에서도 그대로 동작하는지(구조화 출력·thinking 파라미터) 문서로 확인.

## J3 — 지난 날짜·마감 정리
- chat/53(Gem → 스킬): 12-17 삭제가 지났으므로 title·description·seoTitle·seoDescription·Summary를 "삭제 이후" 기준으로 고친다(라벨 번호 유지). 삭제 후 할 수 있는 일(Takeout 등)은 Google 공식 문서로만.
- claude/c29, c34–c39 등 "2026-12-17부터 Team 기본 켜짐"을 과거형으로(켜졌음, Owner가 끌 수 있는 위치). agents/01·05·13, basics/25 등 같은 문장이 있는 글도.
- basics/25(12~1월 마감 일정): 지난 항목은 "지남/완료" 표시, 2027-01-05 advisor 기본 꺼짐과 Enterprise 모델 기본값 갱신, 그 밖에 claude-news·공식 페이지에 나온 1월 마감 추가. 표 제목의 기준일 갱신.
- `grep -rn "2026-12-1[0-9]\|12월 1[0-9]일" src/content/docs/ko`로 "~할 예정/~부터 바뀌어요" 같은 미래형 문장 중 이미 지난 것을 찾아 고친다(루틴 파일 제외, J1·J2 담당 파일과 겹치면 건드리지 말고 보고).

## J4 — 새 글 2편 (claude 섹션)
- C40 `claude/c40-3d-builds`: Claude 3D Builds(베타) 시작하기 — 대상 플랜·기기, 설명·사진·스케치·CAD에서 시작, 시뮬레이션·응력 테스트, 내보내기 형식(STEP·STL·3MF·DXF 등 공식 문서에 있는 것만), 3D 프린팅 전 확인, 저작권 있는 디자인 주의. 근거: https://claude.com/changelog/design-3d-parts-in-claude 와 연결된 도움말.
- C41 `claude/c41-sheets-whiteboards`: Claude Sheets·Whiteboards(2026-12-17 정식 출시) — 만들기, 함께 편집·공유, 플랜, 내보내기, 아티팩트(C6)와의 관계. 근거: https://claude.com/changelog/claude-sheets-is-generally-available , https://claude.com/changelog/claude-whiteboards-is-now-generally-available 와 연결된 도움말.
- 라벨 "C40.", "C41.". `src/data/topic-groups.mjs` 작업 공간 그룹에 두 슬러그 추가(이 파일만 추가 수정). c06(아티팩트)의 "다음에 읽을 글"에 C40·C41 링크 추가 허용. 형식은 C34를 따른다. seoTitle·seoDescription 포함.

## 보고
- 바꾼 파일과 한 줄 요약, 확인한 URL, 확인하지 못한 것, check:numbers 결과
