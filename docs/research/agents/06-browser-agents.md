# agents/06 조사 노트 (브라우저 에이전트 비교)

확인일 2026-10-15. 한 페이지씩 curl로 열람.

## 출처
- Claude: https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome , https://support.claude.com/en/articles/12902446-claude-in-chrome-permissions-guide , https://www.anthropic.com/supported-countries
- ChatGPT: https://learn.chatgpt.com/llms.txt (색인) , https://learn.chatgpt.com/docs/browser.md , https://learn.chatgpt.com/docs/chrome-extension.md
- Gemini: https://support.google.com/gemini/answer/16596215 (Manage your tasks & workflows in Gemini Apps) , https://support.google.com/gemini/answer/13575153 (Where you can use the Gemini web app)

## 확인한 사실
- Claude in Chrome: 모든 유료 플랜, 사이드 패널 베타(Max/Team Cowork 세션, Pro 순차). 모드 Manual/Auto/Skip. 구매·계정 생성·거래·영구 삭제 불가. South Korea 제공 국가 목록 포함.
- ChatGPT: Browser는 웹·데스크톱 앱. 내장 브라우저는 별도 프로필, Settings > Browser. 확장: Chrome/Edge/Brave/Opera/Vivaldi, Settings > Computer Use, 사이트 권한 Allow once/Allow for this site/Allow for all sites/Decline. Work 클라우드 브라우저: 사이트 로그인은 웹·모바일 Plus/Pro, Enterprise/Edu 불가, 클라우드 브라우징은 Free·Go 제외 유료 플랜 모든 지역, Settings > Cloud browser(Always ask/Auto approve/Always allow). 구매·제출 등 확인 요청, 내장 브라우저는 파일 업로드 자동화 불가.
- Gemini: 작업(Tasks)은 AI Pro/Ultra, 개인 계정, 18세 이상, Keep Activity, Personal Intelligence 필요. EEA·나이지리아·스위스·영국 제외. 모바일 앱·Mac 앱·웹. Chrome auto browse는 데스크톱만, 로컬 Chrome 또는 원격 브라우저. Gemini 웹앱 지원 국가·언어 목록에 South Korea·Korean 포함.

## 확인하지 못한 것
- ChatGPT 내장 브라우저·확장의 플랜 조건, 가격. (help.openai.com 등 차단 사이트는 열지 않음)
- ChatGPT·Gemini 브라우저 기능의 한국어 지원 수준과 한국 제공 확정 문장(Work는 "all regions"만).
- Gemini 작업 기능의 한국 제공을 명시한 문장(제외 지역 목록에 한국 없음, 일반 지원 국가 목록에는 있음).
- Chrome auto browse 별도 도움말(미열람).
- 요금 수치(의도적으로 제외).

## 2026-10-26 재확인
- 변경 없음. Claude in Chrome(support 12012173, 12902446): 유료 4개 플랜, Chrome 전용(타 Chromium 불가), 사이드 패널은 Max·Team Cowork 세션/Pro 순차, 권한 모드 3종·사이트 옵션 동일. 단 get-started 페이지에는 "베타"가 1Password(macOS)에만 표기되고 사이드 패널 베타 문구는 확인되지 않음(요약 열람이라 확정 못 함, C11 본문은 "사이드 패널 베타"). anthropic.com/supported-countries에 South Korea 있음. claude.com/pricing: Pro $17(연)/$20(월), Max $100부터, Team 동일.
- ChatGPT(learn.chatgpt.com/docs/browser, chrome-extension): Work 클라우드 브라우저 사이트 로그인 Plus·Pro(Enterprise·Edu 제외), 확장 승인 옵션 4종, 브라우저 목록 동일, 플랜·지역 조건 문서에 없음.
- Gemini(support.google.com/gemini 16596215, 13575153): Google AI Pro/Ultra, EEA·나이지리아·스위스·영국 제외, auto browse 데스크톱만, 원격 브라우저 모바일, 예약 경고 동일. South Korea·Korean 목록에 있음.

## 2026-12-28 재점검
- 변경: ChatGPT 웹사이트 로그인 "Plus·Pro" → learn.chatgpt.com/docs/browser "Plus, Pro, and Business … isn't available for Enterprise or Edu workspaces". 클라우드 브라우징 "all regions on paid plans other than Free and Go" 동일. Chrome 3가지 모드, 사이드 패널 기본 Automatically approve, 한국 지원(Anthropic·Gemini) 동일. lastVerified 2026-12-28.
