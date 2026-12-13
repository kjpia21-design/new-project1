# 조사 노트 — coding 48: Claude Code 플러그인 찾기·설치·관리

조사일: 2026-12-07 / 조사: N8. 공식 페이지를 기본 옵션 `curl -sSL`로 받아(헤더·UA 변경 없음) `.md` 텍스트로 읽음. 모두 HTTP 200.
명세의 URL `docs/en/plugins`, `docs/en/discover-plugins`, `docs/en/plugin-marketplaces`는 각각 `plugins/overview`, `plugins/install`, `plugins/create-marketplace`로 리디렉트됨(curl `url_effective`로 확인). 본문 sources에는 리디렉트 후 주소를 적음.

## 확인한 공식 URL과 사실
### https://code.claude.com/docs/en/plugins/overview
- 플러그인 = 스킬·에이전트·훅·MCP 서버 등 구성 요소 폴더, 한 단위로 설치·로드. 마켓플레이스 = 플러그인과 받을 위치 목록.
- 구성 요소는 플러그인 없이도 따로 동작. 여러 개를 묶을 때 플러그인 사용.
- 켜 둔 플러그인은 모든 세션에 포함: 스킬·에이전트·명령의 이름과 설명이 매 턴 맥락에 들어감, MCP 서버가 세션마다 실행, 내 권한으로 실행.
### https://code.claude.com/docs/en/plugins/install
- `/plugin install commit-commands@claude-plugins-official`: 세션에서는 바로 설치하지 않고 상세 화면을 엶. `/plugin`은 **Discover** 탭으로 열림.
- 상세: **Will install**, **Last updated**, **Context cost**(공식 마켓플레이스).
- 범위 3가지 문구: "Install for you (user scope)", "Install for all collaborators on this repository (project scope)", "Install for you, in this repo only (local scope)". 파일: `~/.claude/settings.json`, `.claude/settings.json`, `.claude/settings.local.json`.
- 설치 요약 문구: `Plugin is now active.`, `Run /reload-plugins to apply.`, `The plugin couldn't`. 확인: `/commit-commands:commit`, `claude plugin list`.
- 공식 마켓플레이스는 첫 대화형 터미널 세션에서 자동 추가.
- 데스크톱 앱 **Code** 탭: **+** → **Add plugins**. VS Code: `/plugins` → **Manage plugins**. `claude -p`에서는 `/plugin` 불가.
- `/plugin marketplace add` 출처 4종(GitHub owner/repo, git URL, `./` 로컬 경로, https marketplace.json). `--marketplace`로 추가+설치(세션 v2.1.275+, 셸 v2.1.292+).
- **Installed** 탭: Space로 켜기/끄기, Enter 상세 메뉴 **Disable plugin**/**Update now**/**Uninstall**, **Not used recently** 그룹. 셸 `claude plugin disable/enable/uninstall` 예시(`formatter@your-org`).
- 자동 업데이트 기본: 공식 이름 마켓플레이스 켜짐(knowledge-work-plugins, first-party-plugins 제외), 커뮤니티·제3자 꺼짐. **Marketplaces** 탭에서 변경.
- 마켓플레이스 제거 시 거기서 설치한 플러그인 모두 제거.
- `defaultEnabled` false 플러그인은 설치 후 꺼진 상태.
### https://code.claude.com/docs/en/plugins/security
- "A Claude Code plugin you install can execute arbitrary code on your machine with your user privileges."
- 훅·모니터·MCP/LSP 서버 프로세스는 샌드박스 밖에서 전체 사용자 권한. 권한 규칙은 Claude의 도구 호출에만 적용.
- 설치 전 확인 4단계: 마켓플레이스 출처(`claude plugin marketplace list`), 상세 화면, 소스(`hooks/hooks.json`, `.mcp.json`, `bin/`), `claude plugin details`.
- 제거: `claude plugin uninstall`, 열린 세션 재시작, 캐시 `~/.claude/plugins/cache/` 14일 유지.
### https://code.claude.com/docs/en/plugins/cli-reference
- `claude plugin install` 플래그(`--scope`, `--marketplace` 등).
- **주의**: `/plugin install <source>` 행에 "경로·URL·owner/repo를 주면 marketplace not found 오류, 아무것도 설치 안 함"이라고 적혀 있음 → changelog 2.1.337과 상충. 본문에 참조 문서가 아직 갱신 전으로 보인다고 적고 `--marketplace` 대안을 안내.
### https://code.claude.com/docs/en/plugins/org
- 저장소 `.claude/settings.json`에 `extraKnownMarketplaces`·`enabledPlugins`. 마켓플레이스 항목은 workspace trust 수락 후에만 적용. `enabledPlugins`는 설치하지 않음 → 각자 `claude plugin install <name>@<marketplace> --scope project`.
### https://code.claude.com/docs/en/changelog
- 2.1.337 (December 4, 2026): "Added `/plugin install <git address>` in the terminal: type or paste a `git@`, `https://` or `owner/repo` address to install a plugin and use it right away".

## 실행하지 않은 것
- Claude Code 실행, 플러그인 설치, git 주소 설치 동작, 메시지 실제 표시. 모두 문서 내용.

## 확인하지 못한 것
- git 주소 설치(2.1.337)의 상세 동작(범위 선택 여부, 확인 프롬프트 여부, 마켓플레이스 등록 여부): changelog 한 줄 외 공식 설명을 찾지 못함.
- 한국어 UI 메뉴 이름: 공식 문서는 영어 메뉴명만 있음. 본문은 영어 그대로 표기.
- 데스크톱 앱에서 플러그인 끄기·지우기 상세(desktop 문서는 읽지 않음).
- PromptBox의 "훅 파일 읽어 달라" 프롬프트와 "local 범위로 시작" 팁은 우리 조언이며 공식 문구가 아님.

## 재점검 2026-12-14
- 다시 읽음: plugins/overview, plugins/install, plugins/security, plugins/cli-reference, plugins/org, changelog(2.1.337~2.1.346).
- 변경: 2.1.339(2026-12-07)부터 세션에서 `/plugin install <plugin>@<marketplace>`(또는 추천 목록에서 고른 이름)는 확인 단계 없이 바로 사용자 범위로 설치됨. 상세 화면을 열려면 이름만 입력(`/plugin install commit-commands`)하거나 Discover에서 Enter (https://code.claude.com/docs/en/plugins/install). 2단계·요약·빠른 참조 표 수정.
- 변경: 설치 요약이 `Run /reload-plugins to apply.`이면 패널이 닫히고 Claude Code가 다시 불러오기를 대신 실행(프롬프트 캐시를 무효화하면 경고 후 대기, `/reload-plugins --force`). 4단계에 반영.
- 변경: `--marketplace` 한 번에 설치는 v2.1.339 이상에서 git 주소면 확인 없이 사용자 범위 설치, 로컬 경로·호스팅 marketplace.json이면 확인 후 범위 선택. 7단계 반영.
- 변경: git 주소 설치(2.1.337)가 이제 install 문서("Install from a git address")와 cli-reference(`/plugin install <git address>`)에 모두 실림. 저장소에 플러그인 하나면 사용자 범위 설치 후 `/reload-plugins` 실행, 여럿이면 이름 목록. 경로는 여전히 `Marketplace "<name>" not found`. 8단계의 "참조 문서가 아직 갱신되지 않음" 문장 교체.
- 변경 없음: 세 가지 범위 이름과 설정 파일, Will install/Context cost, 보안 문서의 "arbitrary code" 문장과 샌드박스 밖 실행, hooks/hooks.json·.mcp.json·bin/ 검토, 캐시 14일, 자동 업데이트 기본값(공식 켜짐, 그 외 꺼짐), 팀 공유(extraKnownMarketplaces·enabledPlugins, 신뢰 대화상자, 각자 `--scope project` 설치).
- 참고(본문 미반영): 2.1.346(2026-12-11) `claude plugin uninstall`·`/plugin`이 저장된 옵션·비밀이 남았을 수 있을 때 경고.
