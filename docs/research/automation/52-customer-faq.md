# automation/52 Customer FAQ and reply templates research note (2026-11-06, E4)

## (a) Confirmed (plain curl, -L, one page at a time)
- https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects (page dateModified 2026-10-30): projects available to all users incl. free (max 5 for free); create via Projects > + New Project; project knowledge (upload docs/text/code); project instructions apply to all chats in the project; context not shared across chats unless in project knowledge; paid plans get automatic RAG mode near context limit; Team/Enterprise: private vs organization visibility, Can view / Can edit, admin can turn off sharing; per-project memory; archive.
- https://support.claude.com/en/articles/9517075-what-are-projects (dateModified 2026-10-30): same basics; notes a NEW VERSION of projects in beta (staged rollout starting with Claude Code, some Pro/Max/Ultra existing projects being moved; chat, Cowork, Team, Enterprise to follow); "the rest of this article describes the current version".
- https://learn.chatgpt.com/docs/projects.md (web mode): project keeps chats, files, instructions, sources together; Chats and Sources sections; project instructions apply across chats; ChatGPT project gives no direct access to a computer folder (upload/connect sources). Page mixes desktop/CLI/IDE (Codex) modes.
- https://support.google.com/gemini/answer/15146780?hl=en: create a Gem (Sidebar > Gems > New Gem, name + instructions, optional Knowledge > Add files from device/Drive/NotebookLM notebook, Save); Gems cannot be used with Gemini Live for now; banner: from November 2026 Gems go away on personal accounts and transition to skills.
- https://support.google.com/gemini/answer/18560919?hl=en: Gems transition to skills in Nov 2026 (personal accounts) and 2027 (work/school); Gems auto-recreated as skills; skills available to individuals over 18 on personal accounts.

## (b) Unconfirmed / not claimed
- Exact date in November 2026 of the Gems removal; behavior of auto-recreated skills; skills' file handling.
- Whether the reader's Claude account has the new beta projects.
- ChatGPT project plan availability and file-size limits (not on the page read); project file limits for Claude/Gemini not re-read.
- Any accuracy figures for AI drafting support replies; legal rules on disclosing AI-assisted replies (not researched).
- Steps were not run in real accounts; prompts and sample FAQ flow are site-authored.
- help.openai.com not read.

## 2026-12-07 재확인
- 다시 읽음: support.claude.com 9517075(프로젝트), support.google.com/gemini 18560919(Gem→스킬).
- 그대로: Gem 일정(개인 18+ 2026-11-17 읽기 전용, 2026-12-17 삭제, Workspace 2027년 3월, 교육 2027년 6월), 수동 전환 경로·100MB.
- 변경(en/ko): 프로젝트 도움말이 "Pro·Max·Ultra 일부 기존 프로젝트를 새 버전으로 옮김(잃는 것 없음), Team·Enterprise는 만든 사람이 업그레이드하지 않으면 현재 버전, 새 버전은 공유 불가"로 바뀜 → 기존 "다른 기존 프로젝트는 당분간 현재 버전" 문장 교체.


## 재점검 2026-12-14
- 다시 읽음: support.claude.com 9517075, 9519177, learn.chatgpt.com/docs/projects, gemini/answer/18560919.
- 그대로: Gem 2026-11-17 읽기 전용·2026-12-17 삭제·Workspace 2027년 3월·교육 6월·자동 스킬 전환, Projects 새 버전 단계 출시. 본문 수정 없음.
- 참고(주간 소식): Gem 삭제일 2026-12-17이 다음 주.

## 2026-12-21 점검
- 다시 읽음: support.claude.com 9517075, 9519177, learn.chatgpt.com/docs/projects, gemini/answer/18560919.
- 변경(en/ko): Gem 삭제일(2026-12-17)이 지나 "삭제 예정"을 "도움말 기준 12월 17일 삭제됨"으로 바꾸고, "12월 17일 전에 내려받으세요" 안내를 "옮겨지지 않은 파일이 없는지 스킬에서 확인"으로 수정(https://support.google.com/gemini/answer/18560919).
- 그대로: 11-17 읽기 전용, Workspace 2027년 3월·교육 6월, 스킬 100MB·최대 100개 활성, Projects 새 버전 단계 출시.
