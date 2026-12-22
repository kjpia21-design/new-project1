# dev/17 extended thinking research note (2026-11-02)

Each page opened one at a time with plain `curl -sS -o <file> <url>.md` (default options, no header changes). All returned HTTP 200.

## Official URLs opened
- https://platform.claude.com/docs/en/build-with-claude/extended-thinking
- https://platform.claude.com/docs/en/build-with-claude/thinking
- https://platform.claude.com/docs/en/build-with-claude/thinking-steering-and-cost
- https://platform.claude.com/docs/en/build-with-claude/effort

## Facts confirmed
- extended-thinking page: "Extended thinking is a legacy feature." `thinking.type: "enabled"` + `budget_tokens` is deprecated; Claude 4.7 and later reject it with 400. Recommended: adaptive thinking. Manual rules: budget min 1,024, less than `max_tokens` (exception: interleaved thinking), target not strict cap, no `max_tokens: 0` pre-warming; start ~1,024 for simple and 16,000+ for complex; batch for budgets above 32k. Changing `budget_tokens` invalidates cache breakpoints. Migration: drop `budget_tokens`, `thinking: {type: adaptive}`, `output_config.effort`; behavioral change (adaptive may skip thinking). Managed Agents: not available for extended thinking; uses adaptive on newer models.
- thinking page: per-model table (Opus 5.5/Sonnet 5.5/Haiku 5.5: no field = adaptive, `enabled` = 400; `disabled` = 400 on Opus 5.5, 400 on Sonnet 5.5 (use `between_tools`, effort high or below), off at effort high or below on Haiku 5.5; Opus 4.8/4.7 off by default; 4.6 models `enabled` deprecated; 4.5 models `adaptive` = 400). Claude 5 and later: thinking on by default, `display` default `omitted`. `display` values summarized/omitted/updates (beta, header `thinking-display-updates-2026-08-18`). Billing same regardless of display. Thinking text is a summary from a different model. Streaming events thinking_delta/signature_delta; omitted sends empty thinking_delta then signature. Tool use: pass thinking blocks back unmodified, keep redacted_thinking; toggling mid-turn silently disables thinking; forced tool_choice rejected on Opus 5.5, Sonnet 5.5, Fable 5.1, Mythos 5.1. Sampling params 400 on listed new models; from API version 2026-10-21 on all models. Prefill rejected on 4.6+. Max output 128K (5.5 models) / 64K (4.5 models). SDK requires streaming when max_tokens > 21,333 (client-side). `reasoning_extraction` refusal on some models. Caching: config/effort changes invalidate; 1-hour cache suggested.
- steering page: adaptive thinking is per-request; effort levels table (low..max); defaults medium on Opus 5.5 and Haiku 5.5; `max_tokens` hard cap vs effort soft; fixes for `stop_reason: max_tokens`; prompt-based steering is wording-sensitive and unreliable on Sonnet 5.5/Haiku 5.5; pricing: thinking billed as output, `usage.output_tokens_details.thinking_tokens` (sample 348 / 312), breakdown only on final `message_delta` when streaming.
- effort page: `output_config.effort`; level descriptions; defaults; effort affects all tokens (text, tool calls, thinking); per-message effort beta keeps cache; top-level change invalidates cache; Opus 4.5 composes effort with budget_tokens.

## Not confirmed
- Prices for thinking/output tokens (pricing page not opened; no price table in the tutorial).
- Models API `capabilities.thinking.types` details, thinking-troubleshooting page, API version 2026-10-21 migration page, `updates` display beta details.
- That the batch page lists extended thinking as batchable (only repeated from the earlier dev/16 research note; not reopened).
- Any real API behavior: no API key and no `anthropic` package here; no real request was sent. No page example combines `thinking` and `output_config.effort` in one request (our composition of two documented parameters).

## Code check
- `python3 -I -m py_compile` passed. Ran `show()` against a local stub of `anthropic` (response with an empty thinking block, usage with thinking_tokens 312): printed as expected, request kwargs were max_tokens, messages, model, output_config, thinking. Does not test the real API.


## 재점검 2026-12-14

- 다시 읽은 문서: thinking, effort, model-deprecations, models/overview(신규 출처).
- 바뀐 것(영/한 동일): '확인하지 못함'으로 남겨 둔 Models API `capabilities.thinking.types`를 확인해 본문을 교체. `capabilities.thinking.types.disabled.supported`·`between_tools.supported`, Sonnet 5.5는 between_tools 지원·disabled 미지원, 지원이어도 effort 수준 등 다른 이유로 거부될 수 있음(2026-12-14 기준). 출처 추가: https://platform.claude.com/docs/en/models/overview
- 확인하고 그대로 둔 것: 모델별 thinking 설정 표(Opus 5.5, Sonnet 5.5, Haiku 5.5, Opus 4.8/4.7, 4.6, 4.5 행), `display` summarized/omitted, `updates`는 베타(`thinking-display-updates-2026-08-18`), Sonnet 4.5는 2026-11-30 은퇴.
- lastVerified 2026-12-14(영/한).
- 다시 읽지 않은 출처: thinking-steering-and-cost, extended-thinking.

## 2026-12-22 점검 (Opus 5.6·Sonnet 5.6 출시)

- 읽은 문서: https://platform.claude.com/docs/en/build-with-claude/thinking , https://platform.claude.com/docs/en/build-with-claude/thinking/reference/configuration , https://platform.claude.com/docs/en/build-with-claude/thinking/titles , https://platform.claude.com/docs/en/build-with-claude/thinking/turn-off , https://platform.claude.com/docs/en/build-with-claude/effort , https://platform.claude.com/docs/en/build-with-claude/extended-thinking , https://claude.com/changelog/claude-sonnet-5-6-thinking-always-on , https://claude.com/changelog/thinking-summaries-no-longer-stream .
- 바뀐 것(영/한): effort 기본값 `medium` 모델에 Opus 5.6·Sonnet 5.6 추가(요약·4단계·빠른 참조). 모델별 표에 "Opus 5.6 / Sonnet 5.6" 행(필드 없음·adaptive=적응형, enabled·disabled=400). Sonnet 5.6은 항상 생각, `between_tools`는 Sonnet 5.5만 허용(5.6은 400), adaptive + low effort부터. 3단계에 5.6 요약 비스트리밍과 thinking titles 베타(`display: "titles"`, `thinking-display-titles-2026-12-01`, 스트리밍 전용, Claude 4 이후, Messages API만, HIPAA 불가, 비스트리밍이면 omitted 처리) 추가. 빠른 참조에 상태 표시 행 추가. 출처 4개 추가, lastVerified 2026-12-22.
- 확인 못 한 것: 5.6 모델의 `tool_choice` any/tool 허용 여부(본문 강제 도구 사용 목록은 그대로 둠), thinking-steering-and-cost 페이지는 다시 읽지 않음.
