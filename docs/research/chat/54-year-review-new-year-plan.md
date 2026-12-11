# 54. AI로 한 해 돌아보기와 새해 계획 — 2026-12-07 기준 (N4)

사이드바 label: chat 마지막 label이 "24. Gems to skills"(53-gems-to-skills)라서 "25."로 함.

## 확인한 공식 페이지 (curl 기본 옵션, -L만, 우회 없음)
- https://support.google.com/calendar/answer/37118?hl=en (200)
  - 컴퓨터에서만 ICS·CSV 가져오기: Settings > Import & export > Select file from your computer > 캘린더 선택 > Import. 기본은 기본 캘린더.
  - CSV 머리글은 영어여야 함. Subject, Start Date만 필수. Start Time, End Date, End Time, All Day Event(True/False), Description 등.
  - CSV로 가져온 반복 일정은 일회성 일정 여러 개로 들어감. 가져온 일정의 게스트·회의 정보는 가져오지 않음.
- https://support.claude.com/en/articles/9517075-what-are-projects (200): 프로젝트는 모든 사용자, 무료는 최대 5개. 새 버전 베타 순차 적용 중.
- https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context (200): 메모리 Free/Pro/Max/Ultra 기본 켜짐, 확인·편집·끄기 가능. 시크릿(incognito) 대화 모든 사용자.
- https://learn.chatgpt.com/docs/projects(.md) (200): 프로젝트에 대화·파일·지침·자료 모음.
- https://learn.chatgpt.com/docs/customization/memories(.md) (200): ChatGPT 메모리는 Settings > Personalization에서 관리.
- https://support.google.com/gemini/answer/15637730?hl=en (200): 맞춤 설정(지난 대화 기억, 연결 앱, 지침). 모두에게 제공되지 않음, 개인 Google 계정 필요(직장·학교·보호자 관리 계정 불가).
- 시도 실패: https://support.apple.com/guide/calendar/import-or-export-calendars-icl1023/mac (429, 재시도 안 함) → 본문에 Apple 캘린더 가져오기 안 씀.

## 확인하지 못한 것
- 할 일 앱(구글 Tasks, Microsoft To Do, Apple 미리 알림) 가져오기 방법.
- Apple 캘린더·Outlook 가져오기.
- AI가 만든 CSV가 실제로 오류 없이 들어가는지(실계정 시험 안 함).
- 구글 캘린더 한국어 화면 메뉴 이름(영어 도움말 기준으로 적고 ko 본문에 명시).
- 링크 페이지 밖의 플랜별 메모리·프로젝트 제공 범위.

## 본문 반영
- 7단계(목록 → 인터뷰 → 목표 좁히기 → 작게 나누기 → 계획표 → 캘린더 → 점검)는 사이트 구성이며 공식 권고 아님.
- 캘린더 연결 세부는 chat/39, automation/48로 링크로 대신함. 개인정보는 basics/05·12·13 링크.
- requires 없음. PromptBox 안 중괄호 없음.
