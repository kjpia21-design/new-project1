# 조사 기록 — media/45 Nano Banana 3 (43단계, G2)

확인 날짜: 2026-12-14. 방법: 기본 옵션 `curl -sL`(User-Agent 변경 없음)로 받아 텍스트만 추출해 읽음. Gemini 앱을 직접 로그인해 쓰지 않음(화면·메뉴 이름은 고객센터 문구 기준).

## 확인한 URL (모두 HTTP 200)

| URL | 글에서 쓴 내용 |
| --- | --- |
| https://blog.google/innovation-and-ai/products/gemini-app/nano-banana-3-gemini-app/ | 2026-12-08 발표, 새 갤러리(템플릿·스타일), 한 번에 최대 4장(AI Pro·Ultra 10장), 맞춤 스타일(@이름, 공유, 작가 협업 스타일), 물체 선택 편집, 투명 배경, SynthID + C2PA, "만 18세 이상 모든 Gemini 사용자, 한도는 구독별", "rolling out" |
| https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/ | 최종 수정 2026-12-09. 물체 분리(탭·낙서·프롬프트), 레이어 분리, hex 색·글꼴 이름, 투명 배경, SVG(API·Flow), 다중 턴·대상 일관성, 글자 번역, 1K·2K 기본 + 4K·8K 업스케일, 제공처 목록(Gemini 앱, 검색, Gemini Notebook, Pro·Ultra의 Google Pics·Docs·Slides·Drive, Flow, AI Studio·API, 기업), "제품별 제공 여부·기능 다름", 각주 "Available to users 18+ in certain products" |
| https://support.google.com/gemini/answer/14286560?hl=en (데스크톱) | 나이 요건(생성 13+, 편집 18+, NB3 18+, 18세 미만은 이전 모델), 앱 버전(iOS 1.2026.4770304, Android 17.80), GIF 국가(한국 포함, Gemini Omni·AI 플랜 필요), 이미지 메뉴 경로, 참조 이미지·투명 배경·4장/10장, 편집기(Describe·Restyle·Select·Resize·Erase·Undo/Redo), Library > Chat 편집 단계, 다운로드·Docs로 내보내기, 해상도 표(없음 1K/1K, Plus 1K/2K, Pro·Ultra 2K/2K), 투명 PNG, 프롬프트 팁, @스타일, 약관·금지 정책·저작권·개인정보, 이미지 삭제 사유 |
| https://support.google.com/gemini/answer/14286560?hl=en&co=GENIE.Platform%3DAndroid | Android 웹 경로(Menu > Images), 모바일 저장·공유(공개 링크), Gemini Live 카메라 생성 팁(글에는 안 씀) |
| https://support.google.com/gemini/answer/14286560?hl=ko | 한국어 UI 용어(사이드바 열기, 이미지, 라이브러리, 채팅, 제출, 원본 크기 다운로드, Docs로 내보내기). 이 페이지는 "Nano Banana 3 정보" 제목은 있으나 단계는 Nano Banana 2, Nano Banana 2 Lite, "Pro로 다시 실행"(유료, NB2 일일 한도 도달 시 불가) 기준이라 번역 지연으로 판단. 이전 모델 비교의 근거로만 사용 |
| https://support.google.com/gemini/answer/19038835?hl=en | 스타일 요건(18+, 로그인, 기록 사용), 만들기 경로(Library > Styles 빈 칸), 항목(이름·참고 이미지·에셋·가이드라인(마크다운 가능)·색·글꼴), Set up in chat, 웹사이트 URL, @이름 사용, Use style, 공유(개인 계정, 링크, 공유 중지해도 기존 결과물 유지) |
| https://support.google.com/gemini/answer/16275805?hl=en | 연산량 기반 한도, 5시간마다 갱신·주간 한도, 멀티미디어 사용량 높음, 새 채팅 팁, 기능표에서 "Image generation with Nano Banana 3"가 플랜 없음·Plus·Pro·Ultra 모두 체크(HTML의 alt="Checkmark"로 확인), AI Plus·Pro·Ultra 제공 국가에 South Korea 포함 |
| https://support.google.com/gemini/answer/16722517?hl=en | SynthID·Content Credentials 확인 방법, 질문 예시, 100 MB 제한, Content Credentials 확인은 웹·Android(iOS 곧), Google AI 콘텐츠만 인식 |
| https://support.google.com/gemini/answer/16984474?hl=en | 아바타: 18+, 개인 계정, 영어만, 공유 철회해도 기존 결과물 남음 |
| https://support.google.com/gemini/answer/14579026?hl=en | Gemini 모바일 앱 지원 언어에 Korean, 지원 국가에 South Korea |
| https://gemini.google/overview/image-generation/ | FAQ: Gemini 앱 제공 모든 국가·언어에서 이미지 생성 가능, 프롬프트 공식(대상·동작·장면 + 구도·스타일·품질·비율), SynthID 확인, "Limits apply... 18+" |
| https://blog.google/innovation-and-ai/products/nano-banana-pro/ | 2025-11-20, Nano Banana Pro = Gemini 3 Pro Image, 다국어 글자, 최대 14장 입력·5명 일관성, 최대 4K, 초대 Nano Banana = Gemini 2.5 Flash Image |
| https://support.google.com/gemini/answer/14517446?hl=en | 자동 모델 선택, 메뉴에서 수동 전환 가능(글에는 직접 인용 안 함) |

## 확인하지 못한 것

- 플랜별 하루·주간 Nano Banana 3 이미지 개수(공식 페이지에 숫자 없음)
- 레이어 분리, 4K·8K 업스케일이 Gemini 앱에서도 되는지(모델 발표는 "제품별로 다름"이라고만 함)
- 한국어 Gemini 화면에 새 이름·새 편집기가 반영됐는지(한국어 고객센터는 아직 이전 내용 섞임)
- 눈에 보이는 워터마크 여부(NB3 페이지는 SynthID·C2PA만 언급)
- "Pro로 다시 실행"이 아직 있는지(영어판에서 빠짐)
- Nano Banana 2 단독 공식 발표 글(읽지 않음. NB2 설명은 한국어 고객센터 근거)
- 모바일 앱 안의 정확한 메뉴 경로(고객센터는 웹 경로만 단계로 안내)

## 메모

- 글의 예시 인물("민지"/"Minji"), 프롬프트 문구, 실전 팁은 이 글이 만든 예시이며 공식 템플릿이 아님.
- media/index.mdx 등 다른 파일은 담당 외라 건드리지 않음.
