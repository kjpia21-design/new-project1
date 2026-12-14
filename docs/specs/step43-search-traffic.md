# 작업 명세 — 43단계: 검색 유입 개선 (신기능 검색어 + 수요 확인된 주제)

작성: 기획 담당 · 구현: 코딩 에이전트 3명 (G1, G2, G3)

배경: Search Console(2026-11-16~12-12) 노출 141회·클릭 0회. 새 기능 이름 검색어("openai dots" 2위)는 빨리 상위에 오르고, 일반 검색어는 40~120위. "how to connect google sheets to copilot" 검색이 노출 7회(84위)로 수요가 확인됐다. 한국어 페이지 노출은 0회.

## 공통 규칙
- 영어와 한국어를 같이 쓴다. 사실은 공식 페이지로만(WebFetch 또는 기본 옵션 curl, `-L` 허용). User-Agent 위장·우회 금지, VPN·지역 우회 안내 금지. 확인 못 한 것은 그렇다고 쓴다. 날짜 "2026-12-14 기준", `lastVerified: 2026-12-14`.
- 형식은 같은 폴더의 최근 글을 따른다(frontmatter: title, description, seoTitle, seoDescription, sidebar.label, level, category, tools, duration, prerequisites, lastVerified, sources, status). PromptBox 안 중괄호 금지.
- **루틴 관리 파일 금지:** `claude-news.mdx`, `weekly.mdx`, `updates.mdx`(두 언어). 담당 외 파일 수정 금지.
- 한국어 작성 뒤 `python3 scripts/fix-korean-bold.py <ko 파일들>`. `npm run check:numbers` 통과. **빌드하지 않는다**(동시 빌드 충돌). 새 의존성·git 커밋 금지.
- SEO 원칙: `seoTitle`은 검색어 그대로의 정확한 제품명(영문 제품명은 한국어 글에도 영문 그대로 포함)과 할 일을 앞쪽에. 60자 안팎. `seoDescription`은 120~155자(한국어 80~110자), 누가·무엇을·어떻게. 과장·낚시 금지, 본문이 실제로 다루는 것만.

## G1 — automation 새 글: Google Sheets와 Copilot 연결하기
- 슬러그 `automation/55-google-sheets-copilot`, 라벨 "25."(두 언어).
- 검색 의도: "how to connect google sheets to copilot". Microsoft Copilot(앱·Windows의 커넥터: Google Drive 등), Microsoft 365 Copilot, GitHub Copilot 등 어떤 "Copilot"이 Google Sheets와 어떻게 연결되는지 공식 문서로 정리하고, 연결이 공식 지원되지 않는 경우의 현실적인 대안(CSV/XLSX 내보내기 후 업로드, Excel로 열기 등)을 단계별로. 관련 글 automation/23, 24, 19, 44 링크.
- seoTitle·seoDescription 포함. 조사 기록 `docs/research/google-sheets-copilot.md`.

## G2 — media 새 글: Nano Banana 3로 이미지 만들기
- 슬러그 `media/45-nano-banana-3`, 라벨 "22."(두 언어).
- Gemini 앱의 새 이미지 모델 Nano Banana 3: 어디서 쓰나(Gemini 앱·웹, 플랜별 한도), 만들기·편집 단계, 좋은 프롬프트, 이전 모델(Nano Banana 2·Pro)에서 달라진 점, SynthID·워터마크, 저작권·초상권 주의. 근거: https://blog.google/innovation-and-ai/products/gemini-app/nano-banana-3-gemini-app/ , https://support.google.com/gemini/answer/14286560 와 연결된 공식 문서. 관련 글 media/30, 11, 36 링크.
- seoTitle·seoDescription 포함. 조사 기록 `docs/research/nano-banana-3.md`.

## G3 — 신기능 글의 seoTitle·seoDescription 다듬기 (frontmatter만)
- 대상(두 언어): claude/c34~c39, agents/02-meta-muse(2026-12-10 한국 출시 반영), agents/04-openai-dots, agents/13, chat/56, chat/57, coding/48, claude/c08-skills, claude/c28, claude/c19.
- 각 글 본문을 읽고, 본문이 실제 다루는 범위 안에서 seoTitle·seoDescription을 위 원칙대로 추가하거나 고친다. `title`, `description`, 라벨, 본문은 바꾸지 않는다. 한국어는 한국어 검색어(예: "클로드 듀엣", "메타 뮤즈")와 영문 제품명을 함께.
- 바꾼 전후를 `docs/research/seo-titles-2026-12-14.md`에 표로 남긴다.

## 보고
- 바꾼 파일, 한 줄 요약, 확인한 URL, 확인하지 못한 것, check:numbers 결과
