# 작업 명세 — 40단계: 12월 새 튜토리얼 2편

작성: 기획 담당 · 구현: 코딩 에이전트 2명 (N1, N2)

배경: 12-07 루틴이 기존 글 대부분을 재확인했다(PR #70). 기존 글은 건드리지 않고, 지금 필요한 새 글 2편을 쓴다.

## 공통 규칙
- 새 파일만 만든다: 영어 `src/content/docs/<section>/<file>.mdx`, 한국어 `src/content/docs/ko/<section>/<file>.mdx`, 조사 기록 `docs/research/<section>/<file>.md`. 기존 파일은 고치지 않는다(링크 검사 실패를 고치는 경우만 예외로 보고).
- 형식은 같은 섹션의 최근 글 2~3편을 읽고 그대로 따른다: frontmatter(title, description, sidebar.label 번호, level, category, tools, duration, prerequisites, lastVerified, sources, status: published, seoTitle·seoDescription이 있으면 같은 규칙), 쓰는 컴포넌트(Summary, Steps, Aside, PromptBox, Checklist 등), 한국어 존댓말 해요체.
- `requires`를 쓰면 두 언어가 같아야 한다. PromptBox 안에는 중괄호를 쓰지 않는다.
- 사실은 공식 페이지로만 쓴다. WebFetch 또는 기본 옵션 curl(`-L` 허용). User-Agent 위장·우회 금지, VPN·지역 우회 안내 금지. 확인 못 한 것은 "확인하지 못함"으로 적는다. 날짜는 "2026-12-07 기준".
- 화면 메뉴 이름은 공식 문서에 나온 그대로 쓴다. 공식 문서에 없는 클릭 경로를 지어내지 않는다.
- 빌드: `npx astro build --outDir /tmp/build-<담당>` 통과, 링크 검사 통과. `npm run check:numbers` 통과.
- git 커밋·푸시 금지.

## N1 — chat/53: Gemini Gem을 스킬로 옮기기 (12월 17일 삭제 전)
- 대상: 개인 Google 계정으로 Gem을 만들어 쓴 사람. 11-17부터 읽기 전용, 12-17 삭제. 직장 계정 2027년 3월, 교육 계정 2027년 6월.
- 다룰 것: 내 Gem 목록 확인, 지시문·파일 백업, 스킬로 옮기는 공식 방법(자동 전환·수동 생성 중 공식 문서에 있는 것), 옮긴 뒤 테스트 프롬프트, 공유받은 Gem은 어떻게 되는지, 놓쳤을 때.
- 근거: https://support.google.com/gemini/answer/18560919 와 거기서 연결된 공식 도움말.
- 파일명 예: `53-gems-to-skills.mdx`, sidebar label "53. ..." (chat 섹션 마지막 번호를 확인해서 다음 번호).

## N2 — basics/24: AI 대화 기록 내보내기와 정리 (ChatGPT·Claude·Gemini)
- 대상: 연말에 쓰던 AI 서비스를 정리하거나 옮기려는 사람.
- 다룰 것: 세 서비스의 데이터 내보내기 공식 방법(설정 경로, 받는 형식, 걸리는 시간), 대화 삭제·보관 기간·학습 사용 설정 확인, 내보낸 파일을 안전하게 보관하는 법, 서비스를 옮길 때 basics/21과의 관계(링크).
- 근거: 각 서비스 공식 도움말(ChatGPT: help.openai.com 데이터 내보내기, Claude: support.claude.com export, Gemini: Google Takeout·Gemini 앱 활동).
- 파일명 예: `24-export-ai-history.mdx`, sidebar label "24. ...".

## 보고
- 만든 파일, 확인한 URL, 확인하지 못한 것, 빌드·check:numbers 결과

## 추가 (같은 날) — N4, N5
같은 공통 규칙을 따른다. 사이드바 번호는 각 섹션 마지막 글의 **사이드바 label 번호** 다음 번호를 쓴다(파일 번호와 다를 수 있다).

### N4 — chat/54: AI로 한 해 돌아보기와 새해 계획 세우기
- 대상: 연말에 한 해를 정리하고 새해 목표를 세우려는 일반 사용자.
- 다룰 것: 돌아보기 질문 프롬프트, 목표를 작게 나누기, 월별·주별 계획표 만들기, 캘린더·할 일 앱으로 옮기기(공식 기능만), 개인 정보(건강·재정) 입력 주의, 3개 서비스(Claude·ChatGPT·Gemini) 중 아무거나로 따라 할 수 있게.
- 서비스별 기능(메모리, 프로젝트 등)을 언급하면 공식 도움말로 확인한다.

### N5 — media/43: AI로 연하장·새해 카드 만들기
- 대상: 가족·지인·거래처에 보낼 새해 카드를 직접 만들고 싶은 사람.
- 다룰 것: 문구 쓰기(받는 사람별 톤), 이미지 만들기(ChatGPT·Gemini 이미지 생성, 무료 한도는 basics/22 링크), 글자가 들어간 이미지의 오탈자 확인, 인쇄·메신저 크기, 실존 인물·캐릭터·로고 저작권 주의, AI 생성 표시.
- 이미지 생성 한도·기능은 공식 페이지로 확인한다. 기존 media 글(이미지 생성 관련)과 겹치는 설명은 링크로 대신한다.

## 추가 2 — N6, N7
같은 공통 규칙. 사이드바 번호는 섹션 마지막 label 번호 다음.

### N6 — dev/24: Terraform으로 Claude Platform 관리하기 (베타)
- 2026-12-03 베타로 나온 공식 Terraform provider. 대상: 조직의 워크스페이스·API 키·서비스 계정을 코드로 관리하려는 개발자·관리자.
- 다룰 것: 무엇을 관리할 수 있는지(공식 문서에 있는 리소스만), provider 설정과 인증, 워크스페이스 하나 만드는 최소 예제, plan/apply, 상태 파일과 비밀 값 주의, dev/22 Admin API와의 관계.
- 근거: https://platform.claude.com/docs/en/release-notes/overview 와 거기서 연결된 공식 문서·Terraform Registry 페이지. 예제 코드는 공식 문서의 리소스·속성 이름 그대로 쓰고, 실행해 보지 않았다면 그렇다고 적는다. 공식 문서를 열 수 없으면 글을 쓰지 말고 보고한다.

### N7 — chat/55: AI로 연말정산 서류 정리하기
- 대상: 2027년 1월 연말정산(2026년 귀속)을 준비하는 직장인.
- AI는 **서류 정리·체크리스트·용어 설명**에만 쓴다. 세액 계산이나 공제 판단을 AI에 맡기지 않게 하고, 최종 확인은 국세청 홈택스·회사 담당자에게 하도록 한다.
- 일정·제도(간소화 서비스 개통일 등)는 국세청(nts.go.kr)·홈택스 공식 안내로만 쓴다. 2026년 귀속 공식 안내를 찾지 못하면 날짜를 쓰지 말고 "국세청 공지를 확인하세요"로 둔다.
- 주민등록번호·소득 금액·의료 정보 같은 민감 정보를 AI에 넣지 않는 방법(가리기, 항목 이름만 쓰기)을 강조한다. basics/12·13 링크.

## 추가 3 — N8
### N8 — coding/48: Claude Code 플러그인 찾기·설치·관리
- 사이드바 "21." (coding 마지막 label이 20).
- 대상: Claude Code를 쓰기 시작한 사람. 플러그인과 마켓플레이스가 무엇인지, `/plugin`으로 찾기·설치·끄기·지우기, git 주소로 바로 설치(2.1.337), 팀에서 마켓플레이스 공유, 플러그인이 넣는 것(명령·에이전트·훅·MCP·스킬)과 보안 주의(믿을 수 있는 출처만, 훅·MCP가 실행하는 것 확인).
- 근거: https://code.claude.com/docs/en/ 의 plugins·plugin marketplaces 문서와 changelog. 명령·옵션 이름은 문서 그대로. c14·coding/37(훅)·coding/41(MCP)·coding/39(서브에이전트)와 겹치는 설명은 링크로.
- 새 파일만 만든다(c14는 고치지 않는다).

## 추가 4 — N9
### N9 — chat/56: 음성으로 AI와 대화하기 (ChatGPT·Gemini Live·Claude)
- 사이드바 "27." (chat 마지막 label이 26).
- 대상: 타자보다 말이 편한 사람, 운전·요리 중 손이 바쁜 사람, 어르신(basics/20 링크).
- 다룰 것: 세 서비스의 음성 대화 켜는 법(앱·웹), 무료에서 되는지와 한도(basics/22 링크), 한국어 지원, 대화 중 끊기·자막·기록 남는지, 카메라·화면 공유가 있으면 공식 문서 범위에서만, 주변 사람 목소리·민감 정보 주의, 운전 중 사용은 법규를 따르라는 안내.
- 근거: help.openai.com·learn.chatgpt.com 음성 문서, support.google.com/gemini Gemini Live 문서, support.claude.com voice mode 문서. 메뉴 이름은 문서 그대로.

## 추가 5 — N10, N11
### N10 — dev/25: 모델 퇴역에 대비하고 새 모델로 옮기기
- 사이드바 "25." (dev 마지막 label이 24).
- 배경: 2026-11-30 Sonnet 4.5 API 퇴역. 대상: API로 Claude를 쓰는 개발자.
- 다룰 것: 퇴역(deprecation)·종료(retirement) 일정 확인하는 곳, 코드에서 모델 ID 찾기, 별칭과 고정 ID 차이, 새 모델로 바꿀 때 달라질 수 있는 것(공식 마이그레이션 문서에 있는 것만), 평가(dev/08)로 결과 비교, 비용 확인(dev/14·C2), 종료된 모델을 부르면 나는 오류(dev/20 링크).
- 근거: platform.claude.com의 model deprecations, models overview, 마이그레이션 문서. 모델 ID·날짜는 문서 그대로. C1·C16과 값이 맞는지 확인(claude/ 파일은 읽기만).

### N11 — automation/54: AI로 업무 인수인계 문서 만들기
- 사이드바 "24." (automation 마지막 label이 23).
- 대상: 연말 인사이동·퇴사·휴가 전에 업무를 넘기는 직장인.
- 다룰 것: 넘길 자료 모으기, 회사 정보·고객 정보 가리기와 회사 AI 정책 확인(basics/18 링크), 인수인계서 틀(업무 목록, 정기 일정, 연락처는 역할로, 진행 중 이슈, 계정·권한은 적지 않기), 프롬프트로 초안 만들기, 받는 사람 질문 목록 만들기, 검토 단계. 서비스 기능을 언급하면 공식 문서로 확인. automation/20(반복 문서 템플릿)과 겹치면 링크.
