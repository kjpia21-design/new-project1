# basics/18 AI at work, responsibly (V2, 2026-11-02)
All pages fetched one at a time with plain curl, no UA change.
- support.claude.com/en/articles/8325621 (consumer plans): protections when you allow improvement (de-linked from user ID, limited personnel); incognito chats not used even with Model Improvement on; safety-flagged chats may still be used for safety/trust models; be mindful of SSN/card/bank, health records, passwords, confidential docs.
- privacy.claude.com/en/articles/12109829 (Aug 3, 2026): toggle "Help Improve our AI models" in Settings > Privacy; off = new chats not used for future training; already-trained data stays; flagged chats caveat.
- support.claude.com/en/articles/9265372 (Team/Enterprise): Primary Owner manages account and data; can request exports possibly incl. conversations, uploaded files, usage; org decides features; governed by org agreement; Consumer Terms/Privacy Policy do not apply; org may have own policies.
- claude.com/pricing: Model training row "Opt-out" for individual plans; Team/Enterprise "No model training on your content by default" / "None by default".
- support.google.com/gemini/answer/13594961: Keep Activity on = some chats human-reviewed; "don't enter confidential information"; reviewed chats kept up to 3 years even after deletion; 18-month default; work/school accounts "may be subject to different data handling terms" -> Workspace Privacy Hub.
- knowledge.workspace.google.com/admin/gemini/generative-ai-in-google-workspace-privacy-hub: Gemini app chats/uploaded files not human reviewed or used to train models without permission; content stays within org; prompt/response retention 90 days to indefinite as set by admins (Gemini in Workspace row).
- learn.chatgpt.com/llms-full.txt (curl, 2.6MB): Business/Enterprise/Edu workspace data "not used to train OpenAI models by default"; also says protections don't cover every device file/third-party app.
- NOT confirmed: personal ChatGPT training default and retention (help.openai.com 403, not bypassed); any particular company's policy or agreement; whether deleting a chat removes all copies in work plans; Claude/Gemini work-plan retention figures beyond what is quoted; legal requirements (page states not legal advice).
- privacy.claude.com home read (index only).
- Not run: no code/commands; build only.


## 재점검 2026-12-14
- 재열람: 8325621, 12109829, 9265372(10-30자), claude.com/pricing(Team·Enterprise "No model training on your content by default"), Gemini 13594961, Workspace 개인정보 허브(2026-12-07 팀 플랜, 12-10 Notebook 보관 갱신), learn llms-full, help.openai.com 7730893(이제 열림).
- 수정: Gemini Keep Activity → History(예전 이름 병기). ChatGPT 개인 학습 기본값(Free·Plus·Pro 켜짐, Settings > Data controls > Improve the model for everyone) 새로 확인해 '확인 못 함' 칸·Aside 교체 (https://help.openai.com/en/articles/7730893-data-controls-faq). 기준일 → 2026-12-14.
