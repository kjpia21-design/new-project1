# 53. Gemini Gem을 스킬로 옮기기 — 2026-12-07 기준 (N1)

## 확인한 공식 페이지 (curl 기본 옵션 + -L, 한 페이지씩, 우회 없음)
- https://support.google.com/gemini/answer/18560919?hl=en (200) — About the transition from Gems to skills
  - 개인 계정(18+): 2026-11-17 전환·읽기 전용(열람은 가능, 사용·수정·새로 만들기 불가), 2026-12-17 Gemini 앱에서 삭제. 18세 미만 개인 계정은 추후. Workspace 비즈니스·엔터프라이즈·비영리 2027년 3월, 교육 2027년 6월.
  - Gem 삭제 시 자동으로 스킬 재생성. 수동 재생성 3단계: (1) Open Sidebar > Gems(없으면 More) > Edit, Knowledge 파일 각각 Download, 스킬 이름과 같은 소문자-하이픈 폴더 (2) Customize > Skills > Create > Create manually, 이름·설명·지시문 복사 > Create (3) More options > Download(.zip, SKILL.md) → 폴더에 넣기 → More options > Replace skill > folder > Upload > Upload.
  - 파일 한도 100MB(초과 시 큰 파일부터 제거). 미지원: GitHub 파일, 오디오, 동영상, .doc/.xls/.ppt, .zip/.tar/.7z/.rar/.gz/.tgz. 미지원 파일은 Gem과 스킬을 나란히 열고 내려받기. 개인 계정은 12-17 전에 다운로드.
  - 공유: 내가 공유한 Gem은 공유 권한 자동 이전(재공유 불필요). 공유받은 Gem은 Skills 페이지 "All"에 비활성으로 표시, 알림에서 검토·수락.
  - 스킬에서 안 되는 기본 도구: Create video, Create music, Canvas, Deep research, Guided learning. 활성 스킬 최대 100개. / (곧 @) 로 호출. 스킬별 최근 채팅 페이지 없음.
  - 지식 파일은 수동 전환 시 개별 다운로드 필요, 업로드는 한 번에 가능.
- https://support.google.com/gemini/answer/18560919?hl=ko (200) — 한국어 메뉴 이름: 사이드바 열기 > Gems, 더보기, 수정, 다운로드, 맞춤설정 > 스킬, 만들기 > 수동으로 만들기, 옵션 더보기 > 다운로드 / 스킬 바꾸기, 폴더, 업로드, '전체'. (한국어 페이지는 '스킬'과 '기술'을 섞어 씀)
- https://support.google.com/gemini/answer/17094296?hl=en (200), ?hl=ko (200) — Create & manage skills
  - 18세 이상, 모바일 앱·Mac 앱·웹. Keep Activity 꺼져도 작동하지만 Connected Apps 불가.
  - 업로드로 만들기는 웹·Mac 앱만. SKILL.md는 루트, 이름 소문자-하이픈, 100MB, .DS_Store 같은 숨은 파일 주의. 지원·미지원 파일 형식 목록.
  - 편집: 스킬 클릭 > Description·Instructions 수정 > Save. 공유: 웹에서만, More > Share skill(한국어 화면 '기술 공유'), Viewer/Editor, 파일 접근 권한 별도 공유, 노트북 첨부 스킬은 공유 불가. 공유받은 스킬은 "All"에 비활성, 같은 이름이면 사본 저장(동기화 안 됨).
- https://support.google.com/gemini/answer/17102773?hl=en (200) — Write effective skills: 이름은 동사로 시작·소문자-하이픈, 설명은 3인칭 + "Use when…", 1024자 한도.
- https://support.google.com/gemini/answer/16920332?hl=en (200), ?hl=ko (200) — Download your Gemini Apps data: Takeout에서 모두 선택 해제 > 'Gemini' 체크 = Gems 데이터, '내 활동' > 'Gemini 앱' = 채팅. 몇 시간~며칠, 이메일 링크 7일 유효.

## 확인하지 못한 것
- 자동 전환 스킬이 언제 나타나는지(11-17 "전환" 문구와 "Gem 삭제 시 재생성" 문구가 함께 있음).
- 수동으로 다시 만들면 자동 사본이 중복 생성되는지.
- 읽기 전용 Gem에서 Edit를 눌러 파일 다운로드가 실제로 되는지(실계정 미시험).
- Takeout 'Gemini' 내보내기에 지식 파일이 포함되는지.
- 모바일 앱에서 Gem 백업 절차.
- 12-17 이후 삭제된 Gem 복구 방법.

## 본문 반영
- 사이드바 번호: chat 섹션 마지막이 "23. Cancel and refunds"(52번 파일)라서 "24."를 씀(명세의 "53. ..." 예시는 파일 번호 기준이라 사이드바 규칙을 따름).
- 백업 → 옮기기 → 테스트 순서와 테스트 프롬프트 2개는 필자 구성. 설명 작성 기준은 17102773 근거.
- requires 없음. 본문 링크: chat/41-personalize-answers, basics/17-chat-history.


## 재점검 2026-12-14
- 다시 읽음: support.google.com/gemini/answer/18560919?hl=en, 17094296?hl=en, 17102773?hl=en, 16920332?hl=en.
- 날짜 변동 없음: 개인 계정(18+) 2026-11-17 읽기 전용, 2026-12-17 삭제. 18세 미만 추후, Workspace 2027년 3월, 교육 2027년 6월. 연기·변경 문구 없음.
- 100MB 한도·미지원 파일·공유 처리·이름/설명 규칙(1024자)·Takeout(링크 7일) 모두 같음. 17094296은 @를 "updated shortcut"으로 부름(본문과 같음).
- 변경: '2026-12-07 기준' → '2026-12-14 기준', "약 열흘 남음" → "사흘 남음, 오늘 백업" (영·한).
- 확인 못 함: 기존 미확인 항목(자동 스킬 생성 시점, 중복 여부 등) 그대로.
- 다음 주(12-21) 점검 때는 삭제일이 지나므로 제목·요약을 '삭제 이후' 관점으로 고쳐야 함.

## 2026-12-21 점검

- 읽은 곳: support.google.com/gemini 18560919·17094296·17102773·16920332·13594961
- 바뀐 것(영어·한국어 동일): 개인 계정 삭제일(2026-12-17)이 지났다는 점을 요약·날짜 표 아래 문단에 반영('사흘 남음' 문장 교체). 공식 페이지는 여전히 날짜 표 형식('December 17, 2026: Gems are removed')이고, Gem이 없어질 때 자동으로 스킬로 옮긴다고만 함. 스킬 호출을 '/ (곧 @)'에서 '/ 또는 @'로 고침(17094296: "Type / or @").
- 확인 못 한 것: 자동 전환 스킬이 실제로 생겼는지, 삭제 뒤 복구 방법은 페이지에 없음. 제목·설명·seo 문구는 여전히 '12월 17일 전에'로 되어 있음(조정 필요 여부는 코디네이터 판단).
