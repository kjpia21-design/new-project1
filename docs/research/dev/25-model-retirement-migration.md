# dev/25 모델 퇴역·마이그레이션 조사 노트 (2026-12-07, N10)

## 읽은 공식 페이지 (curl 기본 옵션 -sL, HTML에서 본문 추출 또는 .md 버전)
- https://platform.claude.com/docs/en/about-claude/model-deprecations — 수명 단계 4개(Active·Legacy·Deprecated·Retired), 종료 뒤 Messages API 404 not_found_error, 날짜는 Anthropic 운영 플랫폼(Claude API, Claude Platform on AWS, Google Cloud Anthropic managed, Microsoft Foundry) 기준이고 Bedrock·Google managed는 따로, 공개 모델 최소 60일 전 공지·이메일, Usage 페이지 Export CSV(API 키·모델별), Model status 표, Deprecation history(Sonnet 4.5 2026-09-30 공지·2026-11-30 종료·대체 claude-sonnet-5-5·별칭 claude-sonnet-4-5 포함·Bedrock bedrock-runtime에는 deprecated로 남음; Opus 4.5 2026-11-23 공지·2027-01-22 종료·대체 claude-opus-5-5), 파라미터 퇴역(temperature·top_p·top_k는 API 2026-10-21에서 제거).
- https://platform.claude.com/docs/en/about-claude/models/model-ids-and-versions — 4.6 이후 날짜 없는 ID = 고정 스냅숏, 4.6 이전 날짜 형식과 4.5 별칭, 별칭은 고정 보장 밖, ID마다 종료 일정 별도, 서빙 인프라 변경 가능, Bedrock·Google managed 형식.
- https://platform.claude.com/docs/en/about-claude/models/overview — 현재 ID(claude-fable-5-2, claude-opus-5-5, claude-sonnet-5-5, claude-haiku-5-5).
- https://platform.claude.com/docs/en/about-claude/models/migration-guide — 모델별 가이드 4개 링크.
- https://platform.claude.com/docs/en/models/sonnet-5-5/migration-guide (.md) — 사고 기본 켜짐·between_tools·disabled 400, 시작 모델별 체크리스트, prefill 400, 강제 tool_choice 400, 토큰 약 30% 증가(Sonnet 4.6·4.5·Haiku 4.5 대비), 이미지 해상도, 캐시 최소 512(이전 1,024), effort 재조정(기본 high), 거절 범주, /claude-api migrate 명령.
- (참고만) https://platform.claude.com/docs/en/models/opus-5-5/migration-guide — 받았으나 글에서는 "각 가이드에 자체 목록"으로만 언급.

## C1·C16과 대조
- C1: Sonnet 4.5 2026-11-30 종료, Opus 4.5 2027-01-22 종료, 약속 기간(Fable 5.2 2027-11-09, Opus 5.5 2027-09-22, Sonnet 5.5 2027-09-28, Haiku 5.5 2027-10-07) — 문서와 일치.
- C16: 현재 모델 ID 일치. 가격은 글에 숫자를 쓰지 않고 C16·Pricing 페이지로 연결.

## 확인하지 못한 것 / 주의
- API 키가 없어 실제 요청·종료 모델 404를 확인하지 못함. grep 명령은 이 저장소 파일에만 실행.
- /claude-api migrate 명령은 실행하지 않음.
- Model status 표에 claude-haiku-4-5-20251001이 "Active, Not sooner than October 15, 2026"로 적혀 있음(이미 지난 날짜). 문서 그대로이며 글에서는 다루지 않음.
- Console Usage 페이지 Export 버튼은 문서 문구대로만 적고 화면은 보지 못함.
