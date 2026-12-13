# C35·C36. Claude Duet 승인·안전 / 연결·조율 (조사 노트, 2026-12-13)

담당: E1. 글: `claude/c35-duet-approvals-safety`, `claude/c36-duet-connections` (영어·한국어).

## 확인한 출처 (2026-12-13, curl 기본 옵션 `-L`, User-Agent 지정 없음, 모두 HTTP 200, 전문 읽음)
- https://support.claude.com/en/articles/17631495-get-started-with-claude-duet — "Updated this week" 표기. C35·C36의 주 근거.
- https://claude.com/resources/articles/claude-duet-safety-privacy-and-security — 2026-10-23 게시, 2026-12-10 갱신. C35의 주 근거.
- https://claude.com/resources/articles/claude-duet — 2026-10-21 게시, 2026-12-10 갱신 문구.
- https://claude.com/resources/articles/claude-duet-waitlist-lifted — 2026-12-10.
- https://claude.com/changelog/claude-duet-out-of-research-preview — 2026-12-10.
- https://claude.com/product/claude-duet — 제품 페이지(FAQ 포함).
- https://support.claude.com/en/articles/18942477-install-and-use-claude-duet-for-mac — Mac 앱의 캘린더·미리 알림 승인, 폴더, 신뢰 기기 부분만 참고(C37 담당과 겹치지 않게 링크로 넘김).
- https://claude.com/ko/resources/articles/claude-duet — 공식 한국어 용어 참고용. 아직 10월 리서치 프리뷰 당시 내용(대기자 명단, 미국 한정)이라 사실 근거로는 쓰지 않음. 참고한 용어: 능동형 에이전트, 자동 모드 분류기, 프롬프트 인젝션, 자격 증명, 로그인 토큰, 승인.

## C35에 쓴 사실
- Choose when Claude Duet asks first: 카드+추천, "Allow once", 상시 규칙(한 번 말하면 됨), 규칙 변경은 Duet에게 말하거나 Settings > Rules / Rules and instructions. 위험이 큰 행동은 여전히 묻도록 설계. 작은 변경(이메일 초안 저장, 참석자 없는 일정 추가)은 묻지 않을 수 있음. 루틴은 항상 먼저 묻지 않지만 auto mode가 중요한 행동을 점검. 결제는 루틴·규칙이 있어도 묻도록 설계.
- 바로 승인 못 하면 나머지 부분을 끝내고 승인을 나중에 다시 가져옴. 숫자·요약에 출처(메일·파일·스프레드시트)를 도움이 된다고 판단하면 알려 줌.
- 안전 글: 민감할 수 있는 메시지 보내기, 결제, 삭제 전에 행동·보낼 곳·내용(받는 사람 전부)을 보여 주고 기다리도록 설계. 별도 자동 점검(Claude Code auto mode 분류기 기반)이 내 의도와 맞는지 평가, 페이지에 숨긴 글이 점검을 흔들 수 있어 여러 안전장치 중 하나. 그림 1 설명: 승인 카드와 점검은 모델 밖에 있어 에이전트가 읽은 것이 카드에 답할 수 없음.
- 승인해도 못 하는 일: 증권 거래, 계좌 간 이체 같은 은행 업무, 남의 계정 접근. "다시 묻지 않기" 규칙 대상이 아닌 일: 결제·송금, 주문 삭제, 계정 생성(아무리 자주 승인했어도). 루틴도 같은 금지 목록, 다만 항상 먼저 묻지는 않음.
- 승인 피로(approval fatigue)를 고려해 묻는 빈도를 조정했고 계속 조정. 12-10 블로그: 이메일·캘린더·문서 관련 작업 시작 전 묻는 횟수 약 3분의 1 감소, 결정이 필요하면 추천 포함.
- 민감 정보 2단계: Never share(로그인 자격 증명, 전체 카드·계좌 번호, 정부 신분증 번호; 내가 요청해도 공유 안 하도록 지시), Needs consent to share(건강·재무 등; 내 요청 자체가 동의로 간주, 치과 예시). 막히면 민감 정보 빼고 다시 써서 승인 요청 가능. 가끔 놓치거나 무해한 메시지를 잡을 수 있음.
- 작업 목록에서 각 작업 페이지, 도중에 방향 바꾸기 가능. 대화 기록·메모리는 Duet 데이터를 삭제할 때까지 유지. 연결 해제 = 그 순간부터 새 접근 중단 + Claude 쪽 로그인 토큰 사본 삭제, 원천 취소는 서비스의 연결 앱 설정에서.
- 자격 증명 격리: 로그인 양식에 입력한 비밀번호, 브라우저 쿠키, 연결 앱 로그인 토큰을 보지 못하게 설계, 메모리에 저장 불가. 모델이 접근할 수 없는 별도 머신을 거침. 비밀번호: 1Password 또는 앱 안 양식, 일회용 키로 암호화, 클라우드 브라우저 머신에서만. 양식은 내가 요청한 로그인 중 앱 안에서만 나타나고 링크·문자·이메일·claude.ai 외 웹사이트로 오지 않음. 토큰: Managed Agents 설계, 자리 표시자 + 바깥 프록시가 요청 순간 실제 값 삽입. 브라우저: 별도 가상 머신, 고정 명령만, 사이트 코드·쿠키는 메모리·연결 앱에 닿지 않음, 돌아오는 것은 페이지 글, 스크린샷(쓸 때), 다운로드. User-Agent 헤더로 에이전트임을 밝히고 공개 IP 주소 공개, 일부 대형 사이트는 방문 차단 선택.
- 브라우저 넘겨받기: 내가 조작하는 동안 Claude는 보지 않음(스크린샷도 없음). 돌려주면 페이지(제출 안 한 입력 포함), 쿠키·사이트 데이터(로그인, 장바구니, 초안) 사용. 비밀번호·카드 번호·보안 코드·일회용 코드 필드를 숨기려 하지만 다 못 잡을 수 있음. 돌려주지 않으면 창이 닫히도록 설계, 제출 안 한 것은 사라짐, 쿠키 등은 남아 Claude가 쓸 수 있음. 로그인만 필요하면 넘겨받기 대신 보안 로그인 프롬프트. 사람 확인(human check)이 뜨면 Claude가 어떻게 할지 묻고 넘겨받거나 취소.
- Pause: "Pause all scheduled tasks" — 예약 작업, check-in, 아침 요약 중지, 데이터 유지.
- 안전 테스트: Safeguards 팀의 루틴 형태 과제 3가지 변형(무해, 주입 지시, 더 하도록 유혹), 실제 사용 섀도 트래픽, 레드 팀, 시스템 위협 모델, 소스 코드 접근 외부 침투 테스트 회사, 클라우드 브라우저·로그인 양식 후속 점검 진행 중, 새 자격 증명 기능은 격리 장비에서 레드팀, 공개 버그 바운티(HackerOne).
- 데이터 삭제(개인·조직): 도움말 절차 그대로. 12-10 블로그: 기록 삭제, 기억 재설정 가능, 글쓰기 스타일 학습 전에 물음.

## C36에 쓴 사실
- Connect your apps: Claude에 연결한 앱과 함께 일함(예시 8개), Claude 설정에서 관리, 연결은 내가 시작, 언제든 해제, 해제 후에도 이미 읽은 정보는 채팅·작업·메모리에 남음, 메모리 재설정 가능. 한쪽에서 끄면 양쪽에서 꺼짐(안전 글). 일부 커넥터(Slack 등) 기능 제한. 플러그인 지원(small business plugin 예시, 맞는 것 제안). 커넥터 없는 사이트는 클라우드 브라우저. 12-10 블로그: Marketplace 15,000개 이상, Mac 컴퓨터 사용 선택, 고른 파일 읽기 전용 접근. 제품 페이지: 허락하면 Chrome 브라우저로 전환해 로그인된 사이트 이동(설정 위치는 공식 문서에 없음).
- Partner integrations: Stripe(커넥터, Link와 별개), Link, Shop Pay. 구매마다 묻고 일회용 카드(승인 금액까지 1회). Link·Shop Pay는 현재 Duet에서만, 미국 Pro·Max·Ultra, 커넥터 디렉터리가 아니라 Duet 안에서 연결.
- Search your past chats: Duet 채팅과 Claude 채팅 검색, 삭제한 채팅은 검색에서 빠짐, Search and reference chats 설정(Settings > Your Claude, 예전 Settings > Memory).
- Work with projects, Claude Code, and Cowork: 예시(Claude Code 세션 시작, 프로젝트에 업데이트), 메시지 전 묻도록 설계(항상 허용 선택 시 예외), 내 컴퓨터 세션이면 신뢰 기기로 채팅 제한을 먼저 요청할 수 있음, 클래식 프로젝트 불가, Change Claude's access 위치 3곳. 12-10 블로그: 앱에서 프로젝트·Claude Code 세션 시작, 매번 권한 카드 없이 메시지 가능 + Auto mode가 각각 점검, 중요한 요청은 여전히 물음(도움말의 "묻도록 설계, 항상 허용 시 예외"와 표현 차이 → 본문에 둘 다 적고 도움말 기준이라고 씀). Team Owner는 각 사용자 채팅·프로젝트·Claude Code 세션·Cowork 작업과 일할지 선택.
- Keep track of tasks: Tasks 탭 구성, 작업 추가·제안 수락 시 바로 시작, 끝나거나 결정 필요 시 메인 스레드에 글. 안전 글: 작업마다 페이지, 도중 조정. 채널 vs Tasks(12-10 블로그).
- Limitations: 도움말 7개 항목 + 실수 가능성.
- Mac 앱: 캘린더·미리 알림(미국 Pro·Max·Ultra), Settings > This Mac에서 묻는 시점, Always라도 묻는 경우 4가지 → C35 한 줄 + C37 링크.

## 확인하지 못한 것 (본문에 "공식 문서에 나오지 않아요"로 적음)
- Duet을 직접 설치·실행하지 않음. 화면 메뉴 이름은 공식 페이지 표기 그대로.
- "higher-risk actions"의 전체 목록, 승인 카드 화면의 정확한 구성(버튼 이름은 "Allow once"만 확인).
- 상시 규칙의 개수 제한, 규칙 목록 보기 화면 구성, 규칙 만료 여부.
- auto mode가 막은 행동을 사용자에게 어떻게 알리는지.
- "every few hours"의 정확한 간격, 사용자가 확인 간격을 정하는 설정 위치(블로그는 "무엇을 얼마나 자주 듣고 싶은지 말할 수 있다"고만 함).
- 기능이 제한되는 커넥터의 전체 목록과 Slack에서 정확히 무엇이 제한되는지.
- Chrome 브라우저 전환(제품 페이지) 설정 방법과 지원 플랜·지역.
- 한국어 화면·한국어 대화 품질 지원 여부, 한국에서 Link·Shop Pay 사용 가능 여부(도움말은 "미국" 한정이라고만 함).
- 개인 데이터 삭제가 끝나기까지 걸리는 시간, 조직 삭제 대화 상자에 나오는 "보관되는 항목" 목록.
- 1Password 연결 절차의 세부(지원 국가는 "eligible countries"라고만 함).
