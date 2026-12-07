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
