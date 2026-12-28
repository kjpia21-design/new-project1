# dev/24 Terraform provider 조사 노트 (2026-12-07, N6)

## 읽은 공식 페이지 (curl 기본 옵션 -sL, HTML에서 본문 추출)
- https://platform.claude.com/docs/en/release-notes/overview — 2026-12-03 항목: Terraform provider 베타, 조직 리소스(워크스페이스, 서비스 계정, WIF 발급자·규칙)와 Managed Agents 리소스(에이전트, 환경, 볼트, 스킬), 소스 주소 anthropics/anthropic. Google Cloud(Anthropic managed)·Claude Platform on AWS 일부, Bedrock은 에이전트·메모리 저장소·메모리.
- https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/terraform — 요구 사항(Terraform 1.11+, ant CLI), provider 블록(organization_id), 로그인·plan·apply 순서, 두 번째 plan은 No changes, deletion_protection 기본 켜짐.
- https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/terraform/authentication — 파이프라인은 WIF, 터미널은 ant auth login, `ant auth login --profile admin --scope org:admin`, `ant profile activate default`, provider 블록에 키 쓰지 말 것, 팀 예제(anthropic_workspace "research" 등), org:admin 규칙은 Console에서만.
- https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/terraform/operations — 잠금 파일 커밋, 모듈 required_providers, 보호 해제 별도 apply, import·generate-config-out, 상태 원격 백엔드, TF_LOG_PROVIDER.
- https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/terraform/behavior — 자격 증명 조회 순서 6단계, organization_id 필수, 리소스 표와 destroy 동작, 자격 증명별 리소스 표(Admin API 키는 서비스 계정·페더레이션 불가), 클라우드 플랫폼별 리소스, 삭제 보호, 상태에 담기는 것, 쓰기 전용(_wo) 인자. "Developer API keys, invites, usage reports는 Admin API 직접 호출".
- https://registry.terraform.io/v1/providers/anthropics/anthropic (Registry API) — 버전 0.1.0 하나, published_at 2026-12-03, 리소스 문서 목록.
- https://registry.terraform.io/v2/provider-docs/15140122 (anthropic_workspace) — 필수 name, 선택 data_residency·deletion_protection(기본 true)·display_color·external_key_id·tags·user_profile_id, 읽기 전용 id 등, import 문법.
- https://registry.terraform.io/v2/provider-docs/15140091 (provider 개요) — Terraform 1.0+ (쓰기 전용 비밀 1.11+), 자격 증명 표, 보안 항목.

## 확인하지 못한 것 / 주의
- Terraform·ant CLI가 이 환경에 없고 조직 자격 증명도 없어 init·plan·apply를 실행하지 않음. 예제 HCL은 공식 문서 블록 조합 + output 블록(내가 추가).
- 요구 Terraform 버전이 문서(1.11+)와 Registry 개요(1.0+, write-only는 1.11+)에서 다르게 적혀 있어 글에서는 1.11+ 권장으로 씀.
- Registry에는 문서에 없는 리소스(beta_rbac_group, beta_spend_limit, beta_tunnel, beta_claude_tag_* 등)가 더 있으나 공식 문서 본문에 설명이 없어 글에서 다루지 않음.
- 명세의 "API 키"는 provider가 관리하지 않음(behavior 페이지: Developer API 키는 Admin API 직접). 글에 그렇게 명시.
- 가격·요금 정보 없음(provider 자체 요금 언급 없음).

## 2026-12-21 점검
- 다시 읽은 URL: https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/terraform, .../terraform/authentication, .../terraform/operations, .../terraform/behavior, https://platform.claude.com/docs/en/release-notes/overview, https://raw.githubusercontent.com/anthropics/terraform-provider-anthropic/main/CHANGELOG.md (github.com blob 페이지는 403이라 raw로 읽음, 출처에는 github.com CHANGELOG 주소 추가)
- 바뀐 것 1: 요약의 "Registry에 0.1.0 하나" → 2026-12-21 기준 changelog에 0.4.0(2026-12-18)까지, 0.2.0(2026-12-15)·0.3.0(2026-12-16)에 호환되지 않는 변경(영/한).
- 바뀐 것 2: 리소스 표의 `anthropic_beta_telemetry_destination` → `anthropic_telemetry_destination`(0.3.0부터 정식, behavior 페이지 표 기준; 베타 타입도 계속 사용 가능).
- 바뀐 것 3: 5단계에 "0.1.0에서 올릴 때" 주의 상자 추가 — 0.2.0 문자열 설정이 객체로(`effort = { high = {} }`, `permission_policy = { always_ask = {} }`), 문자열 비교는 오류 없이 항상 거짓, 0.1.0으로 되돌릴 수 없음; 0.3.0 `anthropic_telemetry_destination`과 `moved` 블록(Terraform 1.8 이상), `delivery_health.traces`; 0.4.0 스킬·RBAC 그룹 베타 탈출.
- 바뀐 것 4: "Terraform이냐 Admin API냐" 표 기준일에 "2026-12-21에는 다시 확인 못 함" 표시 — "Developer API 키·초대·사용량 보고서는 provider가 관리하지 않는다"는 문장을 현재 provider 페이지에서 찾지 못함(반박하는 내용도 없음).
- 확인하고 그대로 둔 것: 요구 사항 Terraform 1.11 이상·ant CLI, 공식 소스 `anthropics/anthropic`, 자격 증명 조회 순서 6단계, 리소스별 자격 증명 표, 삭제 보호 기본 켜짐, 워크스페이스 destroy 시 Developer API 키까지 보관 처리, 상태 파일 평문, import·`-generate-config-out`, `TF_LOG_PROVIDER=DEBUG`.
- 확인 못 한 것: Terraform Registry 페이지는 자바스크립트 앱이라 curl로 내용을 읽지 못함(`anthropic_workspace` 인자 목록 등 Registry 기반 문장은 재확인 못 함). Terraform 실행 안 함.

## 2026-12-28 재점검
- 다시 읽은 URL: cli-sdks-libraries/sdks/terraform(+ /authentication, /operations, /behavior), https://raw.githubusercontent.com/anthropics/terraform-provider-anthropic/main/CHANGELOG.md, https://registry.terraform.io/v1/providers/anthropics/anthropic (Registry API JSON, 최신 0.5.1, 2026-12-22 게시)
- 바뀐 것 1: 요약 "0.4.0까지" → "0.5.1(2026-12-22)까지"(영/한).
- 바뀐 것 2: 5단계 주의 상자에 0.5.0(2026-12-21: Google Cloud에서 provider 블록 `betas`가 요청 베타와 함께 전송, 같이 못 쓰는 값은 실패; Admin API 키 삭제 엔드포인트 제거 항목)과 0.5.1(2026-12-22: 목록 데이터 소스가 1,000개에서 멈추던 문제 수정, `for_each`/`count`가 나머지까지 계획할 수 있음, 256 MB 초과 실패, `max_items`) 추가(영/한).
- 확인하고 그대로 둔 것: 베타 상태, 잠금 파일 커밋, 페더레이션 규칙 `oauth_scope`는 API로 `workspace:developer`/`workspace:inference`만, 자격 증명 조회 순서.
