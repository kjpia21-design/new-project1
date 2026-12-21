# basics/11 목적별 도구 고르기 조사 노트 (2026-10-31)

길잡이 편이라 새 사실은 최소화. 사이트 기존 편 링크를 중심으로 하고, 무료 시작 여부만 공식 페이지에서 확인했다 (curl 한 페이지씩).

## 열어 본 공식 URL과 확인한 사실
- https://claude.com/pricing : Free $0, "Limited usage every 5 hours and every week", 웹·데스크톱·모바일 채팅, 웹 검색·파일 생성·코드 실행, 메모리, 앱 연결, 아티팩트, Claude Design·Slides·Docs. Pro는 "Everything in Free, plus" Claude Code, Projects 등. Pro $17(연)/$20(월), Max $100, Ultra $200(본문엔 가격 안 씀).
- https://learn.chatgpt.com/docs/pricing : "ChatGPT Work and Codex are included in your ChatGPT Free, Go, Plus, Pro, ..." Free $0, Go $8, Plus $20, Pro $100~(100/200/500).
- https://gemini.google/subscriptions/ : Free $0 / 구글 계정. Gemini 앱, 이미지 생성·편집, Deep Research, Gemini Live, Canvas, Gems, Flow, Gemini Notebook, 저장 공간 15GB. AI Plus $4.99, AI Pro $19.99 등.
- https://www.deepl.com/en/pro : 요금제 표에 "Free version" 열이 있음(월 50,000자 등은 media/26 노트). 이번 텍스트 추출에서는 Individual €7.49(연 결제), 300,000자, 파일 3건 확인. 한국 화면은 아님.
- https://docs.github.com/en/copilot/get-started/plans : Copilot Free 존재("limited access ... at no cost"), 개인 개발자 전용(조직·엔터프라이즈 접근이 없는 경우).

## 사이트 내 다른 편에서 가져온 것 (이번에 공식 페이지를 다시 열지 않음)
- Perplexity 무료(Standard), Gamma 무료 플랜, Suno 무료, Cursor 등: 본문에서 "해당 편 참고"로 처리하고 사실 단정 안 함.
- 링크 대상은 모두 `src/content/docs` 에 존재하는 페이지만 사용 (링크 검사 스크립트로 확인).

## 확인하지 못한 것
- Perplexity, Gamma, Suno, Cursor, Canva의 현재 무료 플랜 조건 (이번에 열지 않음).
- 한국 기준 무료 제공 여부, 한국어 품질.
- 도구 품질 순위는 의도적으로 다루지 않음.

## 다른 편과의 관계 (내 범위 밖, 보고용)
- basics/08 은 Claude Max를 "$100부터($100 또는 $200)"라고 쓰는데, 2026-10-31 claude.com/pricing 에는 Max $100(5x)과 별도 Ultra $200이 있음. 08 갱신 후보.
- basics/index.mdx 의 "8편" 문구와 설명이 11편으로 늘어난 현재와 맞지 않음(담당자가 index 갱신 필요).


## 재점검 2026-12-14
- 재열람: claude.com/pricing, learn.chatgpt.com/docs/pricing, gemini.google/subscriptions/, deepl.com/en/pro(무료 월 5만 자·파일 1개 5MB), docs.github.com Copilot plans(Copilot Free), Gemini 18560919(Gems 12-17 삭제). 내용 변화 없음, 기준일 2026-10-31/11-28 → 2026-12-14.
- 수정(내부 일관성): "한국 가격은 22편" → 22편은 원화 가격을 싣지 않으므로 "요금 비교는 22편, 한국 App Store 가격은 8편"으로.

## 2026-12-21 점검
- 재열람: claude.com/pricing, learn.chatgpt.com/docs/pricing, chatgpt.com/pricing, gemini.google/subscriptions, 18560919, deepl.com/en/pro, docs.github.com Copilot plans.
- 수정(코디네이터 지적 확인): learn.chatgpt.com/docs/pricing가 더 이상 "Work와 Codex가 Free·Go·Plus 등에 포함"이라고 하지 않음. Free·Go는 "GPT-6 Luna at Standard speed in the desktop app, subject to rollout", Plus·Pro·Business는 ChatGPT와 Codex가 사용량을 공유할 수 있다고 안내 → 두 곳 문장 교체.
- 수정: Gems 12-17 삭제 문장을 과거 예정형으로(Google 페이지는 아직 일정표 형태).
- 변동 없음: DeepL Free(50,000자, 파일 1개 5MB, 용어집 1개 5항목), Copilot Free.
