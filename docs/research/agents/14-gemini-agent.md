# Google Gemini 에이전트 조사 노트 (기준일: 2026-11-23)

대상: Google이 Gemini 앱에서 제공하는 에이전트 기능. 공식 이름은 **"Tasks in Gemini"(Gemini의 태스크)**. 도움말 문서에서는 "tasks in Gemini", "Assign Gemini tasks", "task mode"(한국어 도움말: "작업", "작업 모드")라고 부른다. "Gemini Agent"라는 이름은 이번에 연 공식 페이지 본문에서 찾지 못했다(예전 이름과의 관계는 [미확인]).

## 접근 결과
- support.google.com/gemini/answer/16596215 : 200, 열람 성공 (answer/17094507과 같은 문서, 본문 동일).
- support.google.com/gemini/answer/17094507 (+ `?co=GENIE.Platform=Android`, `?hl=ko`): 열람 성공. 한국어판 도움말("Gemini 앱에서 작업 및 워크플로 관리하기") 존재.
- support.google.com/gemini/answer/17094710 (일정), 17208717 (Mac 앱), 18789153 (원격 컴퓨터): 열람 성공.
- **support.google.com/gemini/answer/13575153 (Gemini 웹 앱 지원 국가·언어): 봇 차단 안내(CAPTCHA, "unusual traffic")로 열람 못 함. 우회하지 않음.** 지원 언어 목록은 확인하지 못함.
- gemini.google/overview/agent/ : 200 (영어 "Tasks in Gemini" 소개 페이지). gemini.google/kr/overview/agent/?hl=ko 는 `/kr/overview/productivity/?hl=ko`로 리다이렉트되어 한국어 소개 페이지("Gemini의 태스크") 열람 성공.
- gemini.google/subscriptions/ : 200 (미국 기준 요금).
- blog.google/products/gemini/gemini-agent/ : 404 (존재하지 않는 주소 추측이었음). 다른 blog.google 글은 찾지 않았다.

## 사실 (공식 문장, 인용은 영어 원문)
### 이름·성격
- "You can now start tasks in the same place you start a chat. Assign Gemini tasks to automate complex workflows and manage schedules for ongoing tasks." (support 16596215)
- 소개 페이지: "Tasks in Gemini ... making it a true AI agent rather than just a conversational tool." / "Tasks in Gemini are now accessible directly from the main Gemini chat. Simply flip the toggle from 'Chat' to 'Tasks'."
- 한국어 소개 페이지는 "Gemini의 태스크"로 표기, 도움말은 "작업"/"작업 모드".
- 베타 표기: 도움말 "Gemini's ability to handle tasks is experimental." ("베타"라는 단어는 못 봄). 구독 페이지: Ultra에 "first access to advanced features like Tasks in Gemini (in select countries)".

### 조건·지역·플랜
- "Be 18 or over. Sign in to the Gemini app with a personal Google Account. For now, this feature isn't available if you sign in with a work or school Google Account. Have History on."
- "Available without a Google AI subscription in Australia, Canada, India, Japan, South Korea, and the US."
- "Available with a Google AI Pro or Ultra subscription everywhere else Gemini Apps are supported, except in the European Economic Area, Nigeria, Switzerland, and the United Kingdom."
- "Only available in the Gemini mobile app, the Gemini app on Mac, and the Gemini web app at gemini.google.com."
- 한국어 도움말: "대한민국, 미국, 오스트레일리아, 인도, 일본, 캐나다에서는 Google AI 구독 없이도 사용할 수 있습니다." → **한국 제공 확인(공식)**.
- 한국어 소개 페이지: "Gemini의 태스크는 대한민국, 미국, 오스트레일리아, 인도, 일본, 캐나다의 만 18세 이상 사용자 및 일부 국가의 Pro/Ultra 사용자에게 무료로 제공됩니다."
- 영어 소개 페이지: "available free of charge for 18+ users in the United States, Canada, Australia, India, Japan, and Korea, and for Pro/Ultra users in select countries."
- 일정(schedule) 차이 (17094710): Pro/Ultra는 시간 기반·Gmail 모니터·주제 모니터 3종. 구독 없음 또는 Google AI Plus는 "up to once a day during a general time window: overnight, daytime, or evening".
- 요금(gemini.google/subscriptions, 미국 페이지): Free $0, Google AI Plus $4.99/월, Google AI Pro $19.99/월 (미국 달러, 한국 가격은 확인 못 함).

### 한국어
- 한국어 도움말·한국어 소개 페이지가 존재하고 태스크 기능을 설명한다. 그러나 **태스크 기능이 한국어 대화/지시를 얼마나 잘 처리하는지**, 공식 지원 언어 목록(13575153)은 확인하지 못함 [미확인]. (기존 06편 조사 노트에는 13575153의 요약 열람에서 Korean이 목록에 있다고 적혀 있음 — 이번에는 차단되어 재확인 못 함.)

### 사용 기기
- 웹(gemini.google.com), Gemini 모바일 앱, Mac용 Gemini 앱. 도움말에 Android/iOS/컴퓨터 버전 있음(Android 버전만 열람). Windows 데스크톱 앱은 언급 없음. "Currently, Chrome auto browse is only available on desktop."

### 시작 방법
- "On your computer, go to gemini.google.com. On a Mac, you can also open the Gemini app. Below the text box, click Task. In the text box, describe the task..." 모바일: "Above the text box, tap Task".
- "You can get help with setting up your first skills and tasks conversationally. Just enter 'set up,' 'get started,' or 'interview me' in a task."
- 작업 모드 켜기/끄기: 설정 > Task settings > "Use task mode to hand off work" (Mac 앱: Gemini > Settings > Tasks).

### 연결 앱·권한
- "Gemini can use some Connected Apps and certain Google services": 연락처, Gemini Notebook, Google Pay·Wallet, Google Photos, Google Workspace(Calendar, Docs, Drive, Gmail, Keep, Sheets, Slides, Tasks), Google Search 서비스(Search, Finance, Flights, Hotels, Maps), YouTube, 여러 서드파티 앱, 맞춤 앱.
- 소개 페이지: "These connections are turned off by default" (설정 또는 맞춤설정 페이지에서 켬), "50+ third-party apps like OpenTable and Instacart".
- 브라우저: "Gemini can connect to the local Chrome browser on your desktop or use a separate remote browser in the cloud." 로컬: "Gemini has access to all the same sites that you do, including sites you're signed into." 처음 연결 시 Chrome이 권한을 물음, 이후 "for every task that involves web browsing, Gemini will ask for confirmation first."
- Mac 앱: 연결한 폴더만 볼 수 있음. 컴퓨터 파일 작업 시 임시 백업 파일을 만들고 "deleted when you start a new query or task, or after 24 hours". "Gemini can be used to permanently delete files ... Gemini is designed to ask your permission before taking these actions."

### 확인·안전
- "Even if you update your permission preferences, very sensitive actions require your permission each time ... Sending communications, deleting your data, sharing sensitive info, making purchases, completing financial transactions, and filling out and submitting web forms. Signing in to websites using Sign in with Google or Google Password Manager."
- "Gemini pauses and asks for your permission before it shares info you may find sensitive, such as your health information, financial details, or government ID numbers."
- "Do not enter sign-in info, payment details, or info you may find sensitive directly into the task thread."
- "If a schedule runs when you are offline, you may not be able to stop Gemini from completing an unintended action."
- 프롬프트 주입 경고, 사이트·행동 제한, "Take control" 모드, 계획·진행 표시.
- "Your active supervision is the most important way to protect against risk."

### 데이터
- 원격 브라우저: 로그인 쿠키 등 브라우저 데이터가 저장되며 "automatically deletes ... after a set period of inactivity or until you manually delete it"; 설정 > Browser > Delete remote browser data. 원격 코드 실행 데이터는 Task settings에서 삭제.
- 작업 모드를 끄면 원격 브라우저·코드 실행 데이터가 삭제되고 일정은 멈춤(작업·스레드·파일은 유지).
- 연결된 앱 정보가 웹사이트와 공유될 수 있음("Gemini can share your info with websites").
- 모델 학습·활동 기록 보관 기간 문장은 이번에 열람한 태스크 페이지에는 없었음 [미확인].

### 한도
- "Gemini Apps have compute-based usage limits ... These usage limits increase with higher Google AI subscriptions."
- "You can have up to 15 tasks running at a given time ... a schedule will not run if there are already 15 tasks running."
- 만들 수 있는 파일: .pdf, .docx, .xlsx, .pptx, .csv 등 + Google 문서·프레젠테이션·스프레드시트.

## 확인하지 못한 것
- 태스크 기능 지원 언어(한국어 처리 수준), 13575153 차단.
- "Gemini Agent"/"Agent Mode"(구독 페이지에 Ultra "Agent Mode" 문구 있음)와 태스크 기능의 정확한 관계.
- 한국 원화 가격, 학습 데이터 사용 여부, 활동 기록 보관 기간(태스크 전용 문장).
- blog.google 출시 글(이번에 못 찾음).

## 2026-12-07 재확인

- **지역·요금 조건 변경**: support.google.com/gemini/answer/16596215 (영문)과 17094507?hl=ko (한국어) 모두 "Available everywhere Gemini Apps are supported, except in the European Economic Area, Nigeria, Switzerland, and the United Kingdom." 기존 "구독 없이 쓸 수 있는 6개국(호주·캐나다·인도·일본·한국·미국), 그 외 Pro/Ultra 필요" 문구 삭제됨. [공식-열람]
- gemini.google/overview/agent/ 와 gemini.google/kr/overview/productivity/ FAQ: "Tasks in Gemini are available free of charge for users that are 18 and older in 190 countries and territories, excluding the European Economic Area, Switzerland, the United Kingdom, and Nigeria." (한국어 페이지에도 이 문장이 영어로 들어 있음) [공식-열람]
- 조건(만 18세, 개인 계정, 기록 켜짐, 웹·모바일·Mac 앱), 실험적, 동시 15개, 연산량 기준 한도 동일.
- 일정(17094710): Pro/Ultra 3종 일정, Plus·무구독 하루 1회 시간대 동일. 신규 확인: 활성 일정 한도 Pro/Ultra 50개, Plus·무구독 10개 → 본문 추가.
- 원격 컴퓨터(18789153): 모바일·웹에서만 설정, 네트워크 접근은 점진 배포.
- gemini.google/subscriptions (US): Free $0 / Plus $4.99 / Pro $19.99 동일.
- 반영: 요약, "한국에서 쓸 수 있나요" Aside, 조건 표, "다른 에이전트와 차이", "Task가 안 보여요" 원인. 같은 사실을 agents/11 Gemini 행에도 반영.
- 범위 밖 보고: agents/01(건너뜀 목록)에 "구독 없이 쓸 수 있는 국가 목록에 한국" 문구 남아 있음.

## 재점검 2026-12-14
- 16596215(영문)·17094507(한국어): EEA·나이지리아·스위스·영국 제외 Gemini 앱 지원 지역, 만 18세 이상, 개인 계정, 기록 켜짐, 웹·모바일·Mac, "experimental", 동시 실행 15개 — 동일.
- 17094710: 활성 일정 Pro·Ultra 50개 / Plus·무구독 10개, 무구독·Plus는 하루 1회 일반 시간대 — 동일.
- gemini.google/overview/agent: "free of charge for users that are 18 and older in 190 countries and territories" — 동일.
- gemini.google/subscriptions: Free $0, Plus $4.99, Pro $19.99, Ultra $99.99(5x)·$199.99(20x) — 본문(Plus·Pro만 표기)과 모순 없음. Ultra 가격은 basics/22 담당.
- 변경 없음. lastVerified 2026-12-14. Mac·원격 컴퓨터 도움말(17208717, 18789153)과 한국어 소개 페이지는 이번에 다시 읽지 않음.

## 2026-12-21 점검
- 읽은 곳: support.google.com/gemini/answer/16596215, 17094710, 16275805, **19051148**(Use & manage your agent in Gemini Apps, ?p=ongoing_chat로 열림), gemini.google/overview/agent/(curl), gemini.google/kr/overview/productivity/?hl=ko(curl), gemini.google/subscriptions, **blog.google/intl/ko-kr/company-news/technology/new-gemini-agent-kr/**(2026-12-14, curl).
- 태스크: 변동 없음. 만 18세 이상, 개인 계정, 기록 켜짐, EEA·나이지리아·스위스·영국 제외 Gemini 앱 지원 지역, 모바일·Mac·웹, experimental, 동시 15개. 일정 Pro·Ultra 50 / Plus·무구독 10, 무구독·Plus 하루 1회. 요금 Free $0, Plus $4.99, Pro $19.99, Ultra $99.99·$199.99.
- **새로 반영: 새 Gemini 에이전트(2026-12-14).** 구글 한국 블로그: "새로운 제미나이 에이전트(Gemini agent)를 미국, 한국, 캐나다, 호주에서 먼저 출시", "오늘부터 순차적으로 출시되어 향후 며칠에 걸쳐 ... 안드로이드, iOS, 웹, macOS, 윈도우에서 무료로 제공되며, 내년 초에는 더 많은 국가로 확대될 예정", 왼쪽 메뉴 '에이전트' 탭, 앞으로 채팅(Chat)과 작업(Tasks) 통합. 각주: 구글 페이 미국만, 전화 걸기 미국만, 구글 메시지 연동 미국 모바일만, Gemini Live는 영국·EEA 제외. 도움말 19051148: 만 18세 이상, 개인 계정(직장·학교·관리 대상 제외), 기록·태스크 켜짐, 퍼스널 인텔리전스로 Workspace 연결 필요(안 하면 읽기 전용), "Available in the US, Australia, Canada, and South Korea", Text with Gemini·구매/결제는 미국만, 웹·Android·iOS·Mac·Windows 앱, 자동 모델 Gemini 4 Hydrogen, 태스크와 같은 한도(동시 15개), 상위 요금제는 한도와 선제 업데이트 빈도↑, "releasing this experience gradually". gemini.google/overview/agent(영문)는 이제 새 에이전트 소개 페이지("rolling out free of charge for users 18 and older with personal Google accounts in the United States, Canada, Australia, and South Korea", 업체 전화는 미국·캐나다·호주, Google Pay 결제는 미국).
- **변경:** 영문 소개 페이지에서 "190개 국가·지역 무료" 문장이 사라짐 → 같은 문장이 남아 있는 한국어 태스크 소개 페이지 기준으로 출처 표기 수정. "Gemini Agent 이름을 못 찾았다" 문장 삭제, 새 섹션 "새 Gemini 에이전트" 추가, 확인 못 한 것 목록 갱신(Windows, 블로그 글), 기준일 2026-12-21. 출처 2건 추가, 영문 소개 페이지 제목 변경. 영/한 모두. lastVerified 2026-12-21.
- 확인 못 함: 새 에이전트의 한국어 지원(블로그의 "70개 이상 언어"는 Gemini Live 설명), 한국 계정에 실제 표시되는지, 원화 가격, 17208717·18789153(Mac·원격 컴퓨터)은 이번에 다시 읽지 않음. 업체 전화 가능 국가가 블로그(미국만)와 영문 소개 페이지(미국·캐나다·호주)에서 다름 — 본문에 둘 다 적고 한국은 어느 쪽에도 없음으로 정리.
