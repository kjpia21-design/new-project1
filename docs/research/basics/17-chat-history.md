# basics/17 chat history: find, organize, export (U2, 2026-11-02)
- Claude export: support.claude.com/en/articles/9450526 (curl 2026-11-02): Free/Pro/Max/Ultra individual users; Settings > Privacy > "Export data" on web app or Claude Desktop; NOT possible from iOS/Android; link emailed to account address, expires 24h after delivery, re-request anytime; includes conversation data + user data; Team/Enterprise: member can export own chats only if owner turns on "Allow members to export their own data"; export excludes contents of uploaded files; Primary Owners export org data from Organization settings > Data and privacy; export cannot be imported into another personal account.
- Claude delete/rename: support.claude.com/en/articles/8230524 (Aug 10, 2026): web claude.ai sidebar or "Chats and tasks" > hover > "⋮" > Rename/Delete; multi-delete via "Select" / "Select all"; iOS touch and hold; Android "⋮" menu or checklist icon for multi; deleted = removed from history immediately, back-end within 30 days; projects/account info kept until deleted.
- Claude search: support.claude.com/en/articles/11817273: search past chats = paid plans (Pro, Max, Ultra, Team, Enterprise) on web/Desktop/Mobile; ask Claude naturally ("What did we discuss about X?"); appears as tool call; covers chats outside projects + each project's own chats (project searches limited to that project); off: Settings > Your Claude (or Settings > Memory in older layout) > "Search and reference chats" toggle; incognito chats not searched; not available with customer-managed keys on Enterprise.
- Gemini manage/delete: support.google.com/gemini/answer/13278892: gemini.google.com > Settings & help > Activity (or myactivity.google.com/product/gemini); delete all time / last hour/day / custom range / a day / one item; auto-delete default 18 months, options 3/36 months or don't auto-delete; Keep Activity off still keeps 72h; work/school accounts controlled by admin; deleting a Gem chat does not delete the Gem; deleting a shared chat does not delete the public link.
- Gemini export: support.google.com/gemini/answer/16920332: takeout.google.com; deselect all > "Gemini" (Gems) and/or "My Activity" > All activity data included > Gemini Apps; delivery: email link (7 days), Drive, Dropbox, OneDrive, Box; export once or recurring; .zip or .tgz; hours to days; downloading does not delete anything.
- ChatGPT: NOT confirmed. learn.chatgpt.com/llms-full.txt is Codex-focused; chat-history search/delete/export of consumer ChatGPT not in it (only temporary-chat shortcut, already used in basics/12). help.openai.com returned 403 (not bypassed).
- NOT confirmed: in-app keyword search box in Claude/Gemini; Gemini sidebar search; folders/organizing for Gemini; Claude project organization beyond projects (not read).

## ChatGPT recheck (N3, 2026-12-07)
- help.openai.com now opens with plain `curl -sL` (no UA, HTTP 200). Replaced the ChatGPT "not confirmed" parts in EN/KO 17.
- 10056348 (Finding your chats, projects, and files): sidebar **Search**, all plans, web/iOS/Android; web shortcut Ctrl+K (Windows) / Cmd+K (macOS); filters All/Chats/Images/Documents/Projects; regular + archived chats searchable, deleted not; locked chats not in regular search.
- 8809935 (Deleting and archiving chats): web sidebar "•••" > Delete > "Delete chat" (optional "Also delete files uploaded or created in this chat"); iOS/Android press and hold title > Delete; removed from view immediately, scheduled for permanent deletion within 30 days (exceptions: de-identified, security/legal); cannot be restored, incl. via Support. Delete all: Settings > Data controls > Delete all (iOS "Delete all chats", Android "Clear chat history").
- 7260999 (Exporting): web profile menu > Settings > Data controls > Export data "Export" > "Confirm export"; iOS/Android Data controls > Export data; Free/Go/Plus/Pro + eligible Edu; not Business/Enterprise/Healthcare; email or SMS, up to 7 days; "Download data export" link expires 24h after receipt; ZIP with index.html viewer, conversations JSON. Alternative: Privacy Portal.
- Still NOT confirmed: renaming a ChatGPT chat (not in the pages read). Added link to basics/24 in "What to read next".


## 재점검 2026-12-14
- 재열람: 11817273(채팅 검색 Pro~Enterprise; 2026-12-08 이후 생성 Team·Enterprise 조직은 기본 켜짐), 8230524, 9450526, Gemini 13278892·16920332·18560919, learn llms-full, OpenAI 10056348·8809935·7260999.
- 수정: Gemini 기록 위치 Settings & help > Activity → 설정 > Gemini History, 용어 Gemini Apps Activity → Gemini History, "Don't auto-delete activity" → "Don't auto-delete history" (https://support.google.com/gemini/answer/13278892). Claude 삭제 경로: 사이드바나 claude.ai/recents, 여러 개 삭제는 recents에서 Select, Android 여러 개 삭제는 사이드 메뉴 Chats에서 길게 눌러 휴지통 (https://support.claude.com/en/articles/8230524). 'Chats and tasks' 표현 정리.
- 참고: 9450526에는 여전히 "Exported data can't be imported into another personal Claude account" 문구 있음.

## 2026-12-21 점검
- 재열람: Claude 11817273·8230524·9450526, Gemini 13278892·16920332·18560919, learn.chatgpt.com/llms-full.txt, OpenAI 10056348·8809935·7260999.
- 수정: Claude 도움말 8230524에 여러 대화 삭제 시 라이브러리에 탭이 있으면 Chats 탭(또는 Type=Chats)을 먼저 골라 "Select all"이 아티팩트까지 고르지 않게 하라는 안내가 추가됨 → 본문 반영. 기준일 → 2026-12-21.

## 2026-12-28 재점검
- 수정: Claude 내보내기 링크가 "받은 뒤 24시간" → "만들어진 뒤 24시간, 한 번만 열릴 수 있음"(https://support.claude.com/en/articles/9450526-how-can-i-export-my-claude-data, 24편과 표현 일치). en·ko 본문·문제 해결 두 곳.
- 나머지(검색 유료 플랜, Settings > Your Claude, OpenAI 10056348·8809935·7260999, Gemini 13278892·16920332) 변동 없음.
