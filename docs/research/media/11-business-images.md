# 11. 업무용 이미지 생성 (Gemini 앱, ChatGPT) — 2026-10-10 기준

> 5단계 원문 대조(2026-10-10): Google 페이지(support.google.com, gemini.google, blog.google)는 curl로 원문을 열어 확인했다. OpenAI·Adobe 페이지는 403/미접속이라 "(검색 요약)" 표시를 유지한다. 아래 핵심 사실 중 Gemini 항목은 "원문 확인"이 우선이다.

## 핵심 사실
- Gemini 웹 앱은 70개 이상 언어, 230개 이상 국가·지역에서 쓸 수 있고 한국어와 대한민국이 목록에 있다. 모바일 앱은 150개 이상 국가, 한국어·대한민국 포함. (검색 요약) https://support.google.com/gemini/answer/13575153?hl=en , https://support.google.com/gemini/answer/14579026
- Gemini 앱 이미지 생성/편집 도움말: Nano Banana 계열 모델. 무료로 쓸 수 있고 Google AI 요금제 가입자는 더 새로운 모델(Nano Banana 2.1/Pro)을 쓴다. 일일 한도가 있다. (검색 요약) https://support.google.com/gemini/answer/14286560 , https://gemini.google/overview/image-generation/
- 이미지 생성·편집 연령 조건은 페이지마다 다르게 요약되어 확인 불확실(13세 이상 vs 18세 이상). 공식 페이지 확인 필요. (검색 요약) 위 동일
- Gemini 도움말은 Google 서비스 약관과 금지된 사용 정책(Prohibited Use Policy) 준수를 명시하고, 생성물을 공개·사용하기 전에 저작권과 개인정보에 대한 판단은 사용자 책임이라고 안내한다. (검색 요약) https://support.google.com/gemini/answer/14286560
- Gemini 생성 이미지에는 보이지 않는 SynthID 워터마크가 들어가고, 보이는 워터마크는 요금제·표면에 따라 다르다(자료끼리 상충). Gemini 앱에 이미지를 올려 Google AI로 만들었는지 확인할 수 있다. Nano Banana Pro 이미지에는 C2PA 메타데이터가 포함된다. (검색 요약) https://blog.google/innovation-and-ai/products/ai-image-verification-gemini-app/ , https://blog.google/innovation-and-ai/products/nano-banana-pro/
- 캐릭터 일관성(여러 이미지에서 같은 인물·캐릭터 유지) 기능 설명이 있다. 실존 인물 생성 규칙은 확인 못 함. (검색 요약) https://support.google.com/gemini/answer/14286560
- ChatGPT: 이용약관상 사용자가 입력(Input)에 대한 권리를 유지하고 출력(Output)을 소유하며, OpenAI는 출력에 대해 가진 권리가 있다면 사용자에게 양도한다. 콘텐츠가 법과 약관을 위반하지 않도록 할 책임은 사용자에게 있다. (검색 요약) https://openai.com/policies/row-terms-of-use/
- 계약상 소유가 곧 저작권 보호를 뜻하지는 않는다는 점은 약관이 해결하지 않는다(검색 요약의 해석). 국가별 AI 생성물 저작권 판단은 다르다. Canva 도움말도 같은 취지를 언급(12편 참고).
- ChatGPT 이미지에는 C2PA 콘텐츠 자격 증명과 SynthID 워터마크가 들어가며, 메타데이터는 플랫폼·편집·스크린샷 과정에서 제거될 수 있다. openai.com/verify로 확인 가능. (검색 요약) https://help.openai.com/en/articles/8912793-c2pa-in-chatgpt-images
- ChatGPT 무료 플랜은 이미지 생성에 별도 사용 한도가 있고 구체적 수치는 공식 페이지에 없다. (검색 요약) https://help.openai.com/en/articles/9275245-chatgpt-free-tier-faq
- OpenAI 사용 정책: 동의 없이 실존 인물의 초상(사실적 이미지·음성)을 혼동 가능한 방식으로 쓰는 것을 금지. 서비스 약관: 이미지 입력으로 사람을 식별하거나 동의·권리 없이 초상을 재현하는 것을 금지. GPT-4o 이미지 소개글: 실존 인물이 맥락에 있을 때 제한 강화. (검색 요약) https://openai.com/policies/usage-policies/ , https://openai.com/policies/service-terms/ , https://openai.com/index/introducing-4o-image-generation/
- 대안: Adobe Firefly는 자사 모델이 Adobe Stock·저작권 만료 콘텐츠로 학습되어 "상업적으로 안전"하다고 설명하나 베타 기능은 개인용으로 제한될 수 있고, 한국어 도움말 여부는 확인 못 함. (검색 요약) https://www.adobe.com/products/firefly.html , https://helpx.adobe.com/in/firefly/how-to/introduction-to-firefly.html

## 따라하기 절차
1. Gemini 앱(웹/모바일)에서 로그인, 이미지 만들기 선택(메뉴 이름은 화면 안내 따름).
2. 구체적 프롬프트(주제, 용도, 비율, 분위기, 텍스트 최소화)로 생성, 이어서 대화로 수정 요청.
3. 결과 저장 전 점검: 실존 인물/로고/캐릭터 포함 여부, 글자 깨짐, 라벨(AI 생성 표시) 결정.

## 확인 못 함
- Gemini/ChatGPT 이미지의 상업적 이용을 직접 허용하는 문장의 원문(약관 전문 미열람).
- 한국에서의 요금제 가격과 무료 일일 한도.
- 이미지 생성 연령 조건 최종값.
- 정확한 메뉴·버튼 이름.

## 출처 목록
- https://support.google.com/gemini/answer/14286560 (확인일 2026-10-10, 검색 요약)
- https://support.google.com/gemini/answer/13575153 (검색 요약)
- https://gemini.google/overview/image-generation/ (검색 요약)
- https://blog.google/innovation-and-ai/products/ai-image-verification-gemini-app/ (검색 요약)
- https://openai.com/policies/row-terms-of-use/ (검색 요약)
- https://openai.com/policies/usage-policies/ (검색 요약)
- https://help.openai.com/en/articles/8912793-c2pa-in-chatgpt-images (검색 요약)
- https://help.openai.com/en/articles/9275245-chatgpt-free-tier-faq (검색 요약)
- https://www.adobe.com/products/firefly.html (검색 요약)

## 5단계 원문 대조 결과 (2026-10-10)
원문 확인(Google):
- Gemini 웹 앱: 70개 이상 언어, 230개 이상 국가·지역, 목록에 Korean과 South Korea 있음 (13575153). 모바일 앱 수치(150개국)는 이번에 확인하지 않음 → 본문에서 사용 안 함.
- 이미지 도움말(14286560): 모델은 Nano Banana 2(기본), 유료 구독자는 Nano Banana Pro로 "Redo with Pro"(More 메뉴), Nano Banana 2 Lite도 있음. 컴퓨터에서 gemini.google.com → 왼쪽 위 Open Sidebar → Images. 편집은 Library에서 이미지 선택 → Chat. 다운로드는 "Download full size", 해상도는 Google AI 요금제 2K, 없으면 1K. 일일 한도(quota)가 있으나 수치 없음.
- 연령: 이미지 생성은 13세(또는 해당 국가 연령) 이상, 이미지 편집은 18세 이상 (개인 계정). 검색 요약의 "상충" 해소.
- 약관: Google 서비스 약관·금지된 사용 정책 동의, "타인의 저작권·개인정보 권리를 침해하지 말 것, 생성물을 쓰기·게시 전 재량으로 판단" 문구.
- 소개 페이지(gemini.google/overview/image-generation): Nano Banana 2 무료, Nano Banana 2.1은 Google AI 요금제. 도움말(2 / Pro)과 모델 이름 불일치 → 본문에서 둘 다 언급하되 단정하지 않음. 보이지 않는 SynthID와 보이는 워터마크를 쓴다고 설명. 도구 메뉴 "Create images" 안내.
- 검증 블로그: 이미지를 Gemini에 올려 Google AI 생성 여부 확인(SynthID), Nano Banana Pro 이미지에 C2PA 메타데이터.
수정한 사실: 연령 조건 확정, 메뉴 경로(Images, Library, Redo with Pro) 채움, 모델 이름과 무료/유료 구분 서술 교정, 보이는 워터마크 서술을 소개 페이지 문구로 교정(적용 범위는 미확인).
미확인(403): OpenAI 이용약관, 사용 정책, 서비스 약관, C2PA 도움말, 무료 FAQ, GPT-4o 이미지 소개글 → 본문에 "검색 결과 기준, 원문 미확인"으로 표시. Adobe Firefly 페이지는 미열람.
Aside: "확인 중인 튜토리얼" 제거, 대신 "ChatGPT·Adobe 부분은 원문 미확인" 안내로 구체화.

## 6단계 재점검 (2026-10-10)
- 출처: learn.chatgpt.com/docs/image-generation.md, developers.openai.com/api/docs/guides/content-provenance.md, learn.chatgpt.com/docs/pricing.md, 한국 App Store 등록 페이지(OpenAI OpCo, LLC). openai.com/policies/*, help.openai.com, adobe.com은 403.
- 확인: ChatGPT 웹에서 이미지 생성·편집(참고 이미지 첨부), 웹의 이미지 가용성·한도는 플랜·워크스페이스 설정에 따름. 실존 인물은 허락 확인, 특정 브랜드·작가 모방 대신 원본 느낌 요청, OpenAI 표기(크레딧) 불필요, 조직 지침과 OpenAI 사용 정책 준수.
- 확인: 출처 신호는 C2PA Content Credentials(이미지)와 SynthID(이미지·오디오). C2PA는 편집·변환·공유로 제거될 수 있고 SynthID는 미디어에 내장. 확인 도구 openai.com/verify 및 Content provenance API. `not_detected`는 OpenAI가 만들지 않았다는 뜻이 아님. 눈에 보이는 워터마크·라벨은 별개.
- 확인: 가격 Free $0 / Go $8 / Plus $20 (Pricing 문서). 한국 App Store: 언어 목록에 한국어, Go ₩13,000, Plus ₩29,000.
- 못 찾음: OpenAI 이용약관의 출력물 소유 조항 원문, 사용 정책 문구, 무료 플랜 이미지 생성 한도 숫자, 보이는 워터마크 유무, Adobe Firefly 전반.
- 본문 변경: Aside를 "OpenAI 약관 원문과 Adobe Firefly는 확인하지 못했어요"로 축소해 유지, 출처에서 help.openai.com 두 건 삭제(원문 미열람, 대체 출처로 교체). 채워진 빈칸 6(한국 이용, 무료 한도 성격, 인물 지침, ChatGPT 비교 단계, C2PA 설명, 확인 도구), 남은 빈칸 4(약관 소유, 사용 정책 원문, 무료 한도 숫자, Firefly). Aside는 지우지 않고 남은 항목만 적음.

## 7단계 재점검 (2026-10-12)
- Google·OpenAI(learn.chatgpt.com, developers.openai.com)·App Store 재열람. 본문과 충돌하는 변경 없음(모델명 Nano Banana 2/Pro/2.1, 연령, 한도 체계, 가격 Free/Go/Plus, 한국 인앱 가격 동일). 도움말에 Nano Banana 2 Lite 추가 언급. 미확인 항목(openai.com 정책·약관, Adobe)은 그대로.

## 재점검 (2026-10-19)
- Google(14286560, 13575153, gemini.google/overview/image-generation, blog.google 검증글), learn.chatgpt.com(image-generation, pricing), developers.openai.com content-provenance, 한국 App Store를 다시 열었다. 본문과 충돌 없음(Nano Banana 2/Lite/Pro/2.1, 연령 13/18, Images·Library·Redo with Pro 경로, Free $0/Go $8/Plus $20, 한국 인앱 Go ₩13,000·Plus ₩29,000). 참고: 한국 App Store에 Pro 100/200/500(₩159,000/₩299,000/₩790,000) 항목이 새로 보이나 본문은 Pro를 다루지 않아 변경 없음. openai.com 정책·약관, adobe.com은 계속 접근 불가. 본문 변경 없음, lastVerified만 갱신.

## 재확인 2026-10-26
- Gemini 이미지 도움말(14286560), 웹 앱 제공 국가(13575153), 소개 페이지, Google 검증 블로그, ChatGPT 이미지·Pricing 문서(Free $0/Go $8/Plus $20), OpenAI provenance 문서, 한국 App Store(Go ₩13,000, Plus ₩29,000)를 다시 열어 본문과 일치함을 확인. 변경 없음. 도움말에 Nano Banana 2 Lite(Flash-Lite 선택 시) 설명이 추가되어 있음(본문 영향 없음). openai.com·adobe.com 3건은 여전히 미확인.

## 2026-12-07 재확인
- 다시 연 출처: Gemini 이미지 도움말(14286560), 웹 앱 언어·국가(13575153, 70개+ 언어·230개+ 국가, 한국 포함), 소개 페이지(Nano Banana 2 무료, 2.1은 Google AI 요금제), learn.chatgpt.com image-generation·pricing(Free $0/Go $8/Plus $20), developers.openai.com content-provenance, 한국 App Store(Go ₩13,000, Plus ₩29,000).
- 변경: 도움말에서 요금제별 다운로드 해상도(2K/1K) 문구가 사라짐 → 7단계 문장 수정(EN/KO). 모델은 Nano Banana Lite/2/Pro 그대로.
- 참고(본문 미반영): learn.chatgpt.com 문서가 'ChatGPT Work and Codex' 공용 문서로 바뀌어 이미지 생성이 gpt-image-2·Codex 사용 한도 기준으로 설명되고, Pricing FAQ에 'Image generation isn't available on the Free plan'이 있음. 적용 범위(일반 ChatGPT 채팅인지)가 불분명해 본문에 넣지 않음.
- 미확인: openai.com 정책·약관, adobe.com, blog.google 검증글(재열람 안 함).

## 재점검 2026-12-14
- Nano Banana 3(2026-12-08 출시) 반영: 무료 행·Redo with Pro 삭제·다운로드 해상도(1K/2K)·한도 원인·C2PA 문장 수정, 출처에 NB3 블로그와 16275805 추가. 상세: recheck-2026-12-14.md

## 2026-12-21 점검
- 읽은 URL(curl 기본 옵션, 한 번에 한 페이지): support.google.com/gemini/answer/14286560, 16275805, 13575153; gemini.google/overview/image-generation/; learn.chatgpt.com/docs/image-generation(.md), learn.chatgpt.com/docs/pricing; apps.apple.com/kr/app/chatgpt/id6448311069; developers.openai.com/api/docs/guides/content-provenance; openai.com/policies/row-terms-of-use/ (이번엔 200, 시행 2026-01-01); openai.com/policies/usage-policies/ (200, 시행 2026-12-17); www.adobe.com/products/firefly.html (200); blog.google Nano Banana 3 앱 글.
- 바뀐 것(EN/KO): OpenAI 약관·사용 정책과 Adobe Firefly 원문을 처음 열 수 있어서 '원문 미확인' 표시를 걷어냄. 상단 Aside 제목·문장, 비교표 소유권 행(약관: 이용자와 OpenAI 사이에서 출력물은 이용자 소유, 출력물이 유일하지 않을 수 있음), Firefly 열(자체 Firefly 모델 "commercially safe", Adobe Stock 라이선스·퍼블릭 도메인 학습, Google·OpenAI 등 파트너 모델 제공), 초상권 Aside(사용 정책: 동의 없이 사실적 이미지·목소리 등 타인 모습을 진위를 헷갈리게 쓰는 것 금지, 약관: 사람이 만든 것처럼 내세우기 금지), 체크표 소유권 행, 출처 제목 수정. 'beta features may be limited to personal use'는 Firefly 페이지에 없어 삭제.
- 그대로: 웹 앱 70개+ 언어·230개+ 국가(한국 포함), Nano Banana 3(18세 이상, 4장/Pro·Ultra 10장, 다운로드 1K/2K), 5시간·주간 한도, ChatGPT Free $0·Go $8·Plus $20, 한국 App Store Go ₩13,000·Plus ₩29,000.
- 확인 못 함: Firefly 한국어 도움말 여부, 'commercially safe'가 파트너 모델에도 적용되는지.
