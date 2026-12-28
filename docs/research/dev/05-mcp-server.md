# D3-05. MCP 서버 직접 만들어 Claude에 연결하기 (조사 노트)

확인일 2026-10-11. 이 노트의 "직접 실행" 표시는 이 컨테이너에서 실제로 돌려 본 것이다.

## 출처 읽기 상태
- modelcontextprotocol.io 도메인은 WebFetch와 curl 모두 호스트를 찾지 못함(ENOTFOUND). 그래서 build-server, security_best_practices는 이번에 직접 읽지 못했다. 보안 원칙은 docs/research/automation/20-connectors-mcp.md(이전 단계에서 원문 확인)의 요약과, 아래 SDK 저장소·Claude 공식 문서로 대신했다.
- 읽은 것: python-sdk README(raw.githubusercontent.com/modelcontextprotocol/python-sdk/main/README.md), typescript-sdk README와 docs/get-started/first-server.md(main), py.sdk.modelcontextprotocol.io/get-started/ (소개 페이지만, 하위 페이지는 404), code.claude.com/docs/en/mcp (앞 100,000자), support.claude.com 커스텀 커넥터 문서.

## 핵심 사실
### SDK (드리프트 주의)
- Python SDK `mcp`는 현재 v2 계열. `pip install "mcp[cli]"`로 설치하면 2.3.0이 깔림(직접 실행). Python 3.10 이상. 서버 클래스는 `from mcp.server import MCPServer`(예전 튜토리얼의 `FastMCP`가 아님). README 예제: `mcp = MCPServer("Demo")`, `@mcp.tool()`. 출처: python-sdk README.
- `MCPServer.run(transport="stdio"|"sse"|"streamable-http", **kwargs)`. 기본 stdio. streamable-http는 host="127.0.0.1", port=8000, 경로 `/mcp`가 기본(설치된 패키지 시그니처에서 확인, 직접 실행).
- `@mcp.tool(annotations=ToolAnnotations(readOnlyHint=True))`: `from mcp.types import ToolAnnotations`(직접 실행).
- 오류: 예상한 실패는 `from mcp.server.mcpserver.exceptions import ToolError`를 raise하면 메시지가 모델에게 전달(is_error=True). 그 외 예외(ValueError 포함)는 "Error executing tool <이름>"만 전달되고 원문은 서버 로그에만 남는다(패키지 docstring과 직접 실행으로 확인).
- 반환 타입이 `list[dict]`면 structured_content가 `{'result': [...]}`로 나온다(직접 실행).
- 인-메모리 테스트: `from mcp import Client; async with Client(mcp) as c: await c.call_tool(...)` (py.sdk 소개 페이지, 직접 실행).
- 개발 검사: `uv run mcp dev server.py` (MCP Inspector). README 기준, 직접 실행은 안 함.
- TypeScript SDK는 main이 v2: 패키지 `@modelcontextprotocol/server`, `McpServer`, `registerTool(name, {description, inputSchema: z.object(...)}, handler)`, `serveStdio(createServer)` from `@modelcontextprotocol/server/stdio`, zod v4(`zod/v4`). Node 20+, ESM(`type=module`). v1(`@modelcontextprotocol/sdk`)은 v1.x 브랜치에서 유지(릴리스 2026-07-27 이후 최소 6개월 버그·보안 수정). v2는 2026-07-28 MCP 스펙 구현. 출처: typescript-sdk README, first-server.md. 직접 실행: tsx로 stdio 서버를 띄워 initialize와 tools/call 응답 확인(isError 예제 포함).
- stdio 서버는 stdout이 프로토콜 채널이므로 로그는 stderr로(TS first-server.md의 경고: `console.log` 하나가 JSON-RPC 스트림을 깬다). Python 예제도 로그를 stderr로.

### Claude Code 연결 (code.claude.com/docs/en/mcp)
- 원격 HTTP: `claude mcp add --transport http <name> <url>`; 로컬 stdio: `claude mcp add [options] <name> -- <command> [args...]`; `--env KEY=value`; `--header "Authorization: Bearer ..."`. SSE는 deprecated.
- 범위: local(기본, `~/.claude.json`), project(`.mcp.json`, git 공유), user. 우선순위 local > project > user > plugin > claude.ai 커넥터.
- `.mcp.json`에서 `${VAR}`, `${VAR:-default}` 확장 가능(command, args, env, url, headers).
- 관리: `claude mcp list`/`get`/`remove`, 세션에서 `/mcp`. 상태 표시: Connected / Needs authentication / Failed to connect / Pending approval.
- 직접 실행: stdio 서버를 `--scope project`로 추가하면 `.mcp.json`이 생기고 `claude mcp list`가 "Pending approval (run `claude` to approve)"로 표시. local 범위로 추가하면 "Connected". HTTP 서버(`--transport http http://127.0.0.1:8000/mcp`)도 Connected, 서버를 끄면 "Failed to connect — ECONNREFUSED". Claude Code 2.1.296.
- 보안(공식): 서버 신뢰 확인, 외부 콘텐츠를 가져오는 서버는 프롬프트 인젝션 위험. project `.mcp.json` 서버는 대화형에서 승인 질문, 헤드리스(`claude -p`)·Agent SDK·클라우드 세션은 묻지 않고 로드. `headersHelper`는 임의 셸 명령을 실행.
- 출력 한도: 도구 출력 10,000토큰 초과 시 경고, `MAX_MCP_OUTPUT_TOKENS` 기본 25,000, 텍스트 결과 50,000자 초과는 파일로 저장 후 참조, HTTP/SSE 응답 본문 16MB 초과 시 실패. 서버가 도구별로 `_meta["anthropic/maxResultSizeChars"]`로 최대 500,000자까지 올릴 수 있음.
- 도구 이름 규칙은 권한 규칙·훅 매처에서 `mcp__<서버>__<도구>` 형태(플러그인 번들 서버는 `mcp__plugin_<플러그인>_<서버>__<도구>`).

### Claude 앱(claude.ai·Desktop·Cowork) 커스텀 커넥터 (support.claude.com 11175166)
- 커스텀 커넥터 = 원격 MCP 서버. Free/Pro/Max/Team/Enterprise 모두 가능, Free는 1개.
- Pro/Max: Customize > Connectors > + Add > Add custom connector > 이름과 서버 URL > Continue > 인증 확인(Sign in now / Sign in when needed / No sign in) > OAuth client > Request headers(고정 자격 증명) > Add.
- Team/Enterprise: Owner 또는 Primary Owner가 Organization settings > Connectors > Add > Custom > Web에서 추가, 구성원은 Customize > Connectors에서 Connect. Enterprise는 Libraries 관리 권한이 있는 커스텀 역할도 추가 가능.
- 대화에서는 + > Connectors에서 켜고 끔. 수정은 제거 후 다시 추가.
- 인증: OAuth(세 가지 클라이언트 옵션), 고정 헤더 자격 증명, 인증 없음.
- 연결은 사용자 기기가 아니라 Anthropic 클라우드에서 나가므로 서버가 공용 인터넷에서 닿아야 함. 사설망이면 Anthropic IP 대역 허용(platform.claude.com/docs/en/api/ip-addresses). VPN·사설망 뒤 서버는 연결 불가.
- `claude_desktop_config.json`의 로컬 MCP 서버는 Cowork·claude.ai에서 쓸 수 없음. 고급 리서치는 로컬 MCP 서버 도구를 호출할 수 없음.
- 보안(공식): Anthropic이 검증하지 않음, 신뢰하는 서버만, 프롬프트 인젝션, 서버 개발자가 도구 동작을 바꿀 수 있음, "Allow always" 지양, 필요 없는 도구 끄기, 리서치 중에는 승인 없이 도구 호출 가능하므로 쓰기 도구 끄기, 공유 자격 증명이면 모든 사용자가 그 권한을 가짐.
- 콜백 URL 목록, 전송 방식 세부는 문서에 없음. 공식 디렉터리 제출은 다른 절차(claude.com/docs/directory/publish).

## 직접 검증한 코드
- Python 서버(`server.py`, 도구 2개, readOnlyHint, ToolError): py_compile 통과, 인-메모리 Client로 list_tools/call_tool/오류 경로 확인, stdio JSON-RPC initialize 응답 확인, streamable-http로 기동해 Client(URL) 호출 성공.
- TS 서버: tsx 실행, initialize·tools/call 정상.
- 작업 폴더: scratchpad/d3/ (가상환경 v/, server.py, ts/).

## 확인 못 함
- modelcontextprotocol.io 원문(build-server, security_best_practices, 최신 스펙 페이지) 직접 재확인.
- Python SDK의 OAuth 토큰 검증(`auth`/`token_verifier`) 사용법. 생성자 인자로 존재하는 것만 확인.
- Claude 앱에서 실제 커스텀 커넥터 연결 화면(계정 필요).
- 공개 HTTPS 배포 방법(호스팅은 사용자 환경에 따라 다름).

## 2026-10-12 재확인
- modelcontextprotocol.io가 이번에는 `.md` 경로로 읽힘(security_best_practices.md 직접 읽음). 기존 '직접 읽지 못함' 해소. 새로 반영: 토큰은 자기에게 발급된 것만 수락(MUST NOT accept tokens not issued for the server), token passthrough 금지, 스코프 최소화, 로컬 서버는 stdio 또는 인증 토큰/제한된 IPC. 본문 보안 체크리스트에 2행 반영.
- github.com 저장소 페이지는 curl 403(raw README로 대체 확인): Python SDK README는 `from mcp.server import MCPServer`, `uv add "mcp[cli]"`; TS README main은 v2(`@modelcontextprotocol/server`), first-server.md는 Node 20+, zod/v4, serveStdio — 본문과 일치. PyPI mcp 2.3.0(>=3.10) 일치.

## 2026-10-19 재검증
- 변경: Python SDK 요구 버전. python-sdk README(main)와 py.sdk.modelcontextprotocol.io가 "Python 3.11+", pyproject.toml도 `requires-python >=3.11`. (PyPI mcp 2.3.0 메타데이터는 아직 `>=3.10`.) 본문의 "Python 3.10 이상"을 "3.11 이상"으로 수정.
- 확인 유지: MCPServer/`from mcp.server import MCPServer`, TS SDK v2(`@modelcontextprotocol/server`, Node 20+), `claude mcp add` 문법·범위, 커스텀 커넥터 경로(Pro/Max: Customize > Connectors; Team/Enterprise: Organization settings > Connectors), Free 1개 제한, MCP 보안 문서(token passthrough 금지).

## 2026-10-26 재검증
- python-sdk README(raw: `MCPServer`, Python 3.11+; PyPI 최신 mcp 2.3.0, PyPI 메타는 >=3.10이지만 README는 3.11+), typescript-sdk README(main = v2, `@modelcontextprotocol/server`, v1.x 별도 브랜치)와 first-server.md(Node.js 20+, `McpServer`, `registerTool`), code.claude.com/mcp(MAX_MCP_OUTPUT_TOKENS 기본 25,000, 경고 10,000, `Pending approval`, `reset-project-choices`, scope), support 커스텀 커넥터 문서(Customize > Connectors > + Add > Add custom connector, Team/Enterprise는 Organization settings > Connectors > Add > Custom > Web, Free 1개 제한, 연결은 Anthropic 클라우드에서 시작), MCP 보안 모범 사례 페이지 재확인: 본문과 일치. 변경 없음.
- GitHub 웹 페이지는 프록시에서 403이라 raw.githubusercontent.com 로 README/문서 원문을 읽음.


## 재점검 2026-12-14

- 다시 읽은 문서: MCP Python SDK README(Python 3.11 이상, `MCPServer`), PyPI `mcp`(최신 2.3.0, PyPI 메타데이터는 `>=3.10`이지만 README·문서는 3.11 이상이라 본문 유지), npm `@modelcontextprotocol/server`(2.5.0, 2026-12-08, Node 20 이상), TS first-server.md(serveStdio, zod/v4), code.claude.com/docs/en/mcp, 지원센터 커스텀 커넥터 문서, MCP 보안 모범 사례(token passthrough 금지 유지), py.sdk 문서 로드 확인.
- 바뀐 것(영/한 동일), 출처: https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp
  - 요구 사항에 '표준 HTTPS 포트(443)만, 포트 지정 URL 불가' 추가(2026-12-14 기준).
  - Pro/Max 추가 절차: URL 입력 후 Continue → 이름 확인 → 로그인 방식 OAuth / API key / No sign-in 선택(Sign in when needed는 Other options의 점 세 개 메뉴, API 키는 Send as, Add extra header) → Add. 예전 'Sign in now / Sign in when needed / No sign in' 표기 교체. FlowSteps도 같이 수정. 기준일 2026-12-14.
- 확인하고 그대로 둔 것: MCP 출력 한도(경고 10,000토큰, `MAX_MCP_OUTPUT_TOKENS` 기본 25,000, 텍스트 50,000자 초과 시 파일 저장, HTTP/SSE 응답 16 MiB), 범위 3종과 저장 위치, project 범위 승인·`claude -p`는 묻지 않고 로드, `reset-project-choices`, SSE 지원 중단, `remove` 시 OAuth 토큰 삭제, `${VAR:-default}`와 `CLAUDE_PROJECT_DIR`, Team/Enterprise 절차, 편집은 제거 후 재추가, Free 1개.
- ScreenshotPlaceholder officialUrl 2개 모두 200.
- lastVerified 2026-10-26 → 2026-12-14(영/한).
- 다른 카테고리 문제: claude/c07-connectors에도 'Sign in now' 표기가 남아 있음(리드에게 보고).

## 2026-12-21 점검
- 다시 읽은 URL: https://raw.githubusercontent.com/modelcontextprotocol/python-sdk/main/README.md, https://py.sdk.modelcontextprotocol.io/, https://pypi.org/pypi/mcp/json (출처에 https://pypi.org/project/mcp/ 추가), https://raw.githubusercontent.com/modelcontextprotocol/typescript-sdk/main/README.md, .../docs/get-started/first-server.md, https://code.claude.com/docs/en/mcp, https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp, https://modelcontextprotocol.io/docs/tutorials/security/security_best_practices
- 바뀐 것: SDK 버전 안내 상자에 "PyPI 최신 2.4.0, 여전히 Python 3.11 이상(2026-12-21 기준)" 추가(영/한).
- 확인하고 그대로 둔 것: v2 `MCPServer`, TS v2 `@modelcontextprotocol/server`(Node.js 20 이상, ESM), v1은 `v1.x` 브랜치, 커스텀 커넥터 추가 흐름(+ Add > Add custom connector > URL > Continue > Sign-in method OAuth/API key/No sign-in > Add), 공용 자격 증명 경고, 443 포트.
- 확인 못 한 것: 커넥터 화면의 정확한 메뉴 경로("Customize > Connectors")는 도움말 본문이 "connectors page" 링크로만 적어서 문구로는 재확인 못 함. 서버 코드 재실행 안 함.

## 2026-12-28 재점검
- 다시 읽은 URL: https://pypi.org/pypi/mcp/json, https://py.sdk.modelcontextprotocol.io/, raw.githubusercontent.com의 python-sdk·typescript-sdk README와 first-server.md, https://code.claude.com/docs/en/mcp, https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp, https://modelcontextprotocol.io/docs/tutorials/security/security_best_practices
- 바뀐 것 1: PyPI 최신 2.4.0 → 2.4.1(2026-12-23 업로드, Python 3.11 이상 그대로)(영/한).
- 바뀐 것 2: 도움말 문서에 새로 보이는 내용 반영 — OAuth 선택 시 클라이언트 방식 3가지(Claude's OAuth client (CIMD), Automatic registration (DCR), Your own OAuth client; 마지막은 리디렉션 URL `https://claude.ai/api/mcp/auth_callback` 등록), Enterprise는 MCP 터널로 인바운드 포트 없이 연결 가능(HIPAA 대응 조직 불가, 계정 팀에 신청), Enterprise에서는 Manage access to Libraries가 든 사용자 지정 역할도 조직 커넥터 추가 가능(영/한).
- 확인하고 그대로 둔 것: 443 포트만, 사설망·VPN 불가, Free 1개, 편집은 제거 후 재추가, `MCPServer`, Python 3.11 이상.
