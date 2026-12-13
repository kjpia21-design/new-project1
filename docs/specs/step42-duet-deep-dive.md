# 작업 명세 — 42단계: Claude Duet 심화 시리즈 (C35–C39)

작성: 기획 담당 · 구현: 코딩 에이전트 3명 (E1, E2, E3)

배경: C34(Claude Duet 시작하기)는 개요 글이다. 사용자 요청으로 Duet을 더 깊이 다루는 글 5편을 추가하고, C34를 시리즈의 입구로 만든다.

## 공식 근거 (이것만 쓴다)
- 도움말: https://support.claude.com/en/articles/17631495-get-started-with-claude-duet
- 도움말: https://support.claude.com/en/articles/18942477-install-and-use-claude-duet-for-mac
- 도움말: https://support.claude.com/en/articles/17666484-how-to-use-link-by-stripe-with-claude-duet
- 도움말: https://support.claude.com/en/articles/17666489-how-to-use-shop-pay-with-claude-duet
- 블로그: https://claude.com/resources/articles/claude-duet
- 블로그: https://claude.com/resources/articles/claude-duet-waitlist-lifted
- 블로그: https://claude.com/resources/articles/claude-duet-safety-privacy-and-security
- 변경 기록: https://claude.com/changelog/claude-duet-out-of-research-preview
- 제품: https://claude.com/product/claude-duet
- 한국어 소개: https://claude.com/ko/resources/articles/claude-duet (공식 한국어 용어 참고)

## 공통 규칙
- 영어(`src/content/docs/claude/…`)와 한국어(`src/content/docs/ko/claude/…`)를 같이 쓴다. 형식·컴포넌트·frontmatter는 `c34-claude-duet.mdx`를 따른다(Summary, Steps, Aside, PromptBox, Checklist).
- 사실은 위 공식 페이지로만 쓴다(WebFetch 또는 기본 옵션 curl, `-L` 허용). User-Agent 위장·우회 금지. VPN·지역 우회 안내 금지. 공식 페이지에 없는 것은 "공식 문서에 나오지 않아요/확인하지 못함"으로 적는다. 화면 메뉴 이름은 공식 문서 그대로. 날짜는 "2026-12-13 기준", `lastVerified: 2026-12-13`.
- 지역 제한이 있는 기능(결제, Mac 통화 등)은 공식 문서가 말하는 범위 그대로 쓰고, 한국 사용자에게 되는지 공식 문서가 말하지 않으면 그렇다고 분명히 쓴다.
- 사이드바 라벨: "C35." ~ "C39."(영어 "C35. …", 한국어 "C35. …"). 본문에서 다른 글을 번호로 부를 때는 그 글의 라벨 번호를 쓴다.
- 각 글 맨 끝 "다음에 읽을 글"에 C34와 시리즈의 앞뒤 글을 넣는다. 아직 없는 글로 링크해도 되지만 아래 슬러그를 정확히 쓴다.
- 한국어를 쓴 뒤 `python3 scripts/fix-korean-bold.py <ko 파일들>` 실행. PromptBox 안에 중괄호 금지. `requires`가 있으면 두 언어 동일.
- 조사 기록: `docs/research/duet-<담당 글 주제>.md`(확인한 URL, 날짜, 확인 못 한 것).
- **빌드는 하지 않는다**(동시 빌드 캐시 충돌). `npm run check:numbers`만 실행해 통과시킨다. 새 의존성 설치, git 커밋·푸시 금지. 담당 파일 외에는 수정하지 않는다.
- 사용자 계정 정보를 글에 넣지 않는다.

## 슬러그
- C35 `claude/c35-duet-approvals-safety` — 승인과 안전
- C36 `claude/c36-duet-connections` — 앱 연결과 다른 Claude 제품과의 조율
- C37 `claude/c37-duet-mac` — Duet for Mac
- C38 `claude/c38-duet-purchases` — Link by Stripe·Shop Pay 결제
- C39 `claude/c39-duet-playbook` — 실전 활용법

## E1 — C35, C36
- C35 승인과 안전: "Choose when Claude Duet asks first"(묻는 시점 설정), 승인 화면에서 확인할 것, 승인해도 못 하는 일, 내가 예약한 일과 승인의 관계, 클라우드 브라우저를 직접 조작할 때 Claude가 보는 것, 백그라운드 작업 일시 중지, 자격 증명·브라우저 격리, 안전 테스트, 데이터 삭제(개인·조직). 실습: 안전한 승인 규칙 세트 만들기, "이상한 행동" 대응 체크리스트.
- C36 연결과 조율: Connect your apps, Partner integrations, 과거 대화 검색, 프로젝트·Claude Code·Cowork와 함께 쓰기, 할 일 추적(Keep track of tasks), Limitations. 실습: 처음 연결할 앱을 최소로 고르는 법, 연결별 점검표.

## E2 — C37, C38
- C37 Mac: 필요 조건, 설치·로그인·업데이트, 권한 선택(Choose what the app can use), 통화·캘린더·미리 알림·앱과 폴더, Mac에 아직 없는 것, 제거, 조직 배포. 실습: 권한을 최소로 시작하기.
- C38 결제: Purchases with Link and Shop Pay(시작하기 도움말 해당 절), Link by Stripe·Shop Pay 도움말 전부. 누가 쓸 수 있는지(지역·플랜), 설정, 결제 승인 흐름, 한도·취소·환불 관련 공식 설명, 결제 안전 수칙. 한국 사용 가능 여부는 공식 문서가 말하는 대로만.

## E3 — C39 + 시리즈 연결
- C39 실전 활용법: Example requests, "Start each day a step ahead"(아침 요약), "Stay on top of what needs you", "Talk through goals big and small", Pricing and usage limits(주간 한도 아끼는 법), 피드백 보내기. 상황별 PromptBox 레시피(직장인 아침 정리, 프리랜서 일정·청구, 가족 일정, 학습 목표 등 — 단 공식 문서가 말하는 기능 범위 안에서), 첫 2주 도입 계획.
- C34(두 언어): "Duet 심화 시리즈" 짧은 절(C35–C39 링크) 추가, "다음에 읽을 글"에 C35 추가. 다른 내용은 고치지 않는다(`lastVerified`만 2026-12-13).
- `src/data/topic-groups.mjs`: 에이전트·자동화 그룹 `c34-claude-duet` 뒤에 c35~c39 슬러그 추가.

## 보고
- 바꾼 파일, 한 줄 요약, 확인한 URL, 확인하지 못한 것, check:numbers 결과
