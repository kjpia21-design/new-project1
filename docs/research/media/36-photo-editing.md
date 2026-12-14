# media/36 Photo editing (V5, 2026-11-02)
Fetched one page at a time with plain curl (default options, no UA change); all returned HTTP 200.
- support.google.com/gemini/answer/14286560: Nano Banana 2 (local edits, character consistency, text rendering; download 2K with Google AI plan / 1K without); edit = edit a Gemini-generated image, upload an image and ask for edits, or upload several images for a new one; steps: gemini.google.com > Open Sidebar > Library > image > Chat > prompt > Submit (or upload from device); editing unavailable under 18; personal account 18+ to generate and edit, 13+ generate only; ToS + Prohibited Use Policy, don't violate copyright/privacy, use discretion; work/school accounts may differ; Nano Banana 2 Lite not designed for multiple edits; Nano Banana Pro "Redo with Pro" for paid subscribers.
- learn.chatgpt.com/docs/image-generation: attach reference image to edit; select an area and describe change; say what changes and what stays; one element at a time; multiple reference images by order; short quoted text; likeness: confirm permission; original treatment not imitation; credit optional; follow org guidelines and usage policies; web availability/limits depend on plan and workspace.
- support.claude.com/en/articles/9002504-can-claude-produce-images (updated March 16, 2026): Claude does not generate photos or illustrations; builds diagrams/charts/interactive visuals with HTML/SVG (beta); can view and analyze uploaded images.
- support.claude.com/en/articles/8241126-uploading-files-to-claude (July 23, 2026): image formats JPEG/PNG/GIF/WebP; up to 20 files per chat; image dimensions up to 8000x8000; use 1000x1000+ images.
- Not confirmed: ChatGPT age/plan rules and download formats for edits; whether any tool keeps EXIF/resolution of edited originals; Gemini/ChatGPT output watermarking or provenance labels (not read); ownership/terms pages not opened; mobile app steps (only the Computer tab read); specific ChatGPT area-select UI steps.
- Links: media/30, media/35, media/12, basics/05, 09, 10. Build: npx astro build --outDir /tmp/build-v5.

## 2026-12-07 재확인
- 다시 연 출처: Gemini 이미지 도움말(14286560), learn.chatgpt.com image-generation, Claude 9002504('이미지 생성 도구처럼 사진·일러스트를 만들지 않음', HTML·SVG 도식은 베타), Claude 업로드 8241126(JPEG/PNG/GIF/WebP, 20개, 8000x8000, 1000x1000 권장).
- 변경(EN/KO): 2K/1K 다운로드 문구, 'local edits'를 Nano Banana 2 기능으로 소개한 부분(용어·비교표·빠른 참조·문제 해결), 'Nano Banana 2로 편집' → 'Nano Banana로 편집'.

## 재점검 2026-12-14
- Gemini 도움말에 다운로드 해상도 표 재등장(요금제 없음 1K, Plus·Pro·Ultra 2K) → 표·문제 해결 수정. Claude 업로드 한도 동일. 상세: recheck-2026-12-14.md
