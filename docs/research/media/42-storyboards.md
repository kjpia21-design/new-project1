# media/42 Storyboards and shot lists (E5, 2026-11-06)
Fetched one page at a time with plain curl (default options, -L, no UA change).
- support.google.com/gemini/answer/14286560?hl=en (200): generate/edit images with Gemini Apps; Nano Banana 2 (Flash/Pro model selected), Nano Banana 2 Lite (Flash-Lite, not for multiple reference images or multiple edits), Nano Banana Pro for paid subscribers via "Redo with Pro" (not available once daily Nano Banana 2 quota reached); key features: character consistency, local edits, better text rendering, instruction following; download 2K with Google AI plan, 1K without; export to Docs; generate: sidebar > Images > template or prompt; edit: Library > open image > Chat under image, or upload image(s); editing not for under 18; generating needs 13+ (18+ for generate and edit with personal account); prompt tips (start with draw/generate/create, style, subject/action/setting); ToS + Prohibited Use Policy, do not violate others' copyright or privacy rights, use discretion before relying on/publishing; work/school accounts may have different terms; images may be removed on possible policy violation.
- support.google.com/gemini/answer/16047321?hl=en (200): Gemini Canvas creates/edits doc, app, slides, code; start via Add Files > Canvas; specify format (e.g. slide deck) in prompt; "Select & ask" edits. No storyboard feature on the page.
- support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them (200): artifacts open beside chat; Design template = visuals, mockups, prototypes, one-pagers, landing pages; ask in any chat, Output > template, or Artifacts tab; Free/Pro/Max/Ultra/Team/Enterprise; requires Create and edit files setting; designs export .zip/PDF/PowerPoint/standalone HTML; Docs/Slides/Design on by default (Enterprise default Oct 15 2026).
- help.openai.com/en/articles/8932459 (image creation) and /9930697 (canvas): both 403 on plain request. ChatGPT image/Canvas NOT confirmed; tutorial makes no ChatGPT claims.
- learn.chatgpt.com/ and /learn/imagegen(.md): 200 but developer-oriented link lists only; not used for claims.
- Not confirmed: Gemini daily image limits; whether aspect ratio (e.g. 9:16) in prompt is honored; whether Claude generates photo-style raster images; any storyboard-specific template in any tool; Veo/video features (covered by media/34).
- Site's own advice (not official): outline then shot-list table, character sheet pasted in each prompt, rough frames for key shots only, one change at a time, rights check (likeness consent, no named-artist styles), test shoot, professional review beyond hobby.
- Links: media/13, media/34, media/38, basics/09, basics/10 (both languages). Nothing generated or run; no screenshots. Build: npx astro build --outDir /tmp/build-e5.

## 2026-12-07 재확인
- 다시 연 출처: Gemini 이미지 도움말(14286560), Gemini Canvas(16047321), Claude 아티팩트(9487310, 정상 로드).
- 변경(EN/KO): 공식 페이지 표의 캐릭터 일관성(Nano Banana 'subject consistency', Pro는 더 높음), 편집(별도 'local edits' 이름 없음), 글자('reliable text rendering'), 결과물(2K/1K 문구 삭제) 수정, 문제 해결의 글자 문구 수정.
- Claude Design 원페이저 단계는 도움말과 일치(대화에서 요청 또는 Artifacts 탭). 독립 사이트 종료(2026-12-14)는 이 단계에 영향 없음.

## 재점검 2026-12-14
- Nano Banana 3 반영: Gemini 표 3행·해상도, 문제 해결 제목·해결에서 Redo with Pro 삭제. 출처에 NB3 블로그 추가. 상세: recheck-2026-12-14.md

## 2026-12-28 재점검
- 읽은 URL: support.google.com/gemini/answer/14286560; blog.google Nano Banana 3 두 글; support.claude.com 9487310·17153992(아티팩트).
- 바뀐 것(EN/KO): 아티팩트 도움말의 디자인 내보내기 형식이 .zip, PDF, PNG, 독립 HTML로 바뀜(PowerPoint 빠짐) → Claude 아티팩트 행 수정.
- 그대로: 다운로드 1K/2K, Docs로 내보내기, subject consistency·여러 이미지 업로드.
