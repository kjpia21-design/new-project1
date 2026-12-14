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
