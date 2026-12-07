# 작업 명세 — 39단계: 12월 월간 점검 권고 반영

작성: 기획 담당 · 구현: 코딩 에이전트 2명 (Y1, Y2)

배경: 2026-12-01 월간 점검(`docs/research/audit-2026-12-01.md`)의 "주인에게 권고"와 "확인 못 한 것" 중에서 구조를 크게 바꾸지 않고 고칠 수 있는 것을 처리한다. 겹치는 글을 합치는 일은 이번에 하지 않는다.

## 공통 규칙
- 영어와 한국어를 같이 고친다. 바뀐 것만 고치고 글을 다시 쓰지 않는다.
- 사실을 고친 글은 `lastVerified: 2026-12-06`로 바꾸고, 근거 URL이 `sources`에 없으면 추가한다. 날짜는 "2026-12-06 기준 / as of 2026-12-06"로 적는다.
- curl은 기본 옵션만 쓴다(`-L` 허용). User-Agent 위장이나 우회는 하지 않는다. 열리지 않거나 막힌 페이지는 바꾸지 말고 보고만 한다. VPN·지역 우회 안내는 쓰지 않는다.
- `claude-news.mdx`, `weekly.mdx`, `updates.mdx` 본문은 건드리지 않는다. `Head.astro`는 건드리지 않는다.
- PromptBox 안에는 중괄호를 쓰지 않는다. frontmatter `requires`는 두 언어가 같아야 한다.
- 빌드: `npx astro build --outDir /tmp/build-<담당>`. 공유 캐시 충돌이 나면 잠시 후 재시도한다. 링크 검사는 반드시 통과해야 한다.
- git 커밋·푸시는 하지 않는다. `playwright install`은 실행하지 않는다.
- **파일 담당:** Y1은 `chat/`, `agents/`, `automation/`, `media/`, `dev/` 본문만 고친다. Y2는 그 밖의 파일(`basics/`, `coding/`, `start/`, `src/`, `scripts/`, `README.md`, `astro.config.mjs`)만 고친다.

## Y1 — 오래된 메모 재확인 (사실 확인)
1. 비-Claude 섹션에 남은 "2026-10-xx 기준 / as of 2026-10" 와 "확인 못 함 / couldn't confirm / not verified" 메모를 grep으로 모두 찾는다. 대상 예: chat/22·29, automation/34·37·38, media/14·33.
   - 각 항목의 공식 페이지를 다시 열어 지금도 맞는지 확인한다.
   - 맞으면 날짜만 "2026-12-06 기준"으로 올린다. 달라졌으면 공식 문구대로 고친다. 확인되면 "확인 못 함"을 지운다.
   - 공식 페이지가 막혀 확인할 수 없으면 문구를 그대로 두고 보고서에 적는다.
2. chat/02·chat/05의 "Claude 앱 200K~1M"과 C1의 "API 4개 모델 1M"이 충돌처럼 읽힌다. 앱과 API의 범위가 다르다는 점을 한 줄로 분명히 한다. 수치는 공식 문서로 확인한다(C1·C16의 값과 맞춘다. claude/ 파일은 읽기만 한다).
3. agents/01 비교표(2026-10-10 기준)를 다시 확인하고 바뀐 칸만 고친다.
4. agents/02 "올해 후반 Muse Confidential VM 예정"을 "2026년 후반 예정(Meta, 2026-09-08 발표)"처럼 연도가 드러나게 바꾼다. 그 사이 출시됐는지도 확인한다.
5. agents/04 문제 해결의 "Enterprise 관리자가 안 켬"을 지금 공식 안내(기본 켜짐, 워크스페이스가 옵트아웃 가능)에 맞춘다.
6. dev/17 thinking 표의 Sonnet 4.5 행에 "2026-11-30 API 퇴역" 메모를 단다.

## Y2 — 링크·표·번호·정리
1. **가격 링크:** "가격/요금" 라벨로 basics/08을 가리키는 링크(basics/07:186, basics/11:56·144·188, basics/16:57·196 부근, 한국어 대응)를 basics/22로 바꾼다. "무엇을 고를까" 맥락의 링크는 basics/08 그대로 둔다.
2. **coding/36:** ChatGPT 요금표를 Codex와 관련된 행만 남기고 나머지는 basics/22 링크로 대신한다.
3. **번호 참조 검사 스크립트:** `scripts/check-numbers.mjs`를 만든다.
   - 본문에서 "N편 / N. / Tutorial N" 같은 번호와 함께 내부 튜토리얼 링크가 쓰인 곳을 찾는다.
   - 링크 대상의 사이드바 번호(frontmatter `sidebar.order` 등 실제 번호 출처를 확인해서 쓴다)와 다르면 파일:줄을 출력하고 종료 코드 1을 낸다.
   - `package.json`에 `"check:numbers"` 스크립트로 등록한다. 빌드에는 넣지 않는다. 지금 저장소에서 실행해 통과(또는 남은 불일치를 고친 뒤 통과)하게 한다.
4. **홈 "이어 보기" 카드 번호:** 홈 대시보드의 "읽던 글 이어 보기" 카드는 파일 번호 순서로 "30/33"을 보이고, 튜토리얼의 SeriesBar는 사이드바(하위 그룹 포함) 순서로 "24/33"을 보인다. 홈 카드도 SeriesBar와 같은 사이드바 순서를 쓰게 한다(`src/data/topic-groups.mjs` 순서 + 기타). 빌드 때 순서 목록을 넘기는 방식이면 된다.
5. **정리:**
   - README 77·85행과 `scripts/screenshot.mjs`의 `/components-preview/`를 실제 주소 `/ko/components-preview/`로 고친다(실제 주소인지 먼저 확인).
   - `src/lib/tutorials.ts`의 쓰이지 않는 `levelLabels`·`categoryLabels` export를 grep으로 확인한 뒤 지운다. 내부에서 쓰이면 export만 뗀다.
6. **이름 맞추기:**
   - 사이드바 "Claude 소식 / Claude news"를 페이지 제목과 같은 "Claude 최신 소식"으로 맞춘다(영어도 페이지 title에 맞춘다). 페이지 본문은 건드리지 않는다.
   - 직무별 안내 링크 문구를 "직무별 AI 활용 / AI by Job Role"로 통일한다(basics·coding·start·src 범위에서만; 다른 폴더는 보고만).
   - start/advanced의 "1~3단계" 제목 아래 카드가 4개다. 제목을 실제 카드 수와 맞춘다.

## 보고
- 고친 파일과 변경 한 줄 요약
- 확인한 URL, 확인하지 못한 항목(막힌 사이트 포함)
- 빌드 결과(페이지 수, 링크 검사), Y2는 `npm run check:numbers` 결과
