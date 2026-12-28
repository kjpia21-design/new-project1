# Agents 11 — Agents for small-business routine work (research note, 2026-11-06)

Pages fetched one at a time with plain curl -L (HTTP fetch succeeded for all), text extracted locally. The ChatGPT dots pages were read via their ".md" versions (same page, linked from the HTML page; learn.chatgpt.com/docs/dots/controls.md and tasks-and-memory.md) because the HTML page is a large nav shell:
- https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork
- https://support.claude.com/en/articles/13364135-use-claude-cowork-safely
- https://learn.chatgpt.com/docs/dots/tasks-and-memory
- https://learn.chatgpt.com/docs/dots/controls
- https://support.google.com/gemini/answer/16596215

## Confirmed
- Cowork: paid plans (Pro, Max, Ultra, Team, Enterprise); desktop on all paid plans (beta); web/mobile on Pro/Max/Ultra/Team (Team beta), Enterprise when owner enables. Example use cases (Downloads organizing, receipts to expense report, batch rename, research/transcript synthesis, spreadsheets with formulas). Explicit permission before permanent deletion. Scheduled tasks run in the cloud. Multi-step tasks use more usage. No session sharing (artifacts can be shared). Approval modes: Manual / Auto / Skip ("Manually approve", "Automatically approve", "Skip all approvals").
- Cowork safety: dedicated folder, backups, avoid sensitive financial docs; scheduled tasks: start simple, avoid sensitive data and consequential actions (messages, purchases), review each run, pause unused; Manually approve when mistakes are hard to undo; user remains responsible for messages, purchases, scheduled-task actions.
- Dots: describe result and sources; update/decision preferences; recurring-task fields; completed run is not confirmation; drafting replies does not permit sending; custom rules (Ask before taking action, Hand off to you; "sending messages to customers" given as example); pause does not cancel schedules; stopping does not undo.
- Gemini tasks: personal Google Account, 18+, Google AI Pro or Ultra, Keep Activity on, Personal Intelligence opt-in; not in EEA, Nigeria, Switzerland, UK; mobile app, Mac app, web only; do not enter sign-in/payment/sensitive info in thread; avoid sensitive schedules; file types PDF/DOCX/XLSX/PPTX etc.

## Unconfirmed
- None of the pages describes a small-business use case; the chore sorting and example prompts (bookings, quotes, stock) are this site's own illustrations.
- Dots plan/region availability was not re-read in this pass (see agents/04 and recheck-2026-11-02); the article does not state it.
- Korea availability and Korean-language support for Cowork, dots, and Gemini tasks: not checked in this pass.
- The Cowork page says the "new Claude experience" merges Chat and Cowork; menu steps may differ.
- Pricing not stated in the article.
- Did not link to any not-yet-existing sibling article.

## 2026-12-07 재확인 (Gemini 행만)

- support.google.com/gemini/answer/16596215 재열람: 작업은 개인 계정·만 18세·기록 켜짐이 조건이고 EEA·나이지리아·스위스·영국을 뺀 Gemini 앱 지원 지역 전체에서 제공, 구독 조건 문구 없음(gemini.google 소개 페이지는 190개 국가·지역 무료). 본문 표의 "Google AI Pro or Ultra subscription 필요" 문구를 수정. 다른 출처는 이번에 다시 읽지 않아 lastVerified는 유지.

## 2026-12-21 점검
- Claude Duet 결제 "미국 전용" → "한국에서 제공되지 않음(2026-12-21 기준)"으로 영/한 수정. 근거: Link 도움말(https://support.claude.com/en/articles/17666484-how-to-use-link-by-stripe-with-claude-duet)에 Link가 미국·브라질·캐나다·일본·멕시코·싱가포르로 확대, Shop Pay는 미국. 나머지 출처는 다시 읽지 않아 lastVerified 유지.

## 2026-12-28 재점검
- 변경: "dot의 플랜·지역 제공 여부 확인 못 함" → learn.chatgpt.com/docs/dots 기준 Plus(순차)·Pro·Business·대상 Enterprise, 지원 ChatGPT 지역, 한국 별도 언급 없음. 나머지(Cowork·Gemini 태스크·Duet) 동일. lastVerified 2026-12-28.
