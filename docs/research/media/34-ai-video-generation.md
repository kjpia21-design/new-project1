# media/34 Google video generation (P1, 2026-11-01)
- support.google.com/gemini/answer/16126339: "Gemini Omni" video model; personal account needs Google AI plan; work/school needs qualifying Workspace license; not available under 18; Sidebar > Create video; templates; up to 1 video + 5 images; default landscape, aspect ratio choice; ask for audio; multi-turn edit; share to YouTube/download; video upload for edits not in EEA/CH/UK/some US states; ToS/Prohibited Use Policy, need rights to uploads; videos may be removed.
- gemini.google/overview/video-generation/: Omni replaces Veo in the Gemini app; "Gemini Omni 1.1 Flash"; 10 second videos, native audio, photos (up to 5), scene extensions, video-to-video editing, avatar; AI subscription required, features vary by tier/geography, 18+; all videos embedded with SynthID; verification of files.
- gemini/answer/16275805: limits refresh every 5h until weekly limit; Plus 2x, Pro 4x, Ultra 5x/20x of Pro; video = High usage; age 13+ (18+ EEA/CH/UK). Region lists include South Korea for AI Plus and Pro/Ultra (not used in text).
- support.google.com/flow/answer/16353333: Flow requires age verified 18+, supported region, Plus/Pro/Ultra (Workspace plans get 50 daily credits); Chromium browser recommended; credits deducted at start, returned within an hour if failed/safety filter; SynthID on Veo/Omni/Nano Banana outputs; visible watermark toggle; automatic in India, South Korea, Vietnam unless Ultra 20x; VPN doesn't help.
- flow/answer/16526234: 50 daily credits for all; Plus +200/mo, Pro +1,000, Ultra $100 +10,000, Ultra $200 +25,000; peak hours ~2-5 PM UTC non-subscribers may not generate video.
- gemini/answer/16722517: verify AI content (SynthID, Content Credentials); one file, <=100 MB, video <90 s.
- NOT confirmed: whether Korea is in Flow's supported-region list (list page not opened); exact Flow clip length limits; Gemini mobile video steps; I did not run the tools.
- Note: media/13 still says Veo; new tutorial adds a note that Omni replaced it. Not edited (out of scope).

## Recheck 2026-11-01 (for media/13)
- Re-fetched with curl: gemini.google/overview/video-generation/, support.google.com/gemini/answer/16126339, /16275805, /16722517, gemini.google/subscriptions/. Findings match the notes above: Omni "will replace Veo in the Gemini app"; 10 second videos; SynthID only (no visible-watermark statement on Gemini pages; visible mark is a Flow-only statement); limits 2x/4x/5x-or-20x; video = High usage; plans $4.99 / $19.99 / $99.99 (5x) / $199.99 (20x).
- Subscriptions page is inconsistent: FAQ still says Pro gets limited trial of Veo 3.1 Lite and Ultra gets Veo 3.1; plan cards say Flow credits with Gemini Omni Flash. Per-plan model in the Gemini app not confirmed.
- NOT confirmed: which plans include video generation (feature table is icons only); max total length with scene extensions.
- media/13 (EN/KO) updated accordingly and now links here.

## 2026-12-07 재확인
- 다시 연 출처: 16126339, 소개 페이지, 16275805, Flow 도움말 16353333(18세, 지역, 50크레딧/일, 한국·인도·베트남 보이는 워터마크), Flow 크레딧 16526234, 16722517.
- 변경(EN/KO): 크레딧 페이지에 Veo 3.1 Fast·Quality·Omni Flash 1.1이 여전히 '종료 예정'으로 표시되지만 안내된 종료일(2026-12-05)이 지났으므로 '종료일로 안내됨, 설정에 없으면 Omni Flash 1.2나 Veo 3.1 Lite 사용'으로 표현 수정. 나머지 수치(1/3크레딧/초, 15초·연장은 유료, Veo 3.1 Lite 10/5, 200/1,000/10,000/25,000, 피크 14~17시 UTC) 동일 → 본문 '기준일'을 2026-12-07로 갱신.

## 재점검 2026-12-14
- Flow 크레딧 페이지에서 Veo 3.1 Fast·Quality·Omni Flash 1.1·Veo Extend 문구 사라짐 → 문장 수정, 업스케일 크레딧(720p·1080p / 4K) 추가. 나머지 수치 동일, 기준일 2026-12-14. 상세: recheck-2026-12-14.md

## 2026-12-21 점검
- 읽은 URL: support.google.com/flow/answer/16526234, 16353333; support.google.com/gemini/answer/16126339, 16275805, 16722517; gemini.google/overview/video-generation/.
- 바뀐 것(EN/KO): 크레딧 페이지에 Veo 3.1 Lite '낮은 우선순위(Lower Priority) 모드'(720p 4·6·8초, Ultra 20x 구독자와 가족 요금제 관리자만 0크레딧)와 'Plus·Pro·Ultra 구독자는 지원 지역(일본 제외)에서 AI 크레딧 구매 가능' 안내가 있어 5·6단계에 한 문장씩 추가, 기준일 2026-12-21로.
- 그대로: Omni Flash 1.2 360p 초당 1·720p 초당 3, 15초·연장 유료, 업스케일(720p·1080p 0/초당 1, 4K Ultra 50/초당 5), Veo 3.1 Lite 10/5, 50/200/1,000/10,000/25,000, 피크 UTC 14~17시, 한국 보이는 워터마크(Ultra 20x 제외), Flow 18세 이상.
- 확인 못 함: Lower Priority 모드의 실제 대기 시간.
