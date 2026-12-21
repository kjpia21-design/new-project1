# Gmail·캘린더 아침 브리핑 (Claude 커넥터 + 루틴)

Anthropic 쪽 사실은 기존 조사 노트를 재사용한다(spec 규정).

## 핵심 사실
- Gmail 커넥터: 검색·읽기, 초안 작성, 전송·답장·전달, 라벨 관리. 첨부 파일 내용은 볼 수 없다. Calendar 커넥터: 일정 조회·생성·수정·삭제, 공통 가능 시간 찾기. (출처: https://support.claude.com/en/articles/10166901-use-google-workspace-connectors , docs/research/claude/C07-connectors.md)
- 전송·답장·전달·공유·이동·삭제 전에는 기본적으로 사용자 승인을 묻는다. (출처: 동일)
- Claude는 각 서비스에서 내 권한을 상속한다. 연결: 입력창 + > Connectors. 대화마다 켜고 끈다. (출처: https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities)
- 루틴(Routines, 리서치 프리뷰): 프롬프트+저장소+커넥터를 저장해 클라우드에서 자동 실행. 스케줄(매시간/매일/평일/주간/1회) 가능. 스케줄 최소 간격 1시간. 정각 실행은 몇 분 늦을 수 있어 분을 어긋나게 권고. 전체 커넥터가 기본 포함되므로 불필요한 것은 제거. 실행은 승인 없이 자율 동작. Pro/Max/Team/Enterprise. claude.ai/code/routines, 데스크톱 앱, CLI `/schedule`. (출처: https://code.claude.com/docs/en/routines , docs/research/claude/C13-claude-code-cloud.md)
- 루틴 사용량은 구독 사용량을 소모한다. (출처: 동일)
- 루틴은 개인 계정 소유, 로컬 `claude mcp add` 서버는 루틴에서 못 쓰고 claude.ai에 커넥터로 추가해야 한다. (출처: https://code.claude.com/docs/en/mcp , routines)
- 프롬프트 인젝션: 메일 본문에 숨은 지시 주의. 필요 없는 도구는 끈다. (출처: https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp)

## 따라하기 절차
1. Gmail·Calendar 커넥터 연결. 2. 읽기 전용 브리핑 프롬프트로 수동 실행. 3. 프롬프트 다듬기(기준·형식). 4. 루틴으로 저장해 평일 아침 예약(루틴 프롬프트는 "읽기만, 보내기 금지" 명시). 5. 결과 확인.

## 확인 못 함
- 루틴 화면의 "커넥터 선택" UI 정확한 문구, 루틴 결과가 어디(메일/알림)로 전달되는지의 세부. 루틴이 실행 후 결과를 보는 위치는 "세션 기록"으로 안내하되 정확 문구는 도움말 확인.
- Gmail/Calendar 커넥터가 루틴에서 쓰이는지 개별 확인은 routines 문서의 "커넥터 포함" 설명에 의존.

## 출처 목록
- https://support.claude.com/en/articles/10166901-use-google-workspace-connectors
- https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities
- https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp
- https://code.claude.com/docs/en/routines
- https://code.claude.com/docs/en/mcp

## 2026-10-12 재확인
- routines, Google Workspace connectors, connectors 일반, custom connectors, code MCP 페이지 재확인.
- 변경: (1) 스케줄에 1회 실행(one-off) 옵션 추가됨 → 반영. (2) 승인 프롬프트는 공식 문서상 전송·답장·전달에 명시(삭제는 명시 없음) → 본문 수정, Owner가 설정 변경 가능. (3) 결과 위치: 실행마다 새 세션 생성, 상세 페이지 지난 실행 목록, 초록 상태는 인프라 오류 없음만 의미 → 해소(기존 "확인 못 함").
- 변동 없음: 리서치 프리뷰, Pro/Max/Team/Enterprise, 최소 간격 1시간, 정각 지연·분 어긋나게, 기본 커넥터 전체 포함, 승인 없이 자율 실행, 로컬 claude mcp add 서버는 루틴에서 불가(claude.ai/customize/connectors에서 추가).

## 2026-10-19 재확인
- routines(리서치 프리뷰, Pro/Max/Team/Enterprise, 스케줄 최소 1시간, 정각 지연, 커넥터 기본 포함, 사용량 크레딧), Google Workspace 커넥터, 커넥터 개요, MCP, 커스텀 커넥터 페이지 재확인. 본문과 모순 없음, 변경 없음.

## 2026-10-26 재확인
- routines 페이지, Google Workspace 커넥터, 커넥터 개요, 커스텀 커넥터 페이지 재확인.
- 변경: (1) routines 문서 제목이 "Automate work with scheduled tasks"로 바뀜. 기능 이름이 Scheduled tasks(구 routines)이며 리서치 프리뷰, Pro/Max/Team/Enterprise 그대로. 웹 버튼은 "New task"(계정에 따라 "New routine"). → 본문 용어 병기. (2) 프리셋에 없는 주기는 편집 화면 Custom의 cron 식(UTC 기준), 1시간보다 잦은 식은 거부 → 최소 간격 문구 수정. (3) 클라우드 새 세션은 자동 모드(auto mode)로 시작하며 분류 모델이 판단, 일부 경우 실행이 멈춰 답을 기다림 → "승인 없이 자율" 문구 완화. (4) 시간당 한도(스케줄 실행 100/시간 등)는 본문에 쓰지 않아 미반영.
- 변동 없음: 커넥터 기본 전체 포함, claude mcp add 서버 불가(claude.ai/customize/connectors), 정각 지연(9:07 예), 사용량 크레딧 안내, 실행 기록 Succeeded/Failed/Cancelled.
- Google 커넥터: Gmail/Calendar/Drive 기능 변동 없음(전송·공유·삭제는 기본 승인 필요). 재연결은 Customize > Connectors. 커스텀 커넥터: Free 1개 제한, Customize > Connectors > + Add. code.claude.com/docs/en/mcp는 이번에 다시 읽지 않음.

## 2026-12-07 재확인
- 다시 읽음: code.claude.com/docs/en/routines(Scheduled tasks), support 10166901(Google Workspace 커넥터), 11176164(커넥터), 11175166(사용자 지정 커넥터), claude.com/pricing.
- 그대로: 리서치 프리뷰, Pro/Max/Ultra/Team/Enterprise, claude.ai/code/routines·데스크톱·/schedule, 프리셋(매시간·매일·주간·1회), 정각 지연·분 어긋나게, 1시간보다 잦은 cron 거부, 5필드 cron은 UTC, 커넥터 기본 포함, claude mcp add 서버 사용 불가, 클라우드 새 세션은 auto mode.
- 변경(en/ko): (1) cron 칸이 `CRON_TZ=` 접두어로 시작하면 그 시간대로 쓰거나 지우고 UTC로 쓰라는 안내 추가. (2) Repository 줄이 "Picking a repository makes this a Claude Code task"일 때 저장소 없이 스케줄만 추가하면 claude.ai 채팅용 예약 작업이 된다는 안내 추가. (3) Google Workspace 커넥터 도움말이 "기본 승인은 Auto mode 밖에서만, Auto mode에서는 자동 검사가 막지 않으면 묻지 않고 실행될 수 있음, 검사가 놓칠 수 있음, Manual 또는 Always ask 권장"으로 바뀜 → 승인 Aside에 반영.


## 재점검 2026-12-14
- 다시 읽음: claude.com/pricing, support.claude.com 10166901(Google Workspace 커넥터), code.claude.com/docs/en/routines(예약 작업).
- 그대로: 예약 작업(구 routines) 리서치 프리뷰, Pro·Max·Ultra·Team·Enterprise, claude.ai/code/routines·데스크톱·/schedule, New task, 매시 정각 지연·1시간보다 잦은 cron 거부·UTC/CRON_TZ, 커넥터 기본 포함, claude mcp add 서버 사용 불가, auto mode, 저장소 미선택 시 claude.ai 채팅용 예약 작업. Gmail 보내기 전 승인(Auto mode 제외). 본문 수정 없음.
- 참고: 예약 작업 문서에 시간당 한도(계정당 예약 실행 100회/시간 등) 표가 있음. 본문에 수치 미기재라 그대로 둠. claude.com/pricing의 "Hand off and schedule tasks"는 여전히 Pro·Max·Ultra 열에만 보임.
- 미확인: code.claude.com/docs/en/mcp는 이번에 다시 읽지 않음.

## 2026-12-21 점검
- 다시 읽음: support.claude.com 10166901(Google Workspace 커넥터), code.claude.com/docs/en/routines(예약 작업), code.claude.com/docs/en/mcp(앞부분), claude.com/pricing.
- 변경(en/ko): Google Workspace 커넥터 도움말이 "Gmail 첨부 파일을 하나당 약 12MB까지 열어 읽을 수 있음(채팅에서는 코드 실행·파일 생성 필요, 조직에 따라 불가)"로 안내 → 개념 표의 "첨부 내용은 볼 수 없음"과 2단계 '기억할 점'을 수정(https://support.claude.com/en/articles/10166901-use-google-workspace-connectors). C23 참조 페이지(2026-12-14 반영)와 일치시킴.
- 그대로: 예약 작업(구 routines) 리서치 프리뷰, Pro·Max·Ultra·Team·Enterprise, claude.ai/code/routines·데스크톱·/schedule, New task, 정시 실행 지연·1시간보다 잦은 cron 거부·UTC/CRON_TZ, claude mcp add 서버는 커넥터 목록에 안 나옴, auto mode, 시간당 한도(예약 실행 계정당 100회/시간).
- 미확인: 없음(주요 출처 모두 읽음).
