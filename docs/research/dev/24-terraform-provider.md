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
