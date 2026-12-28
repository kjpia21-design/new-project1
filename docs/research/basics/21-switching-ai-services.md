# Basics 21: Switching AI services (2026-11-05)

Read with plain curl, one page at a time:
- https://support.claude.com/en/articles/12123587-import-and-export-your-memory-from-claude (dateModified 2026-11-02): memory import on Free/Pro/Max/Ultra/Team/Enterprise, web and Claude Desktop; Settings > Your Claude > Start import (older: Settings > Memory; legacy: Settings > Capabilities); recommended migration prompt (single code block, "[date saved, if available] - memory content"); "Add to memory"; can be customized to exclude sensitive info; Claude focuses on work topics and may not keep unrelated personal details; imports experimental; export memory via Manage next to Your memory or ask "Write out your memories of me verbatim".
- https://support.claude.com/en/articles/9450526-how-can-i-export-my-claude-data: Free/Pro/Max/Ultra individual; Settings > Privacy > Export data; web or Desktop only, not iOS/Android; emailed link expires 24 h; Team/Enterprise need owner setting; exported data cannot be imported into another personal Claude account.
- https://support.google.com/gemini/answer/16868299 (via link from 16275805): import memory (gemini.google.com > Settings > Import memory to Gemini > copy prompt > paste > Add memory); import chats via .zip (5 GB, 5 files/day, may take up to a day) exported from ChatGPT (Settings > Data controls > Export data) or Claude (Settings > Privacy > Export); personal Google Account only, 18+; not in EEA, Switzerland, UK; not Gemini in Messages/Chrome/Android XR; imported chats can be deleted singly or per import; re-upload overwrites.
- https://support.google.com/gemini/answer/16920332: Google Takeout for Gemini; email link active 7 days; Takeout does not delete activity.
- https://learn.chatgpt.com/docs/import.md and /llms.txt, /docs/llms-full.txt, /docs/customization/memories.md: import is for Claude Code / Claude Cowork / Cursor setup and recent work into the ChatGPT desktop app or Codex CLI (coding agents); Codex CLI imports up to 50 chats from last 30 days; memories page covers Settings > Personalization.

Unconfirmed:
- help.openai.com (export, memory) returned 403; ChatGPT consumer export/memory-import steps not confirmed from an OpenAI page (only Google's description of the export path).
- Whether Claude can import chats from other services (none found); whether Gemini can export its memory; Gemini import on non-web surfaces; plan limits for Gemini import beyond the stated conditions.
- No import/export was tested with a real account.

## ChatGPT recheck (N3, 2026-12-07)
- help.openai.com opens with plain `curl -sL` (HTTP 200). Updated ChatGPT cells/step 6/caution in EN/KO 21.
- 7260999 export: Settings > Data controls > Export data > Export > Confirm export; Free/Go/Plus/Pro (+eligible Edu); link 24h; up to 7 days. Confirms the path Gemini's page described.
- 8590148 memory: Settings > Personalization > Memory (controls: Memory, Reference saved memories, Reference chat history, Memory summary, Manage, Saved memories); "You can also ask ChatGPT what it remembers about you." No export or import-from-other-service step described.
- 9106926 transfer: no merging/moving chat history between accounts; exported file can be uploaded to a new conversation in another personal ChatGPT account as reference; does not recreate chats or move memories.
- 7730893 data controls: Settings > Data controls; export section points to 7260999.
- Still NOT confirmed: importing memory from Claude/Gemini into ChatGPT (no official article found in Memory / Data controls collections). Added link to basics/24 in "What to read next".


## 재점검 2026-12-14
- 재열람: 12123587(가져오기 Free~Enterprise, 실험적), 9450526(다른 개인 계정으로 가져오기 불가 문구 그대로), Gemini 16868299(개인 계정·18세 이상, EEA·스위스·영국 제외, 5GB, 하루 5개), 16920332, learn import.md(Claude Code·Cowork·Cursor에서만), OpenAI 7260999·8590148·9106926.
- 변경 없음. 기준일 2026-11-05/12-07 → 2026-12-14.

## 2026-12-21 점검
- 재열람: Claude 12123587·9450526, Gemini 16868299·16920332, learn.chatgpt.com/docs/import.md, OpenAI 7260999·8590148·9106926.
- 수정: Claude 메모리 가져오기 버튼 이름 "Start import" → "Import". 메모리 내보내기: Settings > Your Claude에서 Export memory 옆 "Export"로 마크다운 .zip 다운로드(웹·Desktop, Team·Enterprise는 'Allow members to export their own data'일 때만, 소유자는 안 보임)가 새로 안내됨 → "Manage" 대신 반영 (https://support.claude.com/en/articles/12123587-import-and-export-your-memory-from-claude).
- 변동 없음: Gemini 가져오기(18세 이상, EEA·스위스·영국 제외, .zip 5GB, 하루 5개).

## 2026-12-28 재점검
- 수정: Claude 내보내기 링크 "24시간 뒤/전달 후 24시간" → "만들어진 뒤 24시간, 한 번만 열릴 수 있음"(https://support.claude.com/en/articles/9450526-how-can-i-export-my-claude-data). 표·단계·문제 해결 세 곳, en·ko.
- 나머지(Claude 메모리 가져오기·내보내기 12123587, Gemini 16868299 5GB·하루 5개·18세·EEA 제외, OpenAI 9106926·8590148, learn import.md) 변동 없음.
