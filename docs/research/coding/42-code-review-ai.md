# 조사 노트 — coding 42: 병합 전에 AI로 코드 리뷰하기

조사일: 2026-11-02 / 조사: W4. 공식 페이지를 기본 옵션 `curl -sS -L`로 한 페이지씩 받아(헤더·UA 변경 없음) 텍스트로 변환해 읽음. 모두 HTTP 200.

## 확인한 공식 URL과 사실
### https://code.claude.com/docs/en/code-review (관리형 Code Review)
- Team·Enterprise 플랜, GitHub 저장소(GitHub Enterprise Server·ghe.com 포함). Zero Data Retention·HIPAA 구성 조직은 불가, Anthropic BAA 대상 아님, CMEK 조직은 아직 불가.
- "AI로 리뷰하며 버그·취약점을 놓칠 수 있고, 지적이 없다고 오류 없음·안전함을 뜻하지 않음". 리뷰는 PR을 승인하거나 막지 않음.
- 4단계 Find/Verify/Rank/Post. 인라인 댓글(심각도 순) + 요약 + "Claude Code Review" 체크 실행(실패로 끝나지 않음).
- 레벨 Quick/Standard(기본)/Deep. 저장소별 실행 시점: PR 열 때 한 번, 푸시마다, 요청 시에만. 쓰기 권한자는 `@claude review` 댓글로 시작.
- Anthropic 인프라에서 실행, 저장소 접근은 읽기 전용, 커밋 푸시 없음, 코드를 빌드·실행하지 않음. `REVIEW.md`는 기준/기본 브랜치에서만 읽음. 초안·포크 PR 제외.
- 방법 비교 표(Code Review, /code-review, Ultrareview, 내 CI, 직접 만든 리뷰어).
### https://code.claude.com/docs/en/code-review-local (/code-review)
- 모든 플랜, 내 세션에서 실행(사용량·API 요금에 포함). `/review`는 별칭(v2.1.223 이전은 별개 명령).
- 대상 지정 표(PR 번호, 브랜치 비교, 커밋 범위, 경로). 기본 대상: 업스트림 앞선 커밋 + 커밋 안 한 변경, 업스트림 없으면 main 또는 이전 커밋.
- `--fix`(권한 모드를 거쳐 작업 폴더에 적용), `--comment`(GitHub PR 인라인 댓글 / GitLab MR 노트 하나). 백그라운드 리뷰의 --fix 수정은 체크포인트 밖이라 /rewind가 일부만 복원 -> git 사용. `CLAUDE.md`는 따르고 `REVIEW.md`는 읽지 않음.
- `--max-findings`(v2.1.288 이상), `--post`(v2.1.227 이상)는 본문에서 다루지 않음. 페이지의 effort 수준 설명도 일부만 읽음.
### https://code.claude.com/docs/en/github-actions (GitHub Actions)
- `/install-github-app`(github.com만, 저장소 관리자 권한, gh CLI 필요), 수동 설정(앱 설치, ANTHROPIC_API_KEY 또는 CLAUDE_CODE_OAUTH_TOKEN, examples/claude.yml).
- 리뷰 워크플로 예제: `anthropics/claude-code-action@v1`, `code-review@claude-plugins-official` 플러그인, 프롬프트 `/code-review:code-review --comment ...`, `claude_args`의 `--allowedTools "mcp__github_inline_comment__create_inline_comment"` 유지. `--comment` 없으면 로그에만 남음. 공개 저장소의 포크 PR에는 비밀 값 미제공.
- 자격 증명은 GitHub Secrets, 필요한 권한만, 병합 전 변경 검토. 비용은 GitHub Actions 분 + API 토큰.
### https://docs.github.com/en/copilot/using-github-copilot/code-review/using-copilot-code-review (Copilot 코드 리뷰)
- PR의 Reviewers에서 Copilot 옆 Request. 보통 30초 이내. 심각도 High/Medium/Low. 기본은 "Comment" 리뷰(필수 승인에 불포함), 승인은 기본 꺼짐이며 기업·조직·저장소 수준에서 설정.
- 수정 제안 적용, Fix with Copilot(Copilot 코드 리뷰 + 클라우드 에이전트 필요). 자동 리뷰 시 "Review new pushes"를 켜지 않으면 새 푸시 재리뷰 안 함, 해결한 댓글을 반복할 수 있음. Copilot 댓글에 단 내 댓글은 Copilot이 보지 못함.
- 노력 수준 Lite/Balanced/Max와 리뷰당 대략 평균 비용(약 $0.25 / $1.50 / $10, 페이지 기준 대략치라 본문에는 숫자를 쓰지 않음).
- 지침: `.github/copilot-instructions.md`, `AGENTS.md`, `.github/instructions/**/*.instructions.md`, CLAUDE.md·GEMINI.md·REVIEW.md도 읽음. head 브랜치의 지침 사용. 에이전트 스킬·MCP 사용 가능, 환경은 `copilot-setup-steps.yml`/`copilot-code-review.yml`.
- VS Code: 선택 영역 리뷰, 커밋 안 한 변경 리뷰.

## 로컬 시험
- 실행하지 않음. `/code-review`, 워크플로 설정, Copilot 리뷰 요청 모두 하지 않았고 본문에 명시.

## 확인하지 못한 것
- Copilot 코드 리뷰가 어떤 Copilot 플랜(Free/Pro/Business 등)에 포함되는지(이 페이지 본문에서 확인되지 않음), Copilot의 데이터 보관·전송 상세.
- Code Review 비용·월 지출 한도(code-review-costs 페이지), 설정(code-review-setup), REVIEW.md 작성 상세(code-review-customize)는 읽지 않음. REVIEW.md 예시는 학습용 예시이며 공식 예시가 아님.
- Ultrareview, GitLab CI/CD, 클라우드 제공업체(Bedrock 등) 경로는 다루지 않음.
- 명령의 실제 출력 모양, 문서와 최신 Claude Code 버전의 일치.

## 2026-12-07 재확인
- Claude Code changelog 최신 2.1.337(2026-12-04)까지 확인(2.1.326~2.1.337 Added/Changed 읽음).
- 다시 읽음: code-review, code-review-local, github-actions, Copilot code review, Copilot plans.
- 로컬 `/code-review` 문서는 여전히 "It doesn't read REVIEW.md" (changelog 2.1.333·2.1.334와 불일치 계속). 본문 확인일만 2026-12-07로 갱신.
- 바뀐 것: Copilot 코드 리뷰 포함 플랜 확인(미확인 해소) - Student·Pro·Pro+·Max·Business·Enterprise·Copilot access, Free는 VS Code "Review selection"만. 근거: https://docs.github.com/en/copilot/get-started/plans (기능 표)
- 바뀐 것: Copilot 리뷰 노력 수준에 Adaptive(공개 프리뷰, Lite/Balanced/Max 중 자동 선택, 상한 준수) 추가, 기본값 Balanced 명시. 근거: https://docs.github.com/en/copilot/using-github-copilot/code-review/using-copilot-code-review
- 그대로: Team·Enterprise, GHES·ghe.com, ZDR·HIPAA·CMEK 제외, Quick/Standard/Deep, `@claude review`, 체크 런 이름, REVIEW.md는 기준/기본 브랜치, Copilot 30초 미만·High/Medium/Low·head 브랜치 지침.

## 2026-12-21 점검
- 읽은 URL: code.claude.com/docs/en/code-review-local, code-review, github-actions, changelog(2.1.347~2.1.353), https://docs.github.com/en/copilot/using-github-copilot/code-review/using-copilot-code-review, https://docs.github.com/en/copilot/get-started/plans
- 바뀐 것: 대상 없이 `/code-review`를 실행할 때 비교 기준을 "업스트림(없으면 main 또는 이전 커밋)" → "`origin` 기본 브랜치보다 앞선 커밋 + 추적 파일의 미커밋 변경. Graphite·git-town 스택은 v2.1.347 이상에서 부모 브랜치, Opus 5의 medium·high effort는 업스트림"으로 고침(code-review-local).
- 바뀐 것: Fable·Opus 5.5 이상에서 effort가 max보다 낮으면 pre-existing 버그와 nit를 기본으로 숨기고(보안·REVIEW.md 위반은 표시), `--include-nits --include-pre-existing`(v2.1.339 이상)으로 보이게 한다는 문장 추가(code-review-local).
- 바뀐 것: 관리형 Code Review가 2.1.353(2026-12-18)부터 컴파일러·타입 검사기가 잡을 오류를 찾지 않는다는 changelog 문장 추가.
- 바뀐 것: Copilot Adaptive 리뷰 effort의 "(공개 프리뷰)" 표기 삭제 — 문서에 preview 표시가 없어짐(정식 출시 여부는 단정하지 않고 "표시가 빠졌다"로만 적음). 기준일 2026-12-21.
- 그대로: `/review` 별칭, 대상 표, `--fix`·`--comment`, 백그라운드 리뷰의 `--fix`는 체크포인트 밖, REVIEW.md v2.1.333·v2.1.334, 관리형 Code Review(Team·Enterprise, Quick/Standard/Deep, 체크 런 "Claude Code Review", ZDR·HIPAA 불가, 읽기 전용), GitHub Actions 예시, Copilot(30초 미만, High/Medium/Low, Comment 리뷰 기본, Lite/Balanced/Max 기본 Balanced, AGENTS.md·CLAUDE.md·GEMINI.md·REVIEW.md, head 브랜치, Free는 Review selection만).
- 참고(본문 미반영): 2.1.352 `/code-review --stack`(code-review-local 문서에는 아직 없음), 2.1.347 결과에서 "Important" 라벨 삭제(문서 심각도 표에는 아직 Important 있음) — 문서와 changelog가 엇갈려 본문에 넣지 않음.

## 2026-12-28 재점검
- 바뀐 것: 관리형 Code Review를 켜는 사람이 "Owner" → "Owner 또는 Claude Ship 관리자"(code-review 문서). 요약·비교표·4단계 세 곳 수정.
- 바뀐 것: "비용 페이지는 읽지 못함" → code-review-costs를 읽고 반영. 토큰 사용량만큼 추가 사용량(usage credits)으로 조직에 청구(플랜 포함 사용량과 별도), 관리자가 claude.ai/admin-settings/usage에서 정하기 전까지 Code Review 월 지출 한도 없음(조직 전체 적용), 한도·잔액 소진 시 리뷰를 건너뛰고 PR에 댓글. changelog 2.1.354(2026-12-21)의 저장소별 월 지출 한도(선택) 추가. sources에 Code Review costs and usage 추가. 출처 https://code.claude.com/docs/en/code-review-costs , https://code.claude.com/docs/en/changelog
- 그대로: `/code-review` 기본 비교 대상, Graphite·git-town(v2.1.347), Opus 5 medium/high는 upstream, Fable·Opus 5.5 이상 max 미만에서 nit·pre-existing 숨김, `--include-nits --include-pre-existing`(v2.1.339), REVIEW.md v2.1.333·v2.1.334, GitHub Actions 예시 YAML, Copilot 리뷰(30초 미만, High/Medium/Low, Fix with Copilot 조건, Lite/Balanced/Max 기본 Balanced, Adaptive, 지시 파일, head 브랜치).
- 참고: changelog 2.1.354는 `/code-review --base <branch>`가 자기 변경 대신 그 브랜치를 리뷰하던 회귀(2.1.349)를 고침 — 본문은 `--base`를 다루지 않아 미반영.
