# media/37 Video subtitles (W5, 2026-11-02)
Fetched one page at a time with plain curl (default options, no UA change); all HTTP 200 unless noted.
- support.google.com/youtube/answer/2734796 (Add subtitles & captions): Studio > Subtitles > video > ADD LANGUAGE > ADD; options Upload file (With/Without timing), Auto-sync (transcript must be in a speech-recognition-supported language and the spoken language; not recommended for >1h or poor audio), Type manually; automatic captions only in video's default language.
- support.google.com/youtube/answer/6373554 (Use automatic captioning): ML-generated, quality varies, always review/edit; long language list incl. English, Korean; auto-published if available, may not be ready at upload; failure reasons (processing, unsupported language, too long, poor audio, silence at start, overlapping speakers/languages); live auto captions English only; steps Subtitles > video > More > review/edit/remove.
- support.google.com/youtube/answer/2734705 (Edit or remove captions): edit line + Publish; auto captions need Duplicate and edit > Continue; edit timing in editor; Options > Download subtitles; Delete.
- support.google.com/youtube/answer/2734698 (Supported files): basic formats SubRip .srt, SubViewer .sbv/.sub (plain UTF-8, no markup), MPsub .mpsub, LRC .lrc, Videotron Lambda .cap; SRT example; advanced formats exist (SAMI, RealText etc., not detailed here).
- support.claude.com/en/articles/8241126-uploading-files-to-claude (July 23, 2026): documents PDF, DOCX, CSV, TXT, HTML, ODT, RTF, EPUB, JSON, XLSX; no .srt listed; 500MB/file, 20 files/chat; advice to split large documents.
- Also opened for context only (not cited): answer/13338784 (multi-language audio is separate from auto dubbing), answer/2734799, answer/6289575, answer/15569972 (titles checked).
- Not confirmed: answer/6359740 returned 404; which file format the Studio Download button gives; any max video length for auto captions; whether Claude reads an .srt or a .txt copy correctly (page lists neither .srt nor says SRT-as-txt works); YouTube-side translation/auto-translate of subtitles (not read; the page's "Auto-translate" heading only covers auto captions in the default language); Gemini/ChatGPT subtitle features (not read); pricing/plan limits.
- Links: media/14, media/26, basics/05, basics/09. Build: npx astro build --outDir /tmp/build-w5.

## 2026-12-07 재확인
- 다시 연 출처: YouTube 도움말 2734796(ADD LANGUAGE > ADD > Upload file/Auto-sync/Type manually), 6373554(자동 자막 언어에 한국어, 라이브는 영어만, 안 나오는 이유 목록), 2734705(Duplicate and edit), 2734698(SRT·SBV 등 형식), Claude 업로드 8241126.
- 변경 없음.
