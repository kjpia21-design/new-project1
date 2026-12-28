# media/35 Logo and icon drafts (U4, 2026-11-02)
Fetched one page at a time with curl.
- support.claude.com/en/articles/14604416-get-started-with-claude-design: designs, prototypes, one-pagers via chat; plans Free..Enterprise; 4 prompt elements goal/layout/content/audience; ask 2-3 variations; chat / inline comments / canvas edit; Export: .zip, PDF, PPTX, Google Slides, standalone HTML, send to tools (Canva, Gamma, etc.), handoff to Claude Code; shared usage limits; known limits (comments may not appear). The page does NOT mention "logo", PNG or SVG export.
- support.google.com/gemini/answer/14286560: Nano Banana 2 features (character consistency, local edits, better text rendering); sidebar > Images; Library > image > Chat to edit; Download full size (2K with Google AI plan, 1K without); Export to Docs; 18+ to generate and edit, 13+ generate only (personal account); ToS + Prohibited Use Policy, don't violate copyright/privacy, use discretion; work/school accounts may differ. No statement on logos, transparency, vector, ownership.
- learn.chatgpt.com/docs/image-generation: prompt elements, one-element-at-a-time edits, area selection, keep text short in quotes, finish dense/production-critical typography in a design tool, ask for original treatment instead of imitating brands, credit optional, follow org guidelines and usage policies.
- uspto.gov/trademarks/basics/what-trademark: trademark = word/phrase/symbol/design identifying source of goods/services; rights tied to use with specific goods/services; creative/unique marks easier to protect; rights by use are geographically limited. (US source only; used as general explanation.)
- Not confirmed: logo-specific features in any tool; SVG/transparent PNG output; ownership/trademark registrability of AI-generated logos under each service's terms (terms pages not opened); Korea trademark guidance (kipris.or.kr connection failed through proxy, not bypassed); ChatGPT download/format steps.
- Built on media/30, claude/c20, basics/09 (copyright guidance not re-fetched). Build: npx astro build --outDir /tmp/build-u4.

## 2026-12-07 재확인
- 다시 연 출처: Claude Design 도움말(14604416), Claude 변경 기록 'Claude Design has moved into Claude'(2026-12-01), Gemini 이미지 도움말(14286560), learn.chatgpt.com image-generation. USPTO는 재열람 안 함.
- 변경(EN/KO): 출처에 변경 기록 추가, '먼저 확인할 조건' Aside에 'Design은 아티팩트 유형으로 Claude 안에 있고 claude.ai/design 독립 버전은 2026-12-14 종료' 추가·기준일 갱신. Gemini 2K/1K 다운로드·'로컬 편집'·'지원 언어 전반 글자 표현' 문구 수정(도움말에서 사라짐).
- 그대로 확인: Design 도움말에 'logo' 없음, PNG/SVG 내보내기 없음(.zip, PDF, PPTX, Google Slides, 독립 HTML), 플랜 Free~Enterprise, 같은 사용 한도.

## 재점검 2026-12-14
- Nano Banana 3 반영(글자 표현 문장, 다운로드 해상도 1K/2K, 18세 조건). Claude Design 도움말·변경 기록 동일. 상세: recheck-2026-12-14.md

## 2026-12-28 재점검
- 읽은 URL: support.claude.com 14604416(curl로 원문 확인), 9487310·17153992; claude.com/changelog 2건; support.google.com/gemini/answer/14286560; learn.chatgpt.com/docs/image-generation(.md); uspto.gov what-trademark.
- 바뀐 것(EN/KO): ① Claude Design 내보내기가 Share > Export의 HTML·PDF·PNG·ZIP("More formats")과 다른 도구 보내기(Canva·Gamma·Miro 등), "Hand off to Claude Code"로 바뀜(PPTX·Google Slides 없음) → 표 '결과 꺼내기' 수정, 'PNG 없음' 문장 수정. ② Gemini 이미지 도움말이 투명 배경 요청 시 투명 PNG로 내려받아진다고 안내(벡터는 언급 없음) → 표 '로고, SVG, 투명 배경' 행, 설명 문단, 아이콘 단계, 문제 해결 원인·해결 수정.
- 그대로: Claude Design 플랜 Free~Enterprise, 같은 사용 한도 공유, 독립판 2026-12-14 종료; Gemini 다운로드 1K/2K, 18세 이상 편집·NB3.
