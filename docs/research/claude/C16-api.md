# Claude API 시작하기 (키 발급, 첫 호출, SDK, 가격)

## 핵심 사실
- 준비물: Claude Console 계정(platform.claude.com)과 API 키. (출처: https://platform.claude.com/docs/en/get-started)
- API 키는 Console의 Settings -> API keys(https://platform.claude.com/settings/keys)에서 만든다. Create key -> 이름, 만료, Linked account(본인 또는 서비스 계정), 필요 시 워크스페이스 지정. 키는 `sk-ant-`로 시작하며 생성 시 한 번만 전체가 보인다. 잃어버리면 새로 만들어야 한다. (출처: https://platform.claude.com/docs/en/get-api-key)
- 키 종류: 개인(personal) 키(본인 계정 기준, 조직을 떠나면 무효), 서비스 계정 키(CI·프로덕션·에이전트용, 공유 용도 권장), 워크스페이스 키(레거시). (출처: 동일)
- 환경변수 `ANTHROPIC_API_KEY`를 SDK가 자동으로 읽는다. 직접 HTTP 호출 시 `x-api-key` 헤더를 사용, `anthropic-version: 2023-06-01` 헤더 필요. (출처: https://platform.claude.com/docs/en/get-api-key , get-started)
- Claude Pro/Max 구독에는 Console API 사용이 포함되지 않으며 별도 청구된다(Pro 플랜 문서). (출처: https://support.claude.com/en/articles/8325606-what-is-the-pro-plan)
- 공식 SDK: Python(`pip install anthropic`), TypeScript(`npm install @anthropic-ai/sdk`), C#(`dotnet add package Anthropic`), Go(`go get github.com/anthropics/anthropic-sdk-go`), Java, PHP(`composer require anthropic-ai/sdk`), Ruby(`bundle add anthropic`). 그리고 CLI `ant`(`brew install anthropics/tap/ant`, `ant auth login`). (출처: https://platform.claude.com/docs/en/get-started)
- 가격(100만 토큰당 입력/출력): Fable 5.1 $10/$50, Opus 5.5 $4/$20, Sonnet 5.5 $2/$10, Haiku 5.5 $0.10부터/$0.50부터. Batch API 50% 할인, 프롬프트 캐시 읽기는 기본 입력가의 10%(Fable 5.1은 2.5%, Opus 5.5·Sonnet 5.5는 5%). 상세는 https://platform.claude.com/docs/en/about-claude/pricing . (출처: https://platform.claude.com/docs/en/about-claude/models/overview)
- 모델 ID는 `claude-opus-5-5`, `claude-sonnet-5-5`, `claude-haiku-5-5`, `claude-fable-5-1`. (출처: 동일)

## 따라하기에 쓸 수 있는 절차
1. https://platform.claude.com 에서 가입/로그인 -> Settings -> API keys -> Create key -> 키를 안전하게 저장. (출처: https://platform.claude.com/docs/en/get-api-key)
2. 환경변수 설정:
   ```bash
   export ANTHROPIC_API_KEY="your-api-key-here"
   ```
   (출처: https://platform.claude.com/docs/en/get-started)
3. curl 첫 호출 (공식 예시 그대로):
   ```bash
   curl https://api.anthropic.com/v1/messages \
     -H "content-type: application/json" \
     -H "x-api-key: $ANTHROPIC_API_KEY" \
     -H "anthropic-version: 2023-06-01" \
     -d '{
       "model": "claude-opus-5-5",
       "max_tokens": 1000,
       "messages": [
         {"role": "user", "content": "What should I search for to find the latest developments in renewable energy?"}
       ]
     }'
   ```
   (출처: 동일)
4. Python 첫 호출 (공식 예시 그대로):
   ```bash
   mkdir claude-quickstart && cd claude-quickstart
   python3 -m venv .venv && source .venv/bin/activate
   pip install anthropic
   ```
   `quickstart.py`:
   ```python
   import anthropic

   client = anthropic.Anthropic()

   message = client.messages.create(
       model="claude-opus-5-5",
       max_tokens=1000,
       messages=[
           {
               "role": "user",
               "content": "What should I search for to find the latest developments in renewable energy?",
           }
       ],
   )

   for block in message.content:
       if block.type == "text":
           print(block.text)
   ```
   `python quickstart.py`로 실행. (출처: 동일)
5. 응답 JSON은 `content` 배열(type text), `stop_reason`, `usage`(input_tokens/output_tokens)를 포함. (출처: 동일)
6. 시스템 프롬프트는 최상위 `"system"` 필드로 전달. (출처: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)

## 확인 못 함 / 주의
- 최초 결제 수단·크레딧 충전(Console billing) 절차는 직접 확인하지 못함.
- 요금(pricing) 페이지 본문, 속도 제한(rate limit) 티어 수치는 읽지 않음.
- 공식 예시의 모델은 `claude-opus-5-5`. 비용을 줄이려면 `claude-sonnet-5-5` 또는 `claude-haiku-5-5`로 교체 가능(ID는 모델 개요 문서 기준).

## 출처 목록
- [Get started with Claude (API)](https://platform.claude.com/docs/en/get-started) — 확인일 2026-10-10
- [Get your Claude API key](https://platform.claude.com/docs/en/get-api-key) — 확인일 2026-10-10
- [Models overview](https://platform.claude.com/docs/en/about-claude/models/overview) — 확인일 2026-10-10
- [What is the Pro plan?](https://support.claude.com/en/articles/8325606-what-is-the-pro-plan) — 확인일 2026-10-10


## 6단계 재점검 (2026-10-10)
- Rate limits 문서: 티어 Start/Build/Scale/Custom, 월 지출 상한 $500/$1,000/$200,000, Start 티어 Sonnet 5.5 RPM 1,000·ITPM 2,000,000·OTPM 400,000. 결제 수단 등록·충전 화면 절차는 여전히 미확인.

## 2026-10-11 업데이트 반영
Platform 릴리스 노트를 직접 열어 확인한 항목(https://platform.claude.com/docs/en/release-notes/overview):
- Opus 5.5(09-22): thinking 끄기/enabled 400, `tool_choice` any/tool 400.
- Fable 5.1·Mythos 5.1(09-01): `tool_choice` any/tool 400, Fable 5처럼 30일 보관 필요, ZDR 불가(Anthropic 명시 허용 시 예외).
- Haiku 5.5(10-07): `budget_tokens`, temperature/top_p/top_k, prefill이 400 가능. 적응형 사고 기본.
- Workbench → Playground(08-18). Python SDK v1.0(08-20): Python 3.10+, httpx2, Text Completions·Messages의 샘플링 파라미터 제거.
- Files API·Agent Skills GA(08-19), 베타 헤더 불필요. 컴퓨터 툴셋 GA·브라우저 툴셋(08-19), SDK 클래스(10-07, 베타). 온디맨드 compaction(09-14, 베타). Managed Agents 동적 워크플로(10-09, 베타). Models API capabilities(10-01~06).
- 출처 추가: 릴리스 노트, Model deprecations.
- 미확인: Fable 5.1의 thinking 제약(릴리스 노트에 언급 없어 본문에 쓰지 않음). 각 기능의 상세 문서 본문은 열지 않음.

## 2026-10-19 점검 반영
- 모델 개요, rate limits, get-started, get-api-key, API 결제 도움말을 다시 읽음. 티어별 월 지출 상한(Start 500/Build 1,000/Scale 200,000 USD), Start 티어 Sonnet 5.5 한도, Create key 절차 변동 없음. 결제 도움말: 크레딧은 구매일로부터 1년 뒤 만료(연장 불가), 환불 불가, 최소/최대 구매 금액은 문서에 없음 -> 본문 반영.

## 2026-10-26 점검 반영
- 모델 개요·Model deprecations·get-started·get-api-key·rate-limits 재확인: 모델 ID/가격/1M 컨텍스트, Sonnet 4.5 폐기 예고(2026-11-30 퇴역, 대체 claude-sonnet-5-5), Opus 4.1·Opus 4·Sonnet 4 퇴역, 티어 Start/Build/Scale/Custom과 월 상한 $500/$1,000/$200,000, Start 티어 Sonnet 5.5 RPM 1,000/ITPM 2,000,000/OTPM 400,000, API 키 생성 경로(platform.claude.com/settings/keys, 키는 한 번만 표시) 변동 없음. 참고: 개인/서비스 계정/워크스페이스 키 유형은 이미 본문에 반영되어 있음.
- 신규: API 버전 `2026-10-21`(2026-10-21 릴리스, 플랫폼 릴리스 노트·migration-2026-10-21). 새 SDK 메이저(Python 2.0.0, TS 1.0.0, C# 13.0.0, Go 2.0.0 `/v2`, Java 3.0.0, PHP 1.0.0, Ruby 2.0.0)와 ant CLI 2.0.0이 기본으로 2026-10-21을 보냄. 샘플링 파라미터(temperature/top_p/top_k)는 이 버전에서 400, assistant 메시지의 document 블록·user 메시지의 text citations도 400. SDK는 키를 `Authorization: Bearer`로 전송(API는 두 헤더 모두 수용). 본문에 반영(빠른 참조표, 문제 해결). 기존 "Python SDK v1.0(2026-08-20)" 서술은 이번에 원문으로 재확인하지 못해 유지하되 최신 상태를 앞에 붙임.
- 기타 신규(본문 미반영): Sonnet 5.5 캐시 읽기 가격 $0.20 → $0.10/MTok(2026-10-07 릴리스 노트; 개요 페이지는 기본가의 5%로 표기), Opus 5.5 fast mode가 research preview를 벗어남(2026-10-15), Claude Tag API 베타.

## 2026-12-07 재확인
- 다시 읽음: Get started, Get your Claude API key, Rate limits, Models overview, Model deprecations, Platform release notes, 결제 도움말(8977456), claude.com/pricing.
- 반영: API 키 생성 위치가 Console의 API keys 페이지(platform.claude.com/keys/api-keys)로 안내됨(예전 Settings > API keys, /settings/keys). 대화상자에 "Somewhere else"/"Continue with an API key" 선택이 먼저 나올 수 있고, Expires는 나중에 변경 불가, Scope(워크스페이스 또는 Organization) 선택 → 본문·FlowSteps·캡션 수정.
- 변동 없음: anthropic-version 2026-10-21, 모델 ID·가격, 티어·월 지출 한도($500/$1,000/$200,000), Sonnet 5.5 Start 티어 한도, 크레딧 1년 만료·환불 불가.
- 참고: quickstart는 이제 `ant auth login`(CLI 로그인)을 로컬 개발 권장 방식으로 먼저 소개함(본문 미반영, 다음 개편 시 검토).


## 2026-12-21 점검

- 읽은 URL: https://platform.claude.com/docs/en/get-started, https://platform.claude.com/docs/en/get-api-key, https://platform.claude.com/docs/en/api/rate-limits, https://support.claude.com/en/articles/8977456, /8325606, https://platform.claude.com/docs/en/about-claude/models/overview, https://platform.claude.com/docs/en/release-notes/overview, https://platform.claude.com/docs/en/about-claude/model-deprecations, https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices, https://claude.com/pricing
- 바꾼 것: Create key 대화상자에서 "Continue with an API key" 선택지가 문서에서 사라지고 "Somewhere else"만 남음 → 갱신. Linked account에 "(you)" 표시와 "Not linked"(예전 워크스페이스 키, 새 연동에 쓰지 말 것) 추가. 크레딧 구매 위치 Settings > Billing → Billing 페이지(platform.claude.com/spending/billing). 날짜 표기 2026-12-21.
- 변동 없음: anthropic-version 2026-10-21, 티어 상한(Start $500/Build $1,000/Scale $200,000), Start 티어 Sonnet 5.5 4,000 RPM·2M ITPM·400K OTPM, 크레딧 1년 만료·환불 불가.

## 2026-12-22 점검 (Opus 5.6·Sonnet 5.6)

- 읽은 URL: https://platform.claude.com/docs/en/get-started (예제 모델이 `claude-opus-5-6`로 바뀜), https://platform.claude.com/docs/en/models/opus-5-6/whats-new-opus-5-6, https://platform.claude.com/docs/en/models/sonnet-5-6/whats-new-sonnet-5-6, https://platform.claude.com/docs/en/about-claude/models/overview, https://claude.com/pricing
- 바꾼 것: 예제 모델 ID를 `claude-opus-5-6`·`claude-sonnet-5-6`로, 가격 표에 5.6 추가(5.5는 "이전"), 캐시 읽기 5% 대상에 5.6 추가, 요청 제한 표에 Opus 5.6(Opus 5.5와 같은 thinking·effort·tool choice 설정 + 30일 보존 400, 이전 턴 수정 400, 비표준 스키마 키워드 400, `schema_enforcement_failed`)과 Sonnet 5.6(`between_tools` 400, 기본 effort medium 등) 행 추가.
- 확인 못 한 것: Sonnet 5.6의 샘플링·prefill·tool_choice 제한 여부(What's new에 변경으로 나오지 않음).

## 2026-12-28 재점검

- Rate limits 문서: Start 티어 "Claude Sonnet 5.6 and Claude Sonnet 5.5"가 한 줄(4,000 RPM / 2,000,000 ITPM / 400,000 OTPM)을 공유. Opus 5.6·5.5도 같은 수치로 한 줄 공유. 월 지출 상한 Start $500·Build $1,000·Scale $200,000, Evaluation 티어 그대로. C16 예시 문장을 5.6 기준으로 고침.
- 모델 개요·가격·deprecations·quickstart(`anthropic-version: 2026-10-21`, `claude-opus-5-6`)·Get API key 절차·결제 도움말(8977456)·Pro 도움말(8325606)·Opus 5.6/Sonnet 5.6 What's new 모두 C16과 일치.
- 릴리스 노트 12-22: Resumable Messages 베타(`resumption-2026-10-08`), Claude Tag API 자격 증명·도메인 관리 베타. 12-21: thinking titles 베타(`thinking-display-titles-2026-12-01`), Google Cloud 두 플랫폼에서 Opus 5.6 fast mode. C16 본문 대상 아님(뉴스용).
