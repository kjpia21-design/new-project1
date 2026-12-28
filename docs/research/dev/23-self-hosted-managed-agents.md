# dev/23 자체 호스팅 Managed Agents 조사 노트 (2026-11-22, F3)

## 읽은 공식 페이지 (curl 기본 옵션, -L, .md 형식, 한 번에 하나씩, 모두 200)
- https://platform.claude.com/docs/en/managed-agents/self-hosted — 세 가지 옵션 표(클라우드 샌드박스/자체 호스팅 샌드박스/자체 호스팅 Managed Agents), 선택 기준, 구성 요소(cma-server, PostgreSQL 16+, 워커, 콘솔, cma-server-admin), 보안 경고(bash는 실제 셸), 자격 증명 3종, 네트워크 밖으로 나가는 것, 접근은 Anthropic 계정 담당자에게 요청, 서버 라이선스 별도.
- https://platform.claude.com/docs/en/managed-agents/self-hosted/differences — 서버만의 기능, 쓸 수 없는 기능, 다르게 동작하는 기능, 서버 설정이 필요한 기능(mcp.allowed_hostnames, git.*, web_tools.enabled), 제공자별 차이, 빠른 모드 모델 카탈로그.
- https://platform.claude.com/docs/en/managed-agents/self-hosted/inference-provider — provider 5개 값, Bedrock/vertex/foundry/gateway 예시와 필요 권한, 모델 ID 매핑, 단기 토큰(oauth_exchange), Entra 토큰, 확인 로그.
- https://platform.claude.com/docs/en/managed-agents/self-hosted/quickstart — Docker Compose 개발용 스택, .env, readyz, ant CLI 연결, 에이전트·세션 생성, 문제 해결, 중지.
- https://platform.claude.com/docs/en/managed-agents/self-hosted-data-and-access — 서버의 모든 연결 대상, 추론 제공자로 가는 헤더·User-Agent·metadata.user_id, 로그·보관, ZDR 비대상 설명, 리스너, 멀티테넌시.

## 확인하지 못한 것 (읽지 않음)
- 설정 레퍼런스(configuration-reference), Kubernetes 배포(Helm 차트), 업그레이드, 콘솔(싱글 사인온 설정·역할), 에이전트 아이덴티티·시크릿 관리자, call-the-api, 자체 호스팅 샌드박스 보안·워커 페이지, 라이선스 약관 본문: 세부 설정 이름·기본값·역할 권한은 이 편에 쓰지 않음.
- 가격, 요금, 지원 규모, 계정 담당자 요청 절차의 상세, GA/베타 상태 표기: 읽은 페이지에 없었음(미확인).
- 릴리스 아카이브가 없어 서버를 띄우거나 명령을 실행하지 않음. 모든 YAML·명령은 문서의 형태를 옮긴 것이고 키는 자리표시자.
- 퀵스타트의 에이전트 파일은 요약만 적음(문서 원문은 name, model: claude-opus-5-5, agent_toolset_20260401, 시스템 프롬프트).

## 2026-12-07 재확인
- 다시 읽은 페이지: self-hosted, self-hosted/differences, self-hosted/inference-provider. quickstart와 self-hosted-data-and-access는 이번에 다시 읽지 않아 lastVerified는 2026-11-22 그대로 둠.
- 일치: 접근은 account team 요청, PostgreSQL 16+, 5개 inference.provider 값과 자격 증명, 게이트웨이 형식(anthropic-messages/bedrock-invoke/vertex-raw-predict), 기능 차이 표.
- 변경(추가): 빠른 모드 모델 카탈로그 기본값(Opus 5.5, Opus 5, Opus 4.6; foundry는 Opus 5.5만; vertex·vertex-raw-predict 없음), Claude API의 Opus 4.8 빠른 모드 제거(2026-11-30)로 서버 0.16.0 이하에서 해당 에이전트 턴이 오류 → 서버 업그레이드 또는 `speed` 제거. 큰 커스텀 도구 결과는 200 후 `session.error`, `rescheduling` 상태 미표시도 추가(영/한).


## 재점검 2026-12-14

- 다시 읽은 문서: self-hosted, self-hosted/differences, self-hosted/inference-provider, self-hosted/quickstart, self-hosted-data-and-access, release notes.
- 바뀐 것(영/한 동일):
  - '네트워크 밖으로 나가는 것' 연결 대상에 워크로드 인가 그랜트용 OAuth 인가 서버와 그 토큰 엔드포인트 추가.
  - 데이터 보관에 추가: 모델 응답마다 기록을 세션 삭제 후에도 기본 45일 보관(대화 내용 없음, ID와 SSO 사용 시 이메일 등 식별자), `store.model_request_retention_days: 0`으로 중지·삭제, 이전 릴리스는 이 설정으로 시작 실패하므로 먼저 업그레이드.
  - 2026-12-09 릴리스 반영 단락 추가: 비동기 도구 사용 불가(`async_tools`를 알 수 없는 필드로 거부, Java·C#·PHP SDK는 읽을 때 오류), Anthropic 발급자는 내 서버용 워크로드 인가 그랜트에 서명 안 함(0.17.0 이하는 `wag` 거부), 서버가 에이전트 OAuth 액세스 토큰을 직접 받는 셀프 호스팅 워크로드 인가 그랜트(베타)는 `mcp_oauth` 대안, 에이전트 일시 중지(중지 중 미종료 세션 `status`가 객체, 새 세션·메시지·도구 확인 400).
  - 출처 목록에 릴리스 노트 추가.
- 확인하고 그대로 둔 것: 세 가지 호스팅 방식, 접근은 계정팀 요청, 구성 요소(PostgreSQL 16 이상), 세 자격 증명, `inference.provider` 5종과 `bedrock-invoke`·`anthropic-messages`·`vertex-raw-predict`, `oauth_exchange`·`azure`, 비 anthropic 제공자에서 API 키 변수 무시, ID 헤더 3개 끌 수 없음, `cma-server` 라벨, Compose는 개발용·127.0.0.1:8400·Helm 권장, `down -v`로 DB 삭제, 서버 측 폴백 기본·`inference.model_fallback: false`, 빠른 모드 카탈로그.
- lastVerified 2026-11-22 → 2026-12-14(영/한).

## 2026-12-21 점검
- 다시 읽은 URL: https://platform.claude.com/docs/en/managed-agents/self-hosted, .../self-hosted/differences, .../self-hosted/inference-provider, .../self-hosted/quickstart, .../self-hosted-data-and-access, https://platform.claude.com/docs/en/managed-agents/self-hosted/upgrade (새로 추가), https://platform.claude.com/docs/en/managed-agents/async-tools, https://platform.claude.com/docs/en/release-notes/overview
- 바뀐 것 1: 차이 페이지가 개편됨. "쓸 수 없음" 행을 현재 표로 교체 — 클라우드 환경, Messages 등 Managed Agents 밖 API(404), 웹훅, 세션 결과(outcomes, 400), 미리 만든 docx/pdf/pptx/xlsx 스킬, Anthropic 서명 워크로드 인가 그랜트, dreams(404). Files API·`mcp_oauth`·예약 배포는 더 이상 "쓸 수 없음"에 없음(Files API는 "서버 설정 필요", 예약 배포는 추가 제한과 함께 사용 가능).
- 바뀐 것 2: "다르게 동작" 행 교체 — 워커 없는 세션은 첫 호출에서 오류 없이 멈춤, 도구 확인은 요청당 하나(비동기 도구 제외), `rescheduling` 없음, 일시 중지 시 `status` 객체, 목록 요청 60초 뒤 529, URL 이미지·문서는 모델 게이트웨이 없이 Claude API를 쓸 때만 읽힘, 긴 커스텀 도구 텍스트 잘림, MCP 결과 8 MiB 초과 거부, 워커가 메모리 저장소 동기화, 동적 워크플로(베타) 기본 켜짐, 예약 배포 추가 제한. (예전의 `mcp.max_result_bytes` 100 KiB, coordinator 1~20개, 스킬 zip 미해제 문구는 현재 페이지에 없어 뺌.)
- 바뀐 것 3: 비동기 도구 — 2026-12-14엔 서버가 `async_tools`를 거부했으나 이제 내 서버에서도 동작(에이전트가 각 호출을 직접 수행). 모델 게이트웨이나 AWS GovCloud의 Bedrock에서는 비동기 도구 없이 세션 생성.
- 바뀐 것 4: 0.20.0 업그레이드 주의 상자 추가(0.20.0 이전이면 업그레이드, 중간 릴리스 불필요, 동적 워크플로 기본 켜짐·첫 실행 뒤 백업 복원으로만 롤백, `workflows.enabled: false` 권장, 워크플로 실행당 최대 1,000 에이전트, 턴의 500 응답 제한 없어짐 → 세션 예산, 이벤트 50개 초과 요청 실패). 요약의 "없는 기능" 목록과 "앱이 실패해요" 원인 문장도 같이 수정. 출처에 upgrade 페이지 추가(영/한).
- 확인 못 한 것: "제공자에 따라 다름" 행(web_search/web_fetch/inference_geo/빠른 모드)은 이제 inference-provider/feature-support 하위 페이지에 있어 이번에 읽지 않았음. 서버를 실제로 실행하지 않음.

## 2026-12-28 재점검
- 다시 읽은 URL: managed-agents/self-hosted, self-hosted/differences, self-hosted/upgrade, self-hosted/quickstart, self-hosted/inference-provider(+ /feature-support), self-hosted-data-and-access, about-claude/pricing
- 바뀐 것: "다르게 동작" 행에 differences 페이지 항목 추가 — 게이트웨이 토큰용으로 넘기는 세션 metadata 키는 생성 뒤 변경 불가(400), 세션 예산은 서버 가격(기본은 릴리스 시점 Anthropic 정가), 워커의 `url` 소스 도구 결과는 400, 시크릿 매니저 사용 시 보관한 볼트·자격 증명의 비밀이 남을 수 있음(영/한). 표 기준일 2026-12-28.
- 확인하고 그대로 둔 것: 최신 업그레이드 대상 0.20.0, 빠른 모드 기본 목록 Fable 5.2·Opus 5.5·Opus 5(Opus 5.6 없음), 사용 불가 기능 목록, 서버 설정 필요 기능 목록.
