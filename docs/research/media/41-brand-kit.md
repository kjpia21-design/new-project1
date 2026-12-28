# media/41 Brand kit (D3, 2026-11-05)
Fetched one page at a time with plain curl (default options, -L, no UA change).
- support.claude.com/en/articles/14604416-get-started-with-claude-design (200): Claude Design = designs, interactive prototypes, one-pagers by chatting; one of the templates to start an artifact; used in a conversation (Output > Design), Artifacts tab, Claude Code (/design), iOS/Android app; available Free/Pro/Max/Ultra/Team/Enterprise, on by default; Enterprise on by default Oct 15 2026; standalone claude.ai/design closes Dec 14 2026; guide assumes org design system already set up and new projects inherit it; context: screenshots, images, existing assets, "make it look like this"; good prompt = goal, layout, content, audience; refine via chat (broad), inline comments (targeted), direct edit (quick visual); known issue: comments can disappear, paste feedback into chat; color picker tells whether text contrast against background is good or poor (keyboard section).
- support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them (200, read for media/40 on 2026-11-04, reused): export per template; Designs to .zip/PDF/PowerPoint/HTML.
- support.claude.com/en/articles/14044328: 404 (guessed URL, not used).
- canva.com/help/brand-kit/, canva.com/help/canva-brand-kit/, canva.com/brand/brand-kit/: all 403. Canva brand kit NOT confirmed; tutorial makes no Canva claims.
- Not confirmed: whether personal (non-org) accounts can save a brand kit as a reusable design system in Claude Design; color/hex export format; usage limits specific to Claude Design (not re-read); any tool checking trademark/copyright/font licenses.
- Site's own advice (not official): 2-3 directions first, one change at a time, 3-5 colors with jobs, font license check, trademark search, print test, professional review. No contrast ratio numbers cited (not fetched).
- Links: media/35, claude/c20, basics/09, media/40. Nothing generated or run; no screenshots. Build: npx astro build --outDir /tmp/build-d3.

## 2026-12-07 재확인
- 다시 연 출처: Claude Design 도움말(14604416), 아티팩트(17153992), Claude 변경 기록 'Claude Design has moved into Claude'(2026-12-01).
- 변경(EN/KO): 출처에 변경 기록 추가. '독립 버전' 행에 아티팩트 유형으로 이동, 12/14 종료, 'Move to Claude'(유료 플랜 단계적 제공)·ZIP 다운로드, 채팅·댓글 미이전 추가. '내보내기' 행을 Design 도움말 기준(.zip, PDF, PPTX, Google Slides, 독립 HTML, 다른 도구로 보내기)으로 수정. 한도 미확인 문구를 '같은 사용 한도에 포함'으로 수정. 'Claude Design이 안 보여요' 해결에 독립 사이트 대신 Claude 안(Output > Design, Artifacts 탭)에서 찾으라는 안내 추가.

## 2026-12-28 재점검
- 읽은 URL: support.claude.com 14604416(curl), 9487310; claude.com/changelog 2건; support.google.com/gemini/answer/19038835; canva.dev list-brand-kits, brand-templates; apps.apple.com Canva.
- 바뀐 것(EN/KO): Claude Design 내보내기 행을 Share > Export의 HTML·PDF·PNG·ZIP("More formats")과 Canva·Gamma·Miro 등 다른 도구 보내기로 수정(PPTX·Google Slides 빠짐).
- 그대로: 스타일(18세 이상, History 켜기, Library > Styles, @스타일 이름, 공유는 개인 계정), Brand Kit은 Canva Pro·Business·Enterprise(canva.dev), 독립판 종료·이동 안내.
- 확인 못 함: canva.com 도움말(403).
