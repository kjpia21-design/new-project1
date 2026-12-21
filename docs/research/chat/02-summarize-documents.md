# 02. 회의록·긴 문서 요약, 할 일 뽑기

## 핵심 사실
- 업로드 가능 형식: PDF, DOCX, CSV, TXT, HTML, ODT, RTF, EPUB, JSON, XLSX(XLSX는 코드 실행·파일 생성 켜기 필요), 이미지(JPEG/PNG/GIF/WebP). (출처: https://support.claude.com/en/articles/8241126-upload-files-to-claude)
- 채팅 업로드: 파일당 500MB, 채팅당 최대 20개, PDF 최대 1000쪽. PDF 100쪽 이하는 텍스트와 시각 요소 분석, 101~1000쪽은 텍스트만, 1000쪽 초과는 거부("Uploaded file is too large"). 비PDF 문서는 텍스트만 추출(내장 이미지 못 읽음). (출처: https://support.claude.com/en/articles/8241126-upload-files-to-claude)
- 프로젝트 파일은 파일당 30MB, 개수 무제한이나 전체 내용이 컨텍스트 윈도우에 들어가야 함. (출처: https://support.claude.com/en/articles/8241126-upload-files-to-claude)
- 컨텍스트 윈도우는 모델별: 유료 플랜 최신 모델은 최대 1M 토큰, 그 외 500K 또는 200K. 일부는 응답용으로 예약. 코드 실행이 켜져 있으면 한계 근처에서 이전 메시지를 자동 요약(전체 기록은 보존). (출처: https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work)
- 사용량 절약: 길어지면 새 대화, 프로젝트 지침은 짧게, 안 쓰는 프로젝트 파일 제거, 불필요한 확장 사고·커넥터·웹 검색 끄기. (출처: https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work)
- 프로젝트: 지식에 문서를 올려 모든 대화에서 배경으로 사용, 유료는 RAG로 용량 확장. (출처: https://support.claude.com/en/articles/9517075-what-are-projects, C05 노트)
- 긴 문서는 위, 질문은 아래, <documents> 구조. (출처: C04 노트의 공식 가이드)
- Word 문서 변환·요약 등 파일 출력: .docx/.pptx/.xlsx/PDF 생성 가능, 파일당 30MB. (출처: https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude)

## 따라하기 절차
회의록 붙여넣기/업로드 → 구조화 요약(결정·할 일 표: 담당자·기한·근거 문장) → 근거 대조 → 불명확 항목을 "확인 필요"로 표기 → 후속 메일 초안. (필자 구성)

## 확인 못 함
- 업로드 파일이 컨텍스트/사용량에 어떻게 계산되는지 공식 문서에 설명 없음(U4).
- 음성 파일 업로드는 지원 형식에 없음(U1); 녹음→텍스트는 media/14에서 다룸.
- ChatGPT 업로드 한도: 열람 불가(openai.com 403).
- Gemini 업로드 한도(원문 확인 2026-10-10): 프롬프트당 10개, 동영상 외 100MB·동영상 2GB; 컨텍스트 32k/128k/1M(약 1,500쪽) (https://support.google.com/gemini/answer/14903178 , https://support.google.com/gemini/answer/16275805). PDF 쪽수·긴 대화 처리·프로젝트 파일은 미확인.

## 출처 목록
- https://support.claude.com/en/articles/8241126-upload-files-to-claude / https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work / https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude / Projects / Prompting best practices — 확인일 2026-10-10

## 6단계 재점검 (2026-10-10)
- 새 출처: OpenAI 공식 문서 사이트 learn.chatgpt.com(developers.openai.com의 llms.txt가 "ChatGPT product documentation"으로 안내)과 developers.openai.com. help.openai.com은 여전히 403.
- 확인: 프로젝트는 채팅·파일·지침을 묶고, Sources 절에 올린 파일을 프로젝트 채팅이 공유함 (https://learn.chatgpt.com/docs/projects.md). ChatGPT는 파일 요약·분석 요청을 지원 (https://learn.chatgpt.com/docs/use-chatgpt.md).
- 확인(API 한정): Responses API 파일 입력은 파일당 50MB, 요청 합계 50MB (https://developers.openai.com/api/docs/guides/file-inputs.md). 앱 한도와 같다는 근거는 없어 참고로만 표기.
- 여전히 못 찾음: ChatGPT 앱의 업로드 개수·파일 크기·PDF 쪽수·컨텍스트 토큰·긴 대화 처리. 두 문서 사이트에 수치 없음.
- 본문 변경: 요약 문장과 빠른 참조표의 ChatGPT 열을 "공식 도움말에서 확인하세요"에서 확인한 내용/찾지 못함으로 교체. 표 구분선 열 수 오류도 고침. 채워진 빈칸 1(프로젝트 파일), 부분 보강 1(업로드), 남은 빈칸 4.

## 재점검 (2026-10-12)
- 출처 페이지를 다시 읽었고 본문과 어긋나는 내용 없음(변경 없음).

## 재점검 (2026-10-19)
- Claude(업로드 500MB/20개/PDF 1000쪽, 프로젝트 30MB, 1M/500K/200K 컨텍스트, 사용량 크레딧 용어), Gemini(10개/100MB/동영상 2GB, 32K/128K/1M), ChatGPT API file-inputs(50MB) 모두 본문과 일치. 변경 없음.

## 재점검 (2026-10-26)
- 업로드(채팅 20개·500MB·PDF 1000쪽/100쪽 기준, 프로젝트 파일 30MB), 사용량 한도(1M/500K/200K), Projects(Free 5개, RAG 최대 10배는 유료), best practices를 다시 읽음. 변경 없음.


## 재점검 2026-12-14
- 이번 재점검에서 출처를 다시 읽고 lastVerified를 2026-12-14로 바꿈. 본문 수정 없음.
- 공통으로 다시 읽은 출처: support.claude.com 8241126(업로드 20개·500MB·1000쪽), 11101966(음성 모드 전 플랜, 영어 외 베타, 웹·데스크톱·모바일), 10684626, 9517075; support.google.com/gemini 14903178(10개·100MB·영상 2GB), 15274899(Live는 웹 앱 불가, Gem 사용 불가), 14579026(한국·한국어 지원), 13695044(Customize > Connectors, History 꺼지면 연결 앱 제한), 15637730·16598625(지침 경로, 기억은 미국만); learn.chatgpt.com use-chatgpt, projects, features/voice(데스크톱 앱), web-search.md, image-inputs.md, personalize.

## 2026-12-21 점검

- 읽은 곳: learn.chatgpt.com/docs/use-chatgpt(.md 포함)가 get-started-with-chatgpt로 리다이렉트됨(WebFetch는 404, curl -L로 확인), developers.openai.com 파일 입력, help.openai.com 8555545, Claude 8241126·8606394·11647753·12111783·9517075, Gemini 14903178·16275805, learn.chatgpt.com projects, platform.claude.com 모델 개요·프롬프트 가이드
- 바뀐 것(영어·한국어 동일): 출처의 "Use ChatGPT" 항목을 "Get started with ChatGPT"(https://learn.chatgpt.com/docs/get-started-with-chatgpt)로 바꿈(영어·한국어). 본문 수치(업로드 500MB/20개/1,000쪽, Gemini 10개/100MB/2GB, 컨텍스트 32K/128K/1M, ChatGPT 512MB·80개/3시간·무료 하루 3개, API 파일 50MB)는 그대로 맞음.
- 확인 못 한 것: ChatGPT 앱의 PDF 쪽수 한도·컨텍스트 수치, Gemini 프로젝트 파일 한도는 여전히 공식 페이지에 없음.
