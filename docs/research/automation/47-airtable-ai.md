# automation/47 Airtable AI 조사 노트 (2026-11-02)

## 확인한 공식 페이지 (support.airtable.com, 한 페이지씩 curl, 200)
- https://support.airtable.com/articles/1744327578-using-omni-ai-in-airtable : Omni 기능·접근 경로·설정·한계·파일 업로드(10개, 10MB)·권한 미러링·되돌리기.
- https://support.airtable.com/articles/8052242094-using-airtable-ai-in-fields : 필드 에이전트 추가 절차, 지시문 요령, Run automatically, 모델, 단어 한도(약 12,000/90,000), 자기 기록만 본다는 한계, 문서 추출 형식, 보안 경고.
- https://support.airtable.com/articles/3378106230-Airtable-AI-billing : 플랜별 월 크레딧, 추가 크레딧 가격, 작업별 크레딧 예시, 워크스페이스 AI 켜기, 75% 알림.
- 보조: sitemap.xml, collections/2102198886-airtable-ai (목록 확인용).

## 확인 못 한 것
- 결제 문서 Plan availability(Team·Business·Enterprise Scale)와 본문(모든 플랜, Free 500크레딧) 불일치. Omni=All plan types, 필드=All paid plans. 본문에 불일치 그대로 명시.
- Airtable 요금제 페이지, Airtable AI terms, 모델 학습·데이터 보존 정책: 열지 않음. 본문에서 주장하지 않음.
- 한국어 지원 범위: 문서에서 확인 못 함 (본문에 언급 안 함).
- 실제 계정에서 실행 안 함.
- 첫 시도 URL(docs/airtable-ai-overview 등)은 404. 사용자 에이전트를 바꾼 curl은 자동 분류기가 거부해 쓰지 않고 기본 curl로만 진행.

## 2026-12-07 재확인
- 다시 읽음: Airtable AI billing(3378106230), Omni(1744327578), AI in fields(8052242094).
- 그대로: Free 500(Editor 이상), Team 15,000, Business 20,000, Enterprise Scale 25,000, Portal 1,000, 추가 팩 10,000 $20/월·$200/년, Omni로 만들기 무료, Preview 창·Low cost 태그·Run agent/Run field agent, 필드 에이전트는 자기 레코드만 읽음.
- 변경(en/ko): (1) 결제 문서 Plan availability가 "All plan types"로 바뀜 → 불일치 메모 갱신(필드 문서는 여전히 All paid plans). (2) 결제 문서에서 작업별 예시 수치(분류 약 1, Omni 질문 약 10크레딧)가 사라지고 "Consumes AI credits"만 표기, 대용량 예시(10쪽 계약서 약 200) 제공 → 비교표 두 행에서 수치 삭제, 메모 추가. 크레딧 표 기준일 2026-12-07로.
- 참고: Omni 문서에 2026-11-10 추가 모델 개발사, 2026-11-25 OpenAI 사용, 업로드 10개·10MB 한도 추가 — 본문 미반영.


## 재점검 2026-12-14
- 다시 읽음: Airtable AI billing(3378106230), AI in fields(8052242094), Omni(1744327578).
- 그대로: Free 500·Team 15,000·Business 20,000·Enterprise Scale 25,000, 팩 10,000 $20/월·$200/년, 질문당 고정 크레딧 없음, Omni 빌드 무료, 필드 에이전트 "All paid plans", Omni "All plan types", Field agents 메뉴. 본문 수정 없음.
- 참고: 팀 체험 7,500 크레딧, Omni 파일 10개·10MB.
