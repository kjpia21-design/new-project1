# dev/22 Admin API 조사 노트 (2026-11-06, E6)

## 읽은 공식 페이지 (curl 기본 옵션, .md 형식)
- https://platform.claude.com/docs/en/manage-claude/admin-api — 자격 증명 3종(Admin 키 sk-ant-admin..., org:admin OAuth 베어러, 워크스페이스에 안 묶인 개인/서비스 계정 키), 개인 계정 불가, 리소스(구성원·초대·워크스페이스·워크스페이스 구성원·API 키), 조직 역할 5종, anthropic-version 2026-10-21 예제, API 키 생성 불가(조회·이름·상태만), admin 구성원 삭제 불가, 초대 21일 만료, 모범 사례.
- https://platform.claude.com/docs/en/manage-claude/admin-api-keys — Console 키: admin 역할만 생성, 범위 선택 없음(전체 접근), 비밀 값 1회 표시; Enterprise 키: claude.ai에서 생성, sk-ant-api01-, 범위 표, 범위는 생성 시 고정, 범위 초과 시 403.
- https://platform.claude.com/docs/en/manage-claude/workspaces — Default Workspace, 최대 100개, 워크스페이스 역할·상속, 키 삭제 시 동작, 생성/목록 curl.
- https://platform.claude.com/docs/en/manage-claude/user-management — 로그아웃 엔드포인트(베타, anthropic-beta: admin-user-sign-out-2026-10-08, write:members, primary owner 불가, API 키는 유지).

## 확인하지 못한 것
- 개별 엔드포인트 API 레퍼런스(platform.claude.com/docs/en/api/organization/...)는 열지 않음: 매개변수·응답 필드 전체.
- `status`만 보내는 키 수정 요청이 허용되는지(공식 예제는 status+name).
- Python SDK `client.organization.*`는 문서 예제 그대로 썼으나 실제 설치본으로 실행하지 않음(문법 검사만).
- `administration-api.md` URL은 404(올바른 주소는 admin-api). Workload Identity Federation(wif-admin-api) 페이지는 읽지 않음.
- 실제 Admin 키가 없어 어떤 API도 호출하지 않음. 가격·한도 수치는 쓰지 않음.

## 2026-12-07 재확인
- 다시 읽은 페이지: admin-api, admin-api-keys, workspaces, user-management.
- 변경 1: 워크스페이스 기본 한도 100개 → **1,000개**(보관·기본 워크스페이스 제외, 한도 시 400 `Workspace limit reached`).
- 변경 2: Admin keys 페이지 경로 `platform.claude.com/keys/admin-keys`.
- 변경 3: Console Admin 키는 `x-api-key` 또는 `authorization: Bearer`로 보낼 수 있음. `org:admin` OAuth 토큰은 "admin 역할이 있어야" 받음(기존 "admin, owner, primary owner" 수정).
- 변경 4: Enterprise 조직에 해당하는 Admin API 페이지 엔드포인트는 구성원·초대·**조직 정보**.
- 변경 5: 2026-12-03 Terraform provider(베타) 실전 팁 한 줄 추가. sign_out 베타 헤더 `admin-user-sign-out-2026-10-08` 일치. lastVerified 2026-12-07.


## 재점검 2026-12-14

- 다시 읽은 문서: admin-api, admin-api-keys, user-management, workspaces, release notes.
- 바뀐 것(영/한 동일):
  - 요약: Admin API는 개인 계정뿐 아니라 claude.ai Team 플랜 조직에서도 쓸 수 없음(admin-api 페이지 Tip).
  - Enterprise 키 단락에 추가: 2026-12-08 Centralized Management 베타 종료, 등록된 상위 조직(Claude Enterprise 조직 포함)은 admin.claude.com API keys 페이지에서 소속 조직 전체용 키 생성, 기존 키 접근 유지(2026-12-14 기준). 출처: https://platform.claude.com/docs/en/manage-claude/admin-api-keys#keys-under-centralized-management
  - 실전 팁 추가: 2026-12-09부터 Console Admin 키로 IP 허용 목록 조회·교체(베타). 출처: admin-api-keys, 릴리스 노트. 출처 목록에 릴리스 노트 추가.
- 확인하고 그대로 둔 것: Console Admin 키 접두사 `sk-ant-admin01-`·범위 없음·admin 역할만 생성, `org:admin` 토큰만 서비스 계정·페더레이션, Enterprise 키 `sk-ant-api01-`·범위 선택, 로그아웃 엔드포인트 베타 헤더 `admin-user-sign-out-2026-10-08`·`write:members`, 워크스페이스 `wrkspc_`·기본 워크스페이스 이름 변경·보관·삭제 불가·조직당 1,000개.
- lastVerified 2026-12-14(영/한).
- 새 소식(본문 미반영): 2026-12-10 프로젝트 태그 Admin API(베타, Enterprise), 2026-12-09 Console API 키(Admin 키 포함)는 텔레메트리 대상(telemetry destinations) 조회·테스트만 가능(변경은 Console, `ant` admin 로그인, 서비스 계정 `org:admin` 토큰).
- 확인 못 한 것: IP allowlist API 페이지 본문은 열지 않음(존재와 베타 여부만 admin-api·admin-api-keys에서 확인).
