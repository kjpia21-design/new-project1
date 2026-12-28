# Basics 24: Export and tidy up AI chat history (2026-12-07)

Read with plain curl (default options, -L), one page at a time; text extracted locally. All "as of 2026-12-07".

ChatGPT (help.openai.com now returned 200; earlier tutorials recorded 403)
- https://help.openai.com/en/articles/7260999-how-do-i-export-my-chatgpt-history-and-data (200, "Updated: yesterday"): two routes (Privacy Portal: Make a Privacy Request > I have a consumer ChatGPT account > Download my data; settings). Settings export for Free, Go, Plus, Pro, eligible Edu; not when logged out; not Business/Enterprise/ChatGPT for Healthcare. Web: profile menu > Settings > Data controls > Export data > Export > Confirm export. iOS: Data controls > Export data > Confirm export. Android: Settings > Data controls > Export Data. "Open ChatGPT on web" fallback. Email or SMS; up to 7 days; "Download data export"; link expires 24 h after you receive it; must be signed in to same account. ZIP with index.html export viewer (Choose folder; processes locally, does not upload), conversations JSON, other data CSV or other; older exports chat.html. Export cannot restore deleted chats. Troubleshooting: spam/promotions, SMS, don't re-request while pending, try link on computer, Privacy Portal if ZIP won't extract.
- https://help.openai.com/en/articles/7730893-data-controls-faq (200): Settings > Data controls > Improve the model for everyone (on by default for Free/Plus/Pro personal); turning off does not delete/hide chats; feedback (thumbs) may let whole conversation be used for training; temporary chats up to 30 days; archiving does not change training.
- https://help.openai.com/en/articles/8809935-how-to-delete-and-archive-chats-in-chatgpt (200): ••• > Delete; Settings > Data controls > Archive all / Delete all (iOS/Android labels differ); deleted chats removed from view immediately, permanently deleted within 30 days with exceptions; cannot be restored; regular and archived chats kept until deleted or workspace policy removes them.

Claude
- https://support.claude.com/en/articles/9450526-how-can-i-export-my-claude-data (200, "Updated today"): Free/Pro/Max/Ultra individuals; Settings > Privacy > "Export data"; web or Claude Desktop only, not iOS/Android; "small delay"; email link, must be signed in, expires 24 h after created, may work only once; no original uploaded files; artifacts listed as links (no text/files); large export may split across several ZIP files, unzip into separate folders; Team/Enterprise need "Allow members to export their own data"; cannot import into another personal Claude account.
- https://support.claude.com/en/articles/8230524-how-can-i-delete-or-rename-a-conversation (200): ⋮ > Delete; multi-select at claude.ai/recents; removed immediately, deleted from back-end within 30 days; delete all = delete account (permanent).
- https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data (200, dated July 1, 2026): deleted chats removed immediately, back-end within 30 days; if training on, de-identified up to 5 years; turning off stops future training on previous/new chats; flagged chats up to 2 years (scores 7 years); feedback 5 years. No fixed period found for non-deleted chats.
- https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings (200, August 3, 2026): Settings > Privacy > "Help Improve our AI models" toggle (desktop/browser and mobile).
- https://support.claude.com/en/articles/10023548-... and /7996866-... (404): not used.

Gemini
- https://support.google.com/gemini/answer/16920332?hl=en (200): takeout.google.com; Deselect all; "Gemini" checkbox for Gems; My Activity > All activity data included > Deselect all > Gemini Apps > Ok; Next step; delivery email link (7 days)/Drive (counts toward storage)/Dropbox/OneDrive/Box; Export once or recurring; .zip or .tgz; max size splits archives; Create export; a few hours to a few days, most same day; Advanced Protection: scheduled two days later; download does not delete activity.
- https://support.google.com/gemini/answer/13278892?hl=en (200): now named "Gemini History": gemini.google.com > Settings > Gemini History (or myactivity.google.com/product/gemini); Delete All time / Last hour / Last day / Custom range / Delete history item; deleting shared chat does not delete public link; History off still saves ~2 months; "Chat content including text & uploads" checkbox (page also says "text & attachments"), on by default 18+, needs History on; auto-delete default 18 months, options 3/18/36 months or "Don't auto-delete history".
- https://support.google.com/gemini/answer/13594961?hl=en (200): human-reviewed chats retained up to three years, not deleted when you delete history.

Unconfirmed (stated in the page)
- File format inside Claude and Gemini exports; official time estimate for Claude export; fixed retention for non-deleted Claude chats.
- No export, deletion or setting change was tested with a real account.


## 재점검 2026-12-14
- 재열람: OpenAI 7260999·7730893·8809935, Claude 9450526(링크 24시간·1회, 업로드 원본 미포함)·8230524, privacy 10023548·12109829, Gemini 16920332·13278892·13594961.
- 변경 없음(12-07에 이미 Gemini History·약 2개월 반영됨). lastVerified만 갱신.

## 2026-12-28 재점검
- 추가: Claude 내보내기 도움말에 새 안내 — `manifest.json`만 내려받아지면 그 안의 링크를 같은 계정 로그인 상태에서 하나씩 열기, 최근 대화 일부는 별도 ZIP으로 오고 긴 도구 결과가 줄여질 수 있음(https://support.claude.com/en/articles/9450526-how-can-i-export-my-claude-data) → Claude 단계에 한 줄 추가(en·ko).
- 나머지(OpenAI 7260999 index.html 뷰어·7일·24시간, 8809935 30일, Gemini 16920332·13278892, Claude 8230524·10023548 5년) 변동 없음.
