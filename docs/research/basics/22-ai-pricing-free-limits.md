# basics/22 조사 노트 (Claude·ChatGPT·Gemini 요금과 무료 한도)

확인일 2026-11-23. 한 페이지씩 기본 curl(-L)로 열람(모두 HTTP 200). 차단 우회 없음. HTML에서 텍스트만 추출해 읽음.

## 열람한 공식 페이지
- https://claude.com/pricing
- https://learn.chatgpt.com/docs/pricing (Work·Codex 가격 페이지; 플랜 가격 $0/$8/$20/$100부터/Business $20·$25)
- https://chatgpt.com/pricing (플랜별 기능표는 읽혔으나 가격 숫자는 텍스트로 추출되지 않아 가격은 learn.chatgpt.com에서 인용)
- https://gemini.google/subscriptions/ (United States 표시)
- https://support.google.com/gemini/answer/16275805
- 시도했으나 글에 쓰지 않음: help.openai.com/en/articles/9275245 (200 응답, 내용 미사용), openai.com/chatgpt/pricing (chatgpt.com/pricing과 동일 크기)
- 사이트 내: agents/09, claude/c02, basics/08·16, docs/research/claude/plans-2026-10-31.md, agents/09 노트(11-04)와 대조

## 확인한 사실 (2026-11-23)
- Claude: Free $0(5시간·주간 제한), Pro $17 연간/$20 월, Max $100(Pro 5배), Ultra $200(5시간 한도 없음·주간 10배). Claude Code는 Free No, Pro 이상 Yes. 11-04 값과 동일.
- ChatGPT: Free $0 / Go $8 / Plus $20 / Pro $100~ / Business $20·$25. Free: GPT-6 텍스트 채팅 무제한(남용 방지 조건), 업로드·이미지·음성·딥리서치·메모리 제한. Go는 광고 포함 가능. Instant 컨텍스트 Free 27K. Plus 5시간당 로컬 메시지 추정치는 모델 목록이 11-04와 달라짐(예: GPT-6.2 Astra 6-50, GPT-6 Luna 350-3,000).
- Gemini: Free $0 (표준 한도, 32k), Plus $4.99 (2x, 128k), Pro $19.99 (4x, 1M), Ultra $99.99/$199.99 (5x/20x). 5시간마다 갱신·주간 한도, 예고 없이 변경 가능, AI 플랜은 한도 시 Flash-Lite로 계속. 구독 페이지에 AI 크레딧 구매로 한도 확장 가능 문구.

## 확인하지 못함
- 원화 가격(세 서비스), 나라별·앱스토어 결제별 가격 차이.
- 무료 플랜의 고정 메시지 수(세 서비스 모두 공개 안 됨).
- Gemini 기능별 일일 횟수, ChatGPT 일반 채팅 메시지 수 표.
- chatgpt.com/pricing의 가격 숫자(렌더링되어 텍스트에 없음).

## 파일
- src/content/docs/basics/22-ai-pricing-free-limits.mdx, src/content/docs/ko/basics/22-ai-pricing-free-limits.mdx

## 2026-12-07 재확인
- 기본 curl/WebFetch로 재열람: claude.com/pricing, chatgpt.com/pricing, learn.chatgpt.com/docs/pricing, gemini.google/subscriptions/(United States), support.google.com/gemini/answer/16275805. 가격은 모두 동일(Claude $0/$17·$20/$100/$200, ChatGPT $0/$8/$20/$100·$200·$500/Business $20·$25, Gemini $0/$4.99/$19.99/$99.99·$199.99). claude/C2와 일치.
- 수정: Claude Free 목록에 "Claude Design, Slides, Docs" 추가(가격 페이지 Free 카드).
- 수정: Gemini 플랜 카드 문구가 바뀜. Plus = Gemini 4 Hydrogen, Gmail 안의 Gemini, 400GB(비교표: Nano Banana Pro 이미지, 동영상 Omni Flash). Pro = "Everything in Plus" + Gemini 4 Neon, Docs·Sheets·Drive·Slides 안의 Gemini, YouTube Premium Lite, 5TB. Ultra = Gemini 4 Carbon, Project Genie 등 조기 체험, YouTube Premium family, 20TB(5x)/30TB(20x). Free 카드는 "Access to Gemini, 15 GB"만 표시 → 무료 기능은 도움말 16275805의 기능 표(체크 아이콘을 HTML에서 판독)로 기재: 플랜 없이 Canvas, Skills, Storybook, 연결된 앱, Deep Research, Tasks, Nano Banana 2 이미지, 음악 생성 가능 / Daily brief, Nano Banana Pro 다시 만들기, 동영상, 예약 작업은 플랜 필요.
- 충돌: 구독 페이지 비교표는 Daily Brief(US only)를 Free 포함으로, 도움말 표는 Free 미포함으로 표시 → 본문(23편)에 미확인으로 적음.
- 수정: 도움말에 "AI Pro·Ultra는 AI 크레딧 구매 가능" 문구 → 본문 반영.
- 수정: 원화 가격 "확인하지 못함" 문구가 기초 8편(한국 App Store 원화 가격 수록)과 어긋나 "웹 원화 가격은 없음, App Store 가격은 8편 참고"로 정리. 구글 플레이는 미확인.
- 문서 내 기준일 2026-11-28 → 2026-12-07.


## 재점검 2026-12-14
- 기본 curl/WebFetch로 재열람: claude.com/pricing, chatgpt.com/pricing, learn.chatgpt.com/docs/pricing, gemini.google/subscriptions/(United States), support.google.com/gemini/answer/16275805.
- 가격은 모두 그대로: Claude $0/$17(연 $200)·$20/$100/$200, ChatGPT $0/$8/$20/$100·$200·$500/Business $20·$25(2인 이상), Gemini $0/$4.99/$19.99/$99.99·$199.99. claude/C2 가격·배수(Max 5x, Ultra 주간 10x·인증 계정 5시간 한도 없음, API 크레딧 $100/$200, Team $20·$25/$100·$125)와 일치.
- 수정: Plus 5시간당 로컬 메시지 추정치 표에 최신 모델 GPT-6.3 Astra(18~150) 추가됨 → 본문 예시를 "GPT-6.2 Astra 6~50"에서 "GPT-6.3 Astra 18~150"으로 (https://learn.chatgpt.com/docs/pricing). chatgpt.com/pricing Plus 카드도 "Advanced reasoning models with GPT-6.3".
- 수정: Gemini 이미지 생성 모델 이름이 Nano Banana 3로 바뀜(도움말 기능표 "Image generation with Nano Banana 3", 플랜 없이도 체크). Free 칸 Nano Banana 2 → 3, Plus 칸의 "Nano Banana Pro 이미지 생성" 삭제하고 "제한적인 동영상 생성(Gemini Omni Flash)"로 정리(요금제 FAQ: "limited access to Gemini Omni Flash"). https://support.google.com/gemini/answer/16275805 , https://gemini.google/subscriptions/
- 문서 기준일 2026-12-07 → 2026-12-14.
- 참고(본문 미반영): Claude Pro 카드 목록이 "Hand off and schedule tasks, Claude Data(+Sheets·Whiteboards 베타), Claude Code, Claude Duet, Claude Science, Projects…"로 늘어남. Research는 카드 목록엔 없지만 비교표에서 Pro Yes. 가격 페이지 공지 "Claude Duet is now available on Pro, Max, Ultra, and Team plans in supported countries, with no waitlist". Gemini 비교표 Plus 저장공간 "400 GB or 2 TB"(카드는 400 GB).
- 확인 못 함: 원화 웹 가격, 무료 메시지 수(변동 없음).

## 2026-12-21 점검
- 기본 curl로 재열람: claude.com/pricing, chatgpt.com/pricing, learn.chatgpt.com/docs/pricing, gemini.google/subscriptions/(United States), support.google.com/gemini/answer/16275805.
- 가격 변동 없음: Claude $0/$17(연 $200)·$20/$100/$200, ChatGPT $0/$8/$20/$100·$200·$500/Business $20·$25(2인 이상), Gemini $0/$4.99/$19.99/$99.99·$199.99. claude/C2의 가격·배수·API 크레딧과 일치.
- 수정: Claude Free 카드가 "Claude Design, Slides, Docs, Sheets and Whiteboards"로 늘어남 → Free 칸 반영.
- 수정: ChatGPT Plus 카드에서 custom GPTs가 빠지고 "Advanced reasoning models with GPT-6.3, Dots, Expanded projects and scheduled tasks, Expanded access to Codex on desktop, web, and mobile"으로 바뀜(비교표에도 custom GPTs 없음, Plugins 항목). Pro 카드는 "unlimited" 없이 "Faster image creation", "More weekly usage than Plus" → 반영.
- 수정: Gemini Plus 카드·비교표 모델명이 "Gemini Helium"(혜택 목록은 아직 "Gemini 4 Hydrogen")으로 표기 → 두 표기를 함께 적음. Pro·Ultra 카드도 "Gemini Neon/Carbon"(4 없이) 표기지만 혜택 목록은 "Gemini 4 Neon/Carbon"이라 본문 유지.
- 수정(코디네이터 요청): 무료 플랜 코딩 도구 칸을 "Limited Codex access on desktop"으로 구체화, "Work and Codex 가격 페이지" 표현을 "ChatGPT and Codex pricing page"로(페이지 제목 "Compare ChatGPT and Codex plans…").
- 확인 못 함: 원화 웹 가격, 무료 메시지 수(변동 없음).

## 2026-12-28 재점검
- 기본 curl로 재열람: claude.com/pricing, chatgpt.com/pricing, learn.chatgpt.com/docs/pricing, gemini.google/subscriptions/(United States), support.google.com/gemini/answer/16275805.
- 가격 변동 없음: Claude $0/$17(연 $200)·$20/$100/$200, ChatGPT $0/$8/$20/$100·$200·$500/Business $20·$25, Gemini $0/$4.99/$19.99/$99.99·$199.99. Pro FAQ "at least 5x more usage per 5-hour session than Free" 그대로. claude/C2 가격·배수·API 크레딧과 일치.
- 수정: Gemini 구독 페이지 혜택 목록도 이제 "Gemini Helium/Neon/Carbon"(숫자 4 없음)으로 표기, "Gemini 4 Hydrogen" 문구 사라짐 → Plus 칸 괄호 설명 삭제, Pro "Gemini 4 Neon" → "Gemini Neon", Ultra "Gemini 4 Carbon" → "Gemini Carbon" (https://gemini.google/subscriptions/). 페이지 제목은 아직 "Gemini 4 Neon", 한국 App Store 설명은 "Gemini 4 Carbon/Argon".
- 기준일 2026-12-21(·12-25) → 2026-12-28.
