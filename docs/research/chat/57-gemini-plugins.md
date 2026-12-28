# 57. Gemini 플러그인 — 2026-12-11 기준 (D3)

사이드바 label: chat 마지막 label이 "27. Voice conversations"(56-voice-conversations)라서 "28."로 함.

## 접근 방법
- WebFetch(요약)와 기본 옵션 curl(`-L`)로 공식 페이지를 읽음. User-Agent 위장 없음.

## 확인한 공식 페이지
- https://gemini.google/release-notes — 플러그인 항목 없음. 최신 항목 2026.11.19(Computer use), 그다음 11.17, 10.13.
- https://workspaceupdates.googleblog.com/2026/12/get-more-out-of-gemini-app-with-new-plugins.html (2026-12-10)
  - 플러그인 = Connected Apps와 skills를 비즈니스·여행 등 분야별로 묶은 것, @ 멘션으로 호출.
  - 18세 이상용 3개: Productivity suite(아침 요약, 받은편지함 정리, 스레드 할 일, 캘린더 집중 시간, 주간 요약), Travel planning & booking(여행지, 항공·호텔 검색, 일정, 예약, 가격 알림, 짐 목록, 비자·여권), Business(경쟁사 가격·리뷰 비교, 월간 실적, 고객 미팅 준비, 마케팅 게시물).
  - 관리자 설정 없음(Gemini 앱 켜기/끄기만), 사용자가 직접 켬. Rapid·Scheduled Release 모두 배포.
  - 대상: 모든 Workspace 고객, Workspace Individual, 18세 이상 개인 계정.
- https://support.google.com/gemini/answer/18736938 (Customize your Gemini chats experience, curl로 전문 확인)
  - 18세 이상 로그인, 이용 가능 언어·지역, 직장 계정은 관리자가 Gemini 접근 허용.
  - Discover 탭(플러그인 = 묶음), Connectors 탭(연결한 앱·플러그인), Skills 탭.
  - 추가: 사이드 패널 Customize → Discover 또는 Search → Add.
  - 사용: 채팅에서 언급. 예 @get-more-perspectives, @travel planning. "For now, to use a plugin, you have to mention it in your chat."
  - 연결된 앱이 있으면 사용(Productivity suite가 Workspace로 캘린더·메일), 없으면 필요할 때 연결할지 물어봄.
  - "For now, skills in plugins are not editable and can only be used with the plugin."
  - Gems, 플랜, 국가 목록, 플러그인 제거 절차 언급 없음.
- https://support.google.com/gemini/answer/13695044 (Connected Apps)
  - History 꺼지면 웹·iOS·워치에서 Connected Apps 불가, Android는 Device assistance·Phone·Messages·WhatsApp만.
  - @로 앱 지정. 끊기: Customize(없으면 More) → Connectors → More options → Disconnect.
  - 앱 목록은 Gemini 앱·기기·국가 등에 따라 다름. 허락하면 다른 앱 콘텐츠 편집·관리 가능.
- https://support.google.com/gemini/answer/13594961 (Privacy Hub)
  - Connected Apps 정보는 Gemini Apps Privacy Notice에 따라 저장·사용(제공·개선 포함), 외부 서비스는 자체 정책.
  - 사람 검토, 검토된 채팅 최대 3년 보관. 커스텀 외부 Connected Apps 데이터는 Google이 모니터링·보호하지 않음.
- https://support.google.com/gemini/answer/13575153 (웹 앱 이용 가능): Korean, South Korea 포함(웹 앱 전체 기준, 플러그인 한정 아님).

## 확인하지 못한 것
- 플러그인에 필요한 플랜(무료 포함 여부).
- 한국 계정에서 플러그인 노출 여부, 한국어 동작.
- 3개 외 플러그인, 외부 회사 플러그인.
- 플러그인 제거 절차(Disconnect로 되는지).
- 모바일 앱 절차 차이.

## 2026-12-21 점검

- 읽은 곳: support.google.com/gemini 18736938·13695044·13575153·13594961, workspaceupdates 2026-12 플러그인 글, gemini.google/release-notes
- 바뀐 것(영어·한국어 동일): Gem 삭제일(2026-12-17)이 지났다는 표현으로 한 문장 고침. 플러그인 설명(Customize > Discover/Connectors/Skills 탭, @ 멘션 필수, 플러그인 안 스킬 수정 불가, 3종 플러그인, 18세 이상)은 그대로 맞음.
- 확인 못 한 것: 플러그인 요금제 조건, 한국 제공 여부, 플러그인 제거 절차는 여전히 없음. 릴리스 노트 12-14·12-15에 플러그인 항목은 없음.

## 2026-12-28 재점검
- gemini.google/release-notes: 최신 항목 2026-12-15(Mac 컴퓨터 사용·Apple 앱 연결·파일 만들기, Windows 앱), 2026-12-14(새 Gemini agent). 플러그인 항목은 여전히 없음 → 본문 문장 갱신.
- 18736938(플러그인 정의·@ 언급 필수·플러그인 속 스킬 편집 불가·18세 이상), Workspace 업데이트 블로그(2026-12-10, Rollout pace "Available now", 관리자 제어 없음), 13695044, 13594961, 13575153(한국어·대한민국 포함) 그대로.
