# dev/15 streaming research note (2026-11-02)

Opened one page with `curl -sL -m 60 <url>.md` (the first request also fetched the HTML version by mistake; it was discarded unread).

## Official URL opened
- https://platform.claude.com/docs/en/build-with-claude/streaming

## Facts confirmed
- `"stream": true` streams a Message via server-sent events. SDKs: Python `client.messages.stream(...)` with `stream.text_stream`; TypeScript `.stream(...).on("text")`; also C#, Go, Java, PHP (`createStream()`), Ruby, and `ant messages create --stream`.
- `stream.get_final_message()` (TS `finalMessage()`, Ruby `accumulated_message`, etc.) returns the full Message; useful for large `max_tokens`, where the SDK requires streaming to avoid HTTP timeouts.
- Event flow: message_start; per block content_block_start, content_block_delta(s), content_block_stop (index matches final content array); message_delta(s); message_stop. `ping` anywhere. `message_delta.usage` is cumulative. Fallback `fallback` content block and `input_transformations` (beta header) are mentioned; not covered in the tutorial.
- Errors can arrive in-stream (`event: error`, e.g. overloaded_error, normally HTTP 529 when not streaming). Unknown new event types must be handled gracefully.
- Delta types: text_delta, input_json_delta (partial JSON; parse after content_block_stop or use SDK helpers; Python/TS helpers expose parsed input incrementally), thinking_delta, signature_delta (just before content_block_stop). `display: "omitted"` -> empty thinking_delta + one signature_delta; `display: "updates"` is beta.
- Current models emit one complete key/value of tool input at a time, so delays are possible. Fine-grained tool streaming via `eager_input_streaming` (separate page, not opened).
- Error recovery: Claude 4.5 and earlier: partial response as assistant message; 4.6 and later: user message with partial response + continue instruction (sample prompt quoted). Tool use and thinking blocks cannot be partially recovered.
- Availability: every model; Claude API and listed cloud platforms; older Bedrock InvokeModel integration does not stream plain SSE.

## Not confirmed
- Proxy/web-server buffering behavior (not in docs; tutorial says to test).
- Fine-grained tool streaming details, Thinking page details, refusals/fallback behavior (linked pages not opened).
- Real API behavior: no API key and no `anthropic` package here.

## Code check
- `python3 -I -m py_compile` passed for the SSE assemble parser and the basic SDK example.
- The parser was run on a shortened copy of the docs' tool-use sample: stop_reason `tool_use`, input {"location": "San Francisco, CA"}. No live stream and no server_tool_use blocks.

## 2026-12-07 재확인
- 다시 읽은 페이지: streaming. 이벤트 순서, 델타 종류, message_delta usage 누적, 4.5 이하/4.6 이상 복구 방식, bedrock-runtime 일반 SSE 미지원 모두 일치. 변경 없음. lastVerified 2026-12-07.

## 2026-12-22 점검 (Opus 5.6·Sonnet 5.6 출시)

- 읽은 문서: https://platform.claude.com/docs/en/build-with-claude/streaming , https://claude.com/changelog/thinking-summaries-no-longer-stream , https://platform.claude.com/docs/en/build-with-claude/thinking/titles , https://platform.claude.com/docs/en/build-with-claude/structured-outputs/later-models .
- 바뀐 것(영/한): 요약에 5.6 모델의 생각 요약 비스트리밍 추가. 5단계에 "생각이 끝난 뒤 요약이 한 번에 옴, 그 사이 thinking_delta는 빈 값, 다른 진행 표시(thinking titles 베타 등)" 추가. 6단계에 "5.5보다 나중 모델에서 구조화 출력·strict 도구 스트림이 끊기면 부분 출력 버리고 재요청, strict 도구 입력이 끝에 한 번에 오거나 tool_use 블록이 열린 채 남을 수 있음" 추가. 출처 3개 추가, lastVerified 2026-12-22.
- 확인 못 한 것: 변경 이력이 말하는 "streamed token count (beta)"의 구체적 사용법 — 문서 위치를 이번에 찾지 못해 본문에 넣지 않음.

## 2026-12-28 재점검
- 다시 읽은 URL: build-with-claude/streaming, thinking/titles, https://claude.com/changelog/thinking-summaries-no-longer-stream, release-notes/overview
- 바뀐 것: Resumable Messages(2026-12-22 베타, `resumption-2026-10-08`)를 켜면 `content_block_stop`에 `incomplete: true`가 붙을 수 있고 그 블록은 최종 content가 아니라는 문장 추가(스트리밍 문서 기준)(영/한).
- 확인하고 그대로 둔 것: 이벤트 흐름, 델타 종류, 예시 모델 `claude-opus-5-6`, thinking titles 베타 헤더 `thinking-display-titles-2026-12-01`.
