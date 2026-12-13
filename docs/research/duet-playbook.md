# 조사 기록 — C39 Claude Duet 실전 활용법 + C34 시리즈 연결 (42단계, E3)

확인 날짜: 2026-12-13. 방법: 기본 옵션 `curl -sL`(User-Agent 변경 없음)로 받아 텍스트만 추출해 읽음. Claude Duet을 직접 설치·사용하지 않음.

## 확인한 URL (모두 HTTP 200)

| URL | C39에서 쓴 내용 |
| --- | --- |
| https://support.claude.com/en/articles/17631495-get-started-with-claude-duet | Example requests 3개, How Claude Duet works(아침 요약, 몇 시간마다 확인, Make 탭, 알림·루틴 예시 "Every Friday at 3 pm…", 음성 메시지, 채널), Keep track of tasks(Tasks 탭), Partner integrations(Stripe 커넥터는 Link와 별개), Limitations(정해진 간격 확인, 전화·문자 안 함, Slack 기능 제한, Personal Finance 없음, 로컬 파일, 모델 선택), 실수 가능성, Pricing and usage limits 전부(주간 한도, 5시간 한도 제외, 큰 작업, 한도 도달 시 동작, usage credits, 덜 쓰는 법, 한도 리셋 2026-12-15 만료), 출처 표시, 참석자 없는 일정은 묻지 않고 추가 가능, Pause all scheduled tasks, Purchases with Link and Shop Pay(문의처), Send feedback |
| https://claude.com/resources/articles/claude-duet-waitlist-lifted | "Start each day a step ahead", "Stay on top of what needs you", "Talk through goals big and small" 절 원문, 글쓰기 스타일을 배우기 전에 묻는다는 점 |
| https://claude.com/product/claude-duet | "Start each day a step ahead"(빠른 결정, 회의별 준비, Slack 최신 내용), "Keep work moving while you're away", "Know what needs you, and when", "Turn ideas into a first draft"(목표를 할 일로 나눔), "Teach it how you work"(피드백·지속 메모리) |
| https://claude.com/resources/articles/claude-duet | 무엇을 얼마나 자주 듣고 싶은지 정할 수 있음, 몇 시간마다 확인하는 이유(한도), 커넥터 예시(Gmail·Slack, QuickBooks·Stripe, HubSpot), 개인 용무(티켓 예매)는 덜 강함, 산책하며 음성으로 할 일 정리하는 테스터 사례 |
| https://claude.com/resources/articles/claude-duet-safety-privacy-and-security | 피드백을 쉬운 말로 말하면 보고서를 올림 |
| https://claude.com/changelog/claude-duet-out-of-research-preview | 2026-12-10 리서치 프리뷰 종료, 예약 작업은 항상 먼저 묻지 않음 |
| https://support.claude.com/en/articles/18942477-install-and-use-claude-duet-for-mac | Mac 폴더 허용(C39 "기대하면 안 되는 것"에 한 줄), 세부는 C37 담당 |
| https://claude.com/ko/resources/articles/claude-duet | 한국어 용어 참고. 이 페이지는 아직 리서치 프리뷰 시절 내용(미국 Pro·Max·Ultra, 대기자 명단)이라 사실 근거로는 쓰지 않음 |

Link by Stripe·Shop Pay 도움말은 C38(E2) 담당이라 따로 열지 않음. C39는 C38로 링크만 함.

## 레시피 범위 점검

- 모든 PromptBox는 공식 페이지에 나온 기능만 씀: 연결한 앱 읽기·검색·초안, 알림·루틴, Tasks/Make 탭, 참석자 없는 캘린더 일정 추가, 승인 전 묻기, 채팅으로 피드백.
- 결제·송금·증권 거래·전화·문자를 맡기는 레시피 없음. 가족 일정 레시피는 블로그의 "개인 용무는 덜 강함"을 함께 적음.
- 레시피 문구와 "첫 2주 계획"은 이 글이 만든 제안이며 공식 템플릿이 아님을 본문에 밝힘.

## 확인하지 못한 것

- 아침 요약·확인·루틴 1회당 사용량
- 루틴·채널 개수 제한
- 아침 요약 내용을 정하는 별도 설정 화면 유무(블로그는 Duet에게 말하면 된다고만 함)
- 한국어 요청 처리 품질, 한국어 화면 지원
- "몇 시간마다"의 정확한 간격

## C34·topic-groups 변경

- C34(영·한): "Duet deep-dive series / Duet 심화 시리즈" 절 추가(C35–C39 링크), "다음에 읽을 글" 맨 앞에 C35 추가, `lastVerified: 2026-12-13`. 다른 내용은 그대로.
- `src/data/topic-groups.mjs`: agents 그룹 `c34-claude-duet` 뒤에 c35~c39 슬러그 추가.
- 영어 링크 글자는 다른 담당자가 만든 사이드바 라벨에 맞춤(C37 "Claude Duet for Mac", C38 "Claude Duet purchases"). 한국어 C35–C38 라벨은 작업 시점에 아직 없어서 명세의 주제 이름으로 씀.
