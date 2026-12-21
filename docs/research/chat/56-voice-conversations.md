# 56. 음성으로 AI와 대화하기 — 2026-12-07 기준 (N9)

사이드바 label: chat 마지막 label이 "26. Year-end tax papers (Korea)"(55-year-end-tax-docs)라서 "27."로 함.

## 접근 방법
- WebSearch(도메인 한정: support.claude.com, help.openai.com, support.google.com)로 URL 확인 후 WebFetch(요약 도구)로 읽음. 아래는 WebFetch 요약 기준.

## 확인한 공식 페이지
- https://help.openai.com/en/articles/8400625-voice-mode (페이지 "4 days ago" 업데이트, 정확한 날짜 없음)
  - 웹·iOS·안드로이드. 모바일: 메시지 입력줄 Voice 아이콘. 웹: 메시지 상자 "Start Voice", "Dictate"는 받아쓰기.
  - 모드 Live / Advanced / Standard. Advanced·Standard는 2026-12-11 종료, 자동으로 Live 전환.
  - 한도(24시간 롤링): Free "limited access"(바뀔 수 있음), Go 3시간, Plus 3시간 등. 본문에는 Free만 언급하고 나머지는 basics/22로 넘김.
  - 언어: Settings > Voice > Language, 또는 대화 중 요청. Korean 등 추가 Live 음성(지역·계정 따라 다름).
  - Live는 영상·화면 공유 미지원. Advanced(iOS/Android)에서 카메라 버튼, ••• > Share Screen.
  - 자막: Live는 답이 채팅에 글로 표시, Advanced는 cc 버튼. 통화 후 녹취록 추가(정확히 일치하지 않을 수 있음).
  - 음성 보관: Live·Advanced 클립 30일, 채팅 삭제 시 30일 안 삭제, 보관(archive)은 삭제 아님. Standard는 전사 후 삭제.
  - 종료: 마이크 컨트롤(음소거), exit 컨트롤. 사용 한도·최대 세션·문맥 한도로도 종료.
  - 운전: CarPlay 지원, 인용 "Only use your mobile device when allowed by law and when conditions permit safe use." 운전 전 설정, 주행 중 조작 금지.
  - "today" 등은 기기 시간대 사용.
- https://support.google.com/gemini/answer/15274899 (Android, iOS 둘 다)
  - Gemini 앱 Live 버튼 또는 왼쪽 스와이프. Android: "Hey Google, let's talk Live". Hold / Mute(Unmute) / End(녹취록 표시, 텍스트 모드).
  - 웹 앱에서는 Live 불가. Gem과 Live 함께 사용 불가. 개인 계정 또는 Gemini 사용 가능한 직장·학교 계정.
  - Camera 버튼, 화면 공유는 Live 알림 켜야 함, 전체 화면 공유. Hold·화면 잠금 시 꺼지고 자동 재개 안 됨.
  - "Turn captions on" 오른쪽 위, 모든 Live 대화에 유지. iOS: 자막 언어는 Gemini 표시 언어 따라감.
  - "ask permission before recording or including others in a Live chat".
  - 페이지가 잘려서 나이·국가·무료 한도는 이 페이지에서 확인 못 함.
- https://support.google.com/gemini/answer/16363185 (Go Live with Gemini in Chrome): Ask Gemini → Go Live. Switch to text mode. 종료 버튼 설명 없음. 18세 미만은 마이크·자막 사용 불가.
- https://support.google.com/gemini/answer/14579026 (모바일 앱 이용 가능): 언어 목록에 Korean(별표 없음), 국가 목록에 South Korea. Live 언어 정보 없음.
- https://support.google.com/gemini/answer/13594961 (Privacy Hub): 기록(History) 켜져 있으면 Live 음성·녹취록·첨부 저장. 녹취록·첨부는 학습에 쓰일 수 있음, 음성·영상·화면 공유는 기본값으로 학습 안 씀.
- https://support.claude.com/en/articles/11101966-use-voice-mode
  - 모든 플랜(Free 포함), 모바일·Desktop·웹, 휴대폰 최적. 일반 사용 한도에 포함.
  - 웹·Desktop: 새 채팅, 오른쪽 아래 음파 아이콘, Stop 버튼. 모바일: 입력창 음파 아이콘(마이크 옆), 목소리 선택.
  - Hands-free(기본) / Push-to-talk.
  - 언어: Settings > Capabilities > Voice > Spoken language (없으면 Settings > General > Voice > Language). 영어 외 베타, 목록 없음.
  - 음성 기본 미보관, 녹취록은 대화 기록. Free·Pro·Max·Ultra는 녹음 공유 선택 가능.
  - 실시간 자막·카메라·화면 공유 언급 없음.
- basics/22 (기존 글): Gemini 무료 플랜 기능에 Gemini Live 포함(gemini.google/subscriptions 근거) → 링크로 처리.

## 확인하지 못한 것
- Gemini Live 무료 한도, Live 자체 지원 언어(한국어) 목록.
- Claude 음성 모드 지원 언어 목록(한국어 포함 여부).
- ChatGPT 무료 플랜 정확한 한도.
- 아이폰에서 "Hey Google"로 Live 시작.
- Chrome Go Live 종료 버튼.
- 실제 계정 시험 안 함.

## 본문 반영
- requires 없음(두 언어 같음). PromptBox 안 중괄호 없음.
- 링크: basics/20(어르신), basics/22(요금·무료 한도).
- 운전: 법규를 따르라는 안내 + OpenAI 인용만. 국가별 법 조항은 쓰지 않음.

## 2026-12-21 점검

- 읽은 곳: help.openai.com/en/articles/8400625-voice-mode, help.openai.com 20001638·6825453(12월 릴리스 노트), Claude 11101966, Gemini 15274899(Android·iOS)·16363185·14579026·13594961
- 바뀐 것(영어·한국어 동일): ChatGPT: Advanced·Standard가 2026-12-11에 Settings > Voice에서 제거 완료(예정 → 완료), 기본은 Live(Plus·Pro Live 1.2, Free·Go Live 1.2 Quip), 맞춤형 GPT 음성 종료. Free 'Live 1.2 Quip 제한적 이용', Go 3시간. 자막 칸의 Advanced cc 버튼 삭제, 음성 파일 칸을 'Live 클립 30일'로. 영상·화면 공유는 Plus·모든 Pro, iOS·Android만, 카메라 버튼 또는 + > Share screen, 앱 1.2026.314 이상(12-18 릴리스 노트는 Live 1.2의 일부로 소개, 종료 안내는 아직 Advanced로 동작한다고 적어 두 설명을 함께 적음). Claude 음성 언어 목록에 한국어 포함 확인 → '확인 못 한 것'에서 삭제. '12-11 변경 적용 여부' 항목 삭제.
- 확인 못 한 것: Gemini Live 지원 언어·무료 시간 한도, Go Live in Chrome 종료 방법은 여전히 없음.
