# Claude 모델 라인업 (2026-10-10 기준)

## 핵심 사실
- 현재 모델은 4종: Claude Fable 5.1, Claude Opus 5.5, Claude Sonnet 5.5, Claude Haiku 5.5. 공식 문서는 "잘 모르겠다면 대부분의 워크로드에는 Claude Opus 5.5로 시작하라"고 안내한다. (출처: https://platform.claude.com/docs/en/about-claude/models/overview)
- Fable 5.1은 "까다로운 추론과 장기(long-horizon) 에이전트 작업", 또는 Opus 5.5를 높은 effort로 써도 평가 결과가 부족할 때 쓰라고 안내된다. (출처: 동일)
- 한 줄 설명: Fable 5.1 = 까다로운 추론·장기 에이전트 작업 / Opus 5.5 = 장시간 에이전트형 코딩·지식 업무 / Sonnet 5.5 = 속도와 지능의 최고 조합 / Haiku 5.5 = 분류·추출·라우팅처럼 대량·저지연 작업. (출처: 동일)
- 상대 지연시간: Fable 5.1 느림, Opus 5.5 보통, Sonnet 5.5 빠름, Haiku 5.5 가장 빠름. (출처: 동일)
- API 모델 ID (날짜 없는 고정 스냅샷): `claude-fable-5-1`, `claude-opus-5-5`, `claude-sonnet-5-5`, `claude-haiku-5-5`. Bedrock ID는 `anthropic.` 접두사(예: `anthropic.claude-opus-5-5`). (출처: 동일)
- API 가격(100만 토큰당 입력/출력): Fable 5.1 $10/$50, Opus 5.5 $4/$20, Sonnet 5.5 $2/$10, Haiku 5.5 $0.10부터/$0.50부터. Batch API는 50% 할인. (출처: 동일)
- 컨텍스트 윈도우는 네 모델 모두 1M 토큰, 최대 출력 128K 토큰(동기 Messages API). 신뢰할 수 있는 지식 컷오프는 모두 2026년 6월. (출처: 동일)
- 사고(Thinking): Fable 5.1·Opus 5.5는 Adaptive(항상 켜짐), Sonnet 5.5·Haiku 5.5는 Adaptive. 기본 effort: Fable 5.1 `high`, Opus 5.5 `medium`, Sonnet 5.5 `high`, Haiku 5.5 `medium`. (출처: 동일)
- 퇴역(retirement) 약속: Fable 5.1은 2027-09-01 이전 아님, Opus 5.5는 2027-09-22, Sonnet 5.5는 2027-09-28, Haiku 5.5는 2027-10-07 이전 아님. (출처: 동일)
- 레거시(아직 사용 가능): Fable 5, Opus 5, Opus 4.8/4.7/4.6/4.5, Sonnet 5, Sonnet 4.6, Haiku 4.5. 본문에 Claude Mythos 5.1도 언급되나 현재 모델 표에는 없음. (출처: 동일)
- Claude Code에서 별칭: `default`, `best`, `fable`, `sonnet`, `opus`, `haiku`, `sonnet[1m]`, `opus[1m]`, `opusplan`. `opus/sonnet/haiku`는 Anthropic API에서는 최신 버전으로 풀린다. (출처: https://code.claude.com/docs/en/model-config)
- Claude Code의 `default`는 Pro/Max/Team/Enterprise/Anthropic API에서 Opus 5.5. "Fable 모델은 어떤 플랜·제공자에서도 기본값이 아니며 명시적으로 선택해야 한다." (출처: https://code.claude.com/docs/en/model-config)
- Claude Code effort 단계: Fable·Opus 5.5·Sonnet 5.5·Haiku 5.5는 low/medium/high/xhigh/max. `max`는 수확 체감과 과잉 사고 우려가 있어 사전 테스트 권장. (출처: https://code.claude.com/docs/en/model-config)
- Claude Code 모델 변경: 세션 중 `/model`, 시작 시 `claude --model`, 환경변수 `ANTHROPIC_MODEL`, 설정 파일의 `model` 필드. (출처: 동일)

## 따라하기에 쓸 수 있는 절차
1. 모델 고르기 기본 규칙: 먼저 Opus 5.5로 시작 → 대량·저지연 작업은 Haiku 5.5 → 속도/균형은 Sonnet 5.5 → 어려운 장기 추론은 Fable 5.1. (출처: https://platform.claude.com/docs/en/about-claude/models/overview)
2. Claude Code에서 `/model` 입력 → 선택기에서 Enter(기본값으로 저장) 또는 `s`(이번 세션만). (출처: https://code.claude.com/docs/en/model-config)
3. 시작 시 지정: `claude --model opus` (출처: 동일)

## 확인 못 함 / 주의
- Claude.ai 앱(모델 선택기)에서 각 플랜별로 어떤 모델이 보이는지는 이 파일에서 확인하지 못함(C02/C03 참고).
- Mythos 5.1이 무엇인지(공개 여부 등)는 확인 못 함. 모델 개요 본문에 이름만 등장.
- Haiku 5.5 "Pricing From $0.10"의 "부터" 의미(긴 프롬프트 시 상승 등)는 model-config 문서에서 "100K 토큰 초과 프롬프트는 더 비싸다"고만 확인.

## 출처 목록
- [Models overview](https://platform.claude.com/docs/en/about-claude/models/overview) — 확인일 2026-10-10
- [Claude Code Model configuration](https://code.claude.com/docs/en/model-config) — 확인일 2026-10-10

## 2026-10-11 업데이트 반영
- Sonnet 4.5(`claude-sonnet-4-5-20250929`): 2026-09-30 deprecated, Claude API 퇴역 2026-11-30. 출처: Model deprecations 표, Platform 릴리스 노트(2026-09-30). 직접 열어 확인함. 본문 이전 세대 목록에 반영.
- 출처 추가: https://platform.claude.com/docs/en/release-notes/overview, https://platform.claude.com/docs/en/about-claude/model-deprecations (확인일 2026-10-11)

## 2026-10-12 점검 반영
- Haiku 5.5: 100K 토큰 초과 프롬프트는 토큰당 요금이 더 비싸다고 model-config 문서에서 확인(본문 "부터" 설명 확정). 출처: https://code.claude.com/docs/en/model-config
- Claude Code 최소 버전: model-config 문서는 Fable 5.1 v2.1.257, Opus 5.5 v2.1.280, Sonnet 5.5 v2.1.284, Haiku 5.5 v2.1.293. 고객센터 "Fable models on your plan"은 Fable 5.1 v2.1.255(Fable 5는 v2.1.170). 두 공식 문서의 숫자가 달라 본문에 둘 다 병기.
- 모델 표(가격, ID, 퇴역일), Sonnet 4.5 퇴역(2026-11-30) 변동 없음. Haiku 4.5(`claude-haiku-4-5-20251001`)는 Active, "Not sooner than October 15, 2026".

## 2026-10-19 점검 반영
- 모델 개요·Model deprecations·Claude Code model-config를 다시 읽음. 모델 ID, 가격, 기본 effort, 퇴역 약속, Sonnet 4.5 퇴역(2026-11-30) 변동 없음. Haiku 4.5는 퇴역 'not sooner than 2026-10-15'로 표기됨(본문 미반영). 플랫폼 릴리스 노트 2026-10-15: Opus 5.5 fast mode가 research preview에서 벗어남(본문 미반영).

## 2026-12-07 재확인
- 다시 읽음: claude.com/pricing, Models overview, Model deprecations, Claude Code model-config, Claude Platform release notes, claude.com/changelog(지원 센터 release-notes 주소가 여기로 302 리다이렉트).
- 모델 4종 ID·가격·기본 effort·컨텍스트·퇴역 약속, Fable 5.1 퇴역 약속(2027-09-01), Opus 4.5 퇴역 예정(2027-01-22), model-config의 최소 버전(Fable 5.1 v2.1.257 등) 변동 없음.
- 반영: Sonnet 4.5는 2026-11-30에 Claude API에서 퇴역 완료(과거형으로 수정). changelog 2026-11-24: Free·Pro·Max·Ultra 앱 모델 선택기에서 Sonnet 4.6이 2026-12-08에 빠짐 → 본문 추가, 출처에 Claude changelog 추가.
- 미반영 참고: 플랫폼 릴리스 노트 2026-11-30 Opus 4.8 fast mode 제거(본문이 다루지 않음). Bedrock ID 중 Fable 5.2는 `global.anthropic.claude-fable-5-2`(본문은 Opus 예시만 사용).


## 2026-12-21 점검

- 읽은 URL: https://platform.claude.com/docs/en/about-claude/models/overview, https://platform.claude.com/docs/en/about-claude/model-deprecations, https://platform.claude.com/docs/en/release-notes/overview (12-01~12-18), https://claude.com/pricing (API 섹션), https://code.claude.com/docs/en/model-config, https://support.claude.com/en/articles/8114491, https://support.claude.com/en/articles/17631495, https://claude.com/changelog
- 확인: 4종 모델 ID·가격(Fable 5.2 $8/$40, Opus 5.5 $4/$20, Sonnet 5.5 $2/$10, Haiku 5.5 $0.10~/$0.50~), 1M 컨텍스트·128K 출력·컷오프 2026-06, 퇴역 약속일, Sonnet 4.5 퇴역(2026-11-30)·Opus 4.5 퇴역 예정(2027-01-22) 변동 없음. 새 모델·가격 변경 없음.
- 바꾼 것: Claude Code 문서 인용문이 "Fable models are not the account-type default on any plan or provider"로 바뀌어 인용 갱신, /model로 고르면 저장돼 다음 세션도 그 모델로 시작한다는 점 추가. 날짜 표기 2026-11-16 → 2026-12-21.
- 확인 못 한 것: 없음(Fable 5.1 최소 버전은 도움말 2.1.255 vs model-config 2.1.257로 여전히 다름).

## 2026-12-22 점검 (Opus 5.6·Sonnet 5.6 출시 반영)

- 읽은 URL: https://platform.claude.com/docs/en/about-claude/models/overview, https://platform.claude.com/docs/en/models/opus-5-6/whats-new-opus-5-6, https://platform.claude.com/docs/en/models/sonnet-5-6/whats-new-sonnet-5-6, https://code.claude.com/docs/en/model-config, https://platform.claude.com/docs/en/about-claude/model-deprecations, https://platform.claude.com/docs/en/about-claude/models/migration-guide, https://claude.com/pricing, https://claude.com/changelog/claude-opus-5-6-and-sonnet-5-6, https://claude.com/changelog/choose-claude-duet-model-on-more-plans, https://support.claude.com/en/articles/17631495, https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices
- 확인: 최신 모델 Fable 5.2·Opus 5.6(`claude-opus-5-6`, $4/$20)·Sonnet 5.6(`claude-sonnet-5-6`, $2/$10)·Haiku 5.5. 가격은 5.5와 같음(캐시 읽기 $0.20/$0.10 = 5%). 공식 권장 "start with Claude Opus 5.6". 기본 effort Fable 5.2 high, Opus 5.6·Sonnet 5.6·Haiku 5.5 medium. 사고 항상 켜짐: Fable 5.2·Opus 5.6·Sonnet 5.6. 컷오프 Opus/Sonnet 5.6 2026-10. 퇴역 약속 Opus 5.6·Sonnet 5.6 2027-12-21 이전 아님. Opus 5.6은 30일 데이터 보존 필요(ZDR 대상 예외). Claude Code: v2.1.354 이상, `default`=Opus 5.6(Pro/Max/Ultra/Team/API), Enterprise는 조직이 허용 전까지 Opus 5.5, Foundry는 Sonnet 5.6. Anthropic API 별칭 opus→Opus 5.6, sonnet→Sonnet 5.6. 지원 중단 페이지: Sonnet 4.5 대체 `claude-sonnet-5-6`, Opus 4.5 대체 `claude-opus-5-6` 또는 `claude-opus-5-5`. Duet: Pro·Max·Ultra·(허용 시)Team·Enterprise에서 모델·effort 선택, 고객센터에 기본 모델 이름 없음.
- 바꾼 것(두 언어): C1(모델 표·권장·기본값·effort·컷오프·퇴역 약속·데이터 보존·Duet 줄), C15(모델 선택 표·가격 표·opusplan 별칭), C16(모델 ID·예제 코드 `claude-opus-5-6`/`claude-sonnet-5-6`, 가격 표에 5.6 추가·5.5는 이전, Opus 5.6/Sonnet 5.6 요청 제한 행), C4(최신 모델 목록), C34(Duet 모델 줄), dev/25(대체 모델·퇴역 약속·마이그레이션 가이드 목록, Sonnet 5.6 안내 추가).
- 확인 못 한 것: Sonnet 5.6에서 샘플링 파라미터·prefill·`tool_choice` any/tool 제한이 Sonnet 5.5와 같은지(What's new는 바뀐 점만 나열 — C16에는 "Sonnet 5.5 대비 변경점"으로만 적음). Duet 기본 모델. Claude 앱에서 플랜별 모델 선택기 목록(공식 표 없음).
