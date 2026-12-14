# media/38 Product photos for an online store (B1, 2026-11-04)
Fetched one page at a time with plain curl (default options, -L, no UA change); all returned HTTP 200 and were read as text.
- support.google.com/gemini/answer/14286560: Nano Banana 2 (local edits, character consistency, better text rendering, multiple reference images; download 2K with Google AI plan / 1K without); edit = edit a Gemini-generated image, upload an image and ask for edits, or upload several images for a new one; steps gemini.google.com > Open Sidebar > Library > image > Chat > prompt > Submit (or upload from device); editing unavailable under 18; personal account 18+ to generate and edit; ToS + Prohibited Use Policy, don't violate copyright/privacy, use discretion; work/school accounts may differ; Nano Banana 2 Lite not designed for multiple references/edits; Download full size / Export to Docs.
- learn.chatgpt.com/docs/image-generation: attach reference image to edit; select an area and describe change; say what changes and what stays; adjust one element at a time; multiple reference images identified by order (example: image 1 product photo, image 2 style); likeness: confirm permission; ask for original treatment, not imitation of brands; credit to OpenAI optional; follow organization guidelines and OpenAI usage policies; web availability/limits depend on plan and workspace.
- support.claude.com/en/articles/9002504-can-claude-produce-images (dated March 16, 2026): Claude does not generate photos or illustrations; builds diagrams/charts/interactive visuals with HTML/SVG (beta); can view and analyze uploaded images.
- Unconfirmed: any sales platform's (marketplace) image rules (not read; tutorial only tells readers to check); consumer-protection / AI-labeling rules by country; ChatGPT age/plan rules and download formats for edits; whether edited images keep resolution or carry AI labels/watermarks; mobile steps; ChatGPT area-select UI steps. Photo-shooting tips in step 1 are the site's own suggestions, labeled as such.
- Links: media/36, media/11, media/30, basics/05, 09, 10. Build: npx astro build --outDir /tmp/build-b1.

## 2026-12-07 재확인
- 다시 연 출처: Gemini 이미지 도움말(14286560), learn.chatgpt.com image-generation, Claude 9002504.
- 변경(EN/KO): 2K/1K 다운로드 문구, 'local edits' 관련 용어·비교표·빠른 참조 수정. Nano Banana 2 다중 참고 이미지 문구는 그대로 유효.

## 재점검 2026-12-14
- 다운로드 해상도(1K/2K) 반영, 여러 참고 이미지 문장을 현재 도움말 표현으로 수정(Nano Banana 3). 상세: recheck-2026-12-14.md
