# media/39 Audio overviews (B2, 2026-11-04)
Fetched one page at a time with plain curl (default options, -L, no UA change); all HTTP 200.
- support.google.com/gemininotebook/answer/16212820 (Generate Audio Overview in Gemini Notebook): Studio panel > Audio Overview; edit access needed to generate/delete; formats Deep Dive (default, two hosts), The Brief (single speaker, under two minutes), The Critique, The Debate; choose language; length Shorter/Default/Longer (English Only); prompt to focus topics or expertise level; AI-generated incl. voices, may contain inaccuracies or audio glitches; "a couple of minutes" to generate; playback speed via More; listen while using notebook; Load previous audio, View custom prompt; share link (notebook shared or public; public sharing only for consumer accounts, disabled for Workspace Enterprise/Education), share notebook, Download (Play Books ebook sources may block download); deleted audio breaks old links; interactive mode English only, newly generated only, shared links not interactive; 80+ languages, default = Google Account preferred language, list includes Korean; mobile app may have limitations.
- support.google.com/gemininotebook/answer/17670842 (usage limits): compute-based; quota refresh every 5 hours up to weekly limit; Without plan standard, AI Plus 2x, AI Pro 4x, AI Ultra 5x or 20x of AI Pro; Settings > Usage; Generate later (web only, may take a couple hours); limits may change.
- support.google.com/gemininotebook/answer/16215270 (sources): source types list, 500,000 words or 200MB per source, 50 sources for Free users; advice not to upload documents without rights; Drive sync.
- support.google.com/gemininotebook/answer/16164461 (Learn about): 80+ languages, browser availability, business/school accounts mostly have access; audio overviews listed as an output format.
- Not confirmed: the Gemini app (gemini.google.com) own audio overview feature (help page not read); pricing in KRW or any currency; actual generated audio length/quality (nothing was generated); exact UI labels on screen; whether a Korean-language interface exists; which countries the mobile app supports (not read); any length limit in minutes for Deep Dive.
- Links: chat/21-notebooklm, chat/02, media/14, media/15, basics/04, basics/05, basics/09. Build: npx astro build --outDir /tmp/build-b2.

## 2026-12-07 재확인
- 다시 연 출처: Gemini Notebook 도움말 16212820(Deep Dive/Brief/Critique/Debate, 80개+ 언어, Shorter/Default/Longer(영어만), 몇 분 소요, 편집 권한 필요), 16215270(소스당 50만 단어·200MB, 무료 50개), 17670842(5시간·주간, Plus 2x·Pro 4x·Ultra 5x/20x), 16164461.
- 변경 없음.

## 2026-12-21 점검
- 읽은 URL: support.google.com/gemininotebook/answer/16212820, 16215270, 17670842, 16164461.
- 바뀐 것(EN/KO): 16212820의 형식 목록이 Deep Dive / Brief / **Immersive**(음악·효과음이 있는 여러 화자 대화, 억양·톤·분위기 프롬프트나 추천 쇼 형식, 18세 이상, 순차 제공, 웹에서 일일 한도 내 미리 듣기)로 바뀌고 Critique·Debate와 Shorter/Default/Longer 길이 안내, '주제·전문성 수준' 프롬프트 문장이 빠짐. 생성 시간도 "a while"로, Generate now/later 선택 추가, "View custom prompt" 안내 추가. → 요약·용어표(Immersive 추가, Critique/Debate는 '예전 도움말 형식'으로)·도움말 표(길이·생성 시간)·2단계·형식 표·3단계·빠른 참조 수정.
- 그대로: 80개+ 언어, 대화형 모드 영어·Deep Dive만, 소스당 50만 단어·200MB, 무료 50개, 한도 Plus 2x·Pro 4x·Ultra 5x/20x.
- 확인 못 함: 한국어 화면에 Critique/Debate·길이 옵션이 아직 보이는지, Immersive의 한국어 지원.
