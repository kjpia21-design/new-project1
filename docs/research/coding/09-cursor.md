# coding/09 Cursor로 기존 코드 이해하고 고치기

## 조사 방법
2026-10-10 5단계에서 cursor.com 공식 페이지 원문을 직접 열어 대조했다(WebFetch는 이름 해석 실패, curl로 동일 공식 URL 열람). 아래는 모두 "원문 확인"이다.

## 핵심 사실 (원문 확인 2026-10-10)
- Quickstart: macOS 12+ .dmg, Windows 10+ .exe, Linux apt/dnf 권장(AppImage 대안). 폴더를 고른 뒤 Cmd/Ctrl+I로 Agent를 열어 코드베이스 설명 요청. Shift+Tab은 Plan Mode 토글로도 안내. (https://cursor.com/docs/get-started/quickstart)
- 프로젝트 열기: File > Open Folder. Agent: Cmd+I(Mac)/Ctrl+I. 편집은 작업 중 적용, diff 뷰에서 검토·거부. @로 파일·폴더 지정. (https://cursor.com/help/getting-started/first-project.md)
- Agent 도움말: Stop 버튼으로 중단, 메시지에 마우스를 올려 오른쪽 아래 Restore Checkpoint로 파일 롤백(대화는 유지). 모드 4개: Agent / Ask(읽기 전용) / Plan / Debug. Shift+Tab 순환 또는 모드 선택 드롭다운. 규칙은 네 모드 모두 적용. (https://cursor.com/help/ai-features/agent , https://cursor.com/help/ai-features/ask-mode)
- Rules: Project Rules는 `.cursor/rules`의 **`.mdc`** 파일(일반 `.md`는 프런트매터가 없어 무시, 일반 마크다운은 AGENTS.md). 적용 방식 Always Apply / Apply Intelligently / Apply to Specific Files / Apply Manually. User/Team Rules, AGENTS.md. (https://cursor.com/docs/rules) [4단계 검색 요약은 ".md 무시"만 있고 .mdc 확장자는 빠져 있었음 -> 보완]
- 제외: `.cursorignore`(.gitignore 문법)는 Agent, Tab, Inline Edit, @ 멘션 접근을 막음. 터미널·MCP 도구는 막지 못하며 완전한 보호는 보장 안 함. .gitignore와 lock 파일은 기본 제외. (https://cursor.com/docs/context/ignore-files) `.cursorindexingignore`는 원문에서 찾지 못해 본문에서 삭제.
- 색인: 현재 문서는 Instant Grep(내 컴퓨터에서 색인 생성, 파일 경로·코드 업로드 및 임베딩 저장 없음)을 설명. 4단계의 "자동 인덱싱해 컨텍스트로 제공" 서술은 낡아 수정. 단 Agent가 연 파일 내용은 모델 요청에 포함될 수 있음. (https://cursor.com/docs/context/codebase-indexing)
- Privacy Mode: 켜면 고객 데이터를 학습에 쓰지 않고 모든 제공자와 ZDR 유지. 남용 탐지 시 저장될 수 있고 non-ZDR 모델은 별도 표시/관리자 opt-in. 끄면 학습에 쓸 수 있음. (https://cursor.com/data-use)
- 요금(USD, 2026-10-10): Hobby 무료(카드 불필요, Agent 요청 제한적, Auto 모델로 Agent/Chat/Tab), Pro $20/월, Pro+ $60, Ultra $200, Teams Standard $40/Premium $120(사용자당), Enterprise 문의, 인도 한정 Start ₹649. 한도 초과 시 추가 사용량 결제 또는 업그레이드. (https://cursor.com/pricing , https://cursor.com/help/account-and-billing/pricing , https://cursor.com/docs/models-and-pricing)
- Cursor CLI 존재(docs 내비게이션 CLI 항목). Claude Code VS Code 확장은 Cursor에도 설치 가능. (https://code.claude.com/docs/en/overview)

## 확인 못 함
- 한국어 UI 지원 여부(문서 언어 목록은 영/중/러/일/포/스, 한국어 없음. 앱 UI 언어와는 별개라 단정 안 함).
- Hobby 한도의 구체 수치(원문에 수치 없음 -> "한도가 있음"으로만 표기).
- 한국 가격·부가세.
- 릴리스 노트(원문 확인): 이전 메시지를 수정해 다시 보내고 파일이 바뀌어 있으면 "Revert files to this message?"를 묻고 Revert Files/Keep Files 중 선택, Ask 모드에서는 묻지 않음. 본문 서술과 일치.

## 출처 목록 (모두 직접 열람, 2026-10-10)
- https://cursor.com/docs/get-started/quickstart
- https://cursor.com/help/ai-features/agent
- https://cursor.com/help/ai-features/ask-mode
- https://cursor.com/help/getting-started/first-project.md
- https://cursor.com/docs/rules
- https://cursor.com/docs/release-notes/ide
- https://cursor.com/data-use
- https://cursor.com/docs/context/ignore-files
- https://cursor.com/docs/context/codebase-indexing
- https://cursor.com/help/account-and-billing/pricing
- https://cursor.com/docs/models-and-pricing
- https://cursor.com/pricing
- https://code.claude.com/docs/en/overview


## 6단계 재점검 (2026-10-10)
- cursor.com/docs/get-started/quickstart(curl 200)에 UI 언어 언급 없음. 한국어 UI 지원은 미확인 유지.

## 2026-10-12 재점검
- 모든 출처 재열람 성공(WebFetch, first-project.md는 curl 200). 요금(Hobby 무료, Pro $20, Pro+ $60, Ultra $200, Teams $40/$120, Enterprise 문의, 인도 Start ₹649), 모드 4종, Rules(.mdc, 적용 4종), Privacy Mode, 색인(Instant Grep, 로컬) 모두 기존 서술과 일치.
- 새로 확인: ignore-files 문서의 기본 제외 목록에 lock 파일 외 `.env*`, `.git/`, `node_modules/`, 바이너리·압축·이미지·미디어가 포함됨 -> 본문 반영. 계층형 .cursorignore(Settings > Indexing > Ignore Files)와 전역 ignore 목록 존재. models-and-pricing: Teams Premium은 Standard 대비 Agent 한도 5배.
- 릴리스 노트(3.19~3.24)에서 Plan/Debug 모드·한국어 관련 변경 없음. 한국어 UI 지원 여부는 여전히 미확인.

## 2026-10-19 재점검
- 요금제 변경: cursor.com/pricing, cursor.com/help/account-and-billing/pricing, cursor.com/docs/models-and-pricing 기준으로 신규 가입 플랜이 Free $0 / Plus $8 / Premium $30 / Super $100 / Ultra $200 / Teams 좌석당 $30·$100·$200 / Enterprise 문의로 바뀜. 연 결제 Plus $80, Premium $300, Super $1,000, Ultra $2,000. 클라우드 에이전트는 Premium 이상(Plus 제외). 예전 Hobby(무료)·Pro $20·Pro+ $60·Ultra $200·Teams Standard $40·Teams Premium $120·인도 Start ₹649는 기존 구독자용(가격 도움말). 사용량은 주간 풀. 본문 요금제 표를 이에 맞게 수정.
- 한국 가격/원화는 여전히 공식 페이지에 없음.
- 재확인(변경 없음): Agent/Ask/Plan/Debug 모드, Shift+Tab, Cmd/Ctrl+I, Restore Checkpoint, Rules `.mdc` 필수, `.cursorignore` 동작, Privacy Mode, 색인 설명, 설치 형식(.dmg/.exe/apt·dnf), macOS 12+/Windows 10+. first-project.md는 WebFetch에서 404, curl은 시간 초과(미확정). 확장자 없는 first-project 페이지는 열려 File > Open Folder, Cmd/Ctrl+I를 확인함.

## 2026-10-26 재점검
- 열람: pricing 도움말, quickstart, agent, ask-mode, rules, data-use, release-notes(IDE 3.23~3.27), ignore-files, codebase-indexing, first-project.md. models-and-pricing·가격 문서는 curl로 새 요금 체계(Free/Plus $8/Premium $30/Super $100/Ultra $200, Teams $30·$100·$200, 레거시 Hobby·Pro·Pro+·Start) 재확인.
- 본문과 일치하여 변경 없음: 요금제 표, 모드 4종(Agent·Ask·Plan·Debug), Cmd/Ctrl+I, Shift+Tab, Restore Checkpoint, Rules 4종 적용 방식(.mdc), File > Open Folder, 색인(로컬, 경로·코드 업로드 안 함), 기본 제외 목록.
- 새로 확인(미반영): Rules 만들기는 채팅에서 /create-rule 또는 Customize > Rules > Add Rule. 3.26에서 + 메뉴 파일 항목 이름이 Attach로 바뀜. Instant Grep은 베타로 표기. Privacy Mode 기본값과 Teams 강제 여부는 data-use 페이지에 없음.

## 2026-12-07 재확인
- Claude Code changelog 최신 2.1.337(2026-12-04)까지 확인(2.1.326~2.1.337 Added/Changed 읽음).
- cursor.com/help/*, cursor.com/docs/* 주소가 docs.grok.com/build/agents-window/... 로 리다이렉트되고, 페이지 제목은 'SpaceXSI Docs', 제품명은 'Grok Build'. 가격 도움말: "Grok Build is part of The X Subscription, one subscription for Grok, Grok Build, and X. New customers choose a plan on The X Subscription." cursor.com 첫 화면과 IDE 릴리스 노트(3.31)는 여전히 Cursor 이름.
- 그대로: Free / Plus $8 / Premium $30(4x) / Super $100(15x) / Ultra $200(50x) / Teams $30·$100·$200, 연간 $80·$300·$1,000·$2,000, 레거시(Hobby, Start ₹649, Pro $20, Pro+ $60, Ultra $200, Teams Standard $40, Premium $120). 모드 4종(Agent/Ask/Plan/Debug), Shift+Tab, Cmd+I, Restore Checkpoint, .mdc 규칙과 적용 방식 4종, 검색 인덱스는 로컬, Privacy Mode·ZDR 문구.
- 바뀐 것: 가격 단락에 '도움말·문서가 docs.grok.com에서 Grok Build / The X Subscription으로 안내됨' 한 문장 추가(2026-12-07 기준, 시작 시점은 단정하지 않음). 근거: https://cursor.com/help/account-and-billing/pricing (→ docs.grok.com/build/agents-window/help/account-and-billing/pricing).
- 바뀐 것: `.cursorignore` 차단 대상에서 Inline Edit 삭제(공식 목록: Agent·Tab, @ 멘션). Agent 도움말: "Cmd+K / Ctrl+K used to open inline edit, which has been replaced by this workflow." 근거: https://cursor.com/docs/context/ignore-files (→ docs.grok.com/build/agents-window/reference/ignore-file), https://cursor.com/help/ai-features/agent
- 참고: .md 주소(codebase-indexing.md, ignore-files.md)는 리다이렉트 후 404. 확장자 없는 주소는 정상(각각 agent/tools/search, reference/ignore-file로 이동). frontmatter 주소는 그대로 둠.

## 재점검 2026-12-14 (부분)
- cursor.com/help/account-and-billing/pricing → docs.grok.com/build/agents-window/help/account-and-billing/pricing 로 이동. Free $0, Plus $8, Premium $30(4x), Super $100(15x), Ultra $200(50x), Teams $30/$100/$200 좌석, 연간 $80/$300/$1,000/$2,000, 레거시(Hobby, Start ₹649, Pro $20, Pro+ $60, Ultra $200, Teams Standard $40, Teams Premium $120) 모두 본문과 일치. Plus는 Cloud Agents 제외, Premium 이상 포함 일치. 본문 수정 없음. 다른 출처는 읽지 않아 lastVerified 유지.

## 2026-12-21 점검
- 읽은 URL(curl, 리다이렉트 따라감): cursor.com/help/account-and-billing/pricing(→ docs.grok.com/build/agents-window/help/account-and-billing/pricing), cursor.com/docs/models-and-pricing, docs/get-started/quickstart, help/ai-features/agent, help/ai-features/ask-mode, help/getting-started/first-project.md, docs/rules, docs/context/ignore-files(→ reference/ignore-file), docs/context/codebase-indexing(→ agent/tools/search), docs/release-notes/ide(→ grok.com/product/build/changelog), cursor.com/data-use, grok.com/pricing, code.claude.com/docs/en/overview
- 바뀐 것: 가격 단락의 기준일만 2026-12-14 → 2026-12-21(가격·리다이렉트 상황 재확인).
- 그대로: Free / Plus $8 / Premium $30(4x) / Super $100(15x) / Ultra $200(50x) / Teams $30·$100·$200, 연간 $80·$300·$1,000·$2,000, 레거시(Hobby, Start ₹649, Pro $20, Pro+ $60, Ultra $200, Teams Standard $40, Teams Premium $120), Plus는 Cloud Agents 제외, 모드 4종·Shift+Tab·Cmd+I·Restore Checkpoint, `.mdc` 규칙과 적용 방식 4종, `.cursorignore`(Agent·Tab·@ 멘션, 터미널·MCP는 못 막음), 검색 인덱스 로컬, Privacy Mode·ZDR 문구.
- 확인 못 함: 한국 제공 여부·원화 가격(공식 페이지에 없음).
