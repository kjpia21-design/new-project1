# AI 쇼핑 에이전트 조사 노트 (기준일: 2026-12-07)

대상: AI가 상품을 찾고 결제까지 하는 기능(ChatGPT, Gemini, Google 검색·Google Pay). 공식 페이지만 사용. 우회 방법은 다루지 않음.

## 접근 결과
- help.openai.com/en/articles/11128490-improved-shopping-results-from-chatgpt-search : 200 (제목 "Shopping with ChatGPT Search")
- openai.com/index/buy-it-in-chatgpt/ : 200 (2025-09-29)
- openai.com/index/chatgpt-shopping-research/ : 200 (2025-11-24)
- openai.com/index/powering-product-discovery-in-chatgpt/ : 200 (2026-03-24)
- help.openai.com/en/articles/20001654-making-purchases-with-chatgpt-wallet : 200
- help.openai.com/en/articles/20001280-using-cloud-browser-in-chatgpt : 200
- help.openai.com/.../12440090-instant-checkout-buy-directly-from-merchants-through-chatgpt (en, fr-fr) : **404**. 현재 상태 확인하지 못함.
- support.google.com/gemini/answer/16730149?hl=en : 200 (curl 기본 옵션으로 국가 목록 확인)
- support.google.com/gemini/answer/18891937?hl=en : WebFetch로 열람(Android 버전 본문). curl은 429 — 재시도·우회하지 않음.
- support.google.com/googlepay/answer/16421147 : 200
- blog.google/products-and-platforms/products/shopping/agentic-checkout-holiday-ai-shopping/ : 200 (2025-11-13)

## 사실
### ChatGPT
- 쇼핑 검색: "Product results are not ads". 설명·라벨·후기 요약은 모델 생성, OpenAI 검증 안 함. "Available in ChatGPT on mobile and web." 국가 목록 없음. 가상 착용, Library 저장. 최종 가격·재고·반품/보증은 판매자에게 확인하라고 함. "Prices shown in ChatGPT's initial response typically reflect the price from the first merchant listed".
- 쇼핑 리서치(2025-11-24): 로그인 Free/Go/Plus/Pro, 모바일·웹. 구매는 하지 않음. "Shopping research might make mistakes about product details like price and availability". 국가 언급 없음.
- Instant Checkout(2025-09-29): 미국 Plus/Pro/Free, 단일 상품, 미국 Etsy 판매자 → Shopify 판매자 예정. 판매자가 주문·결제·배송·반품 처리. 사용자 무료.
- 2026-03-24: "the initial version of Instant Checkout did not offer the level of flexibility that we aspire to provide, so we're allowing merchants to use their own checkout experiences while we focus our efforts on product discovery." Walmart 앱 예시. 국가 언급 없음.
- ChatGPT Wallet: dot이 있는 대상 Plus·Pro, 미국 거주·만 18세 이상·미국 청구지 주소, 미국 발급 Amex/Chase/Mastercard/Visa(일부 직불, Chase 직불 제외, 가상카드 미지원). 결제마다 Approve + Face ID/Touch ID. 승인은 판매자 주문 확인 아님. 반품·환불=판매자, 결제 분쟁=카드사, Wallet 오류=OpenAI Support. 결과 불분명하면 다시 결제 전에 판매자 확인. 메뉴: Settings > Wallet > Add Card. 한도 언급 없음.
- 클라우드 브라우저(ChatGPT Work): 유료 요금제, 지원 지역. 결제 전 대화에서 확인. "Never paste passwords, security codes, or payment details into the conversation."

### Gemini·Google
- Gemini 쇼핑(16730149): 18+, 개인 계정, 기록 켜짐. 모바일 앱·웹 앱·Gemini in Chrome. 21개 국가·지역: Argentina, Australia, Brazil, Canada, Chile, Colombia, Hong Kong, India, Japan, Indonesia, Malaysia, Mexico, New Zealand, Philippines, Saudi Arabia, Singapore, Taiwan, Thailand, UAE, US, Vietnam → **대한민국 없음**. 웹 앱 Buy → Pay with GPay. 취소·반품은 판매자. My orders에서 지워도 취소·환불 아님.
- Gemini 구매 태스크(18891937): 18+, 미국, 개인 계정, Google 월렛 결제 수단, 기록 켜짐, 영어만. 최대 예산 $1,000, 14일 내 만료. Purchase confirmation 기본 켜짐(끄면 자동 결제). Set up purchase. 수정하려면 취소 후 재생성. 가상 카드 번호 사용 가능. Gemini 영수증은 판매자 영수증 대체 아님.
- Google Pay 에이전트 결제(16421147): 미국·호주, 영어, Google Pay 받는 일부 판매자. 가격이 오르면 구매 안 됨. 반품·지연·누락은 판매자. BNPL 미국만.
- Google 블로그(2025-11-13): 검색(AI 모드 포함) 에이전트 결제 미국 대상 판매자. "We'll always ask for your permission first, and only buy after you've confirmed the purchase and shipping details." Gemini 앱 쇼핑 "available to all Gemini users in the U.S. starting today"(발표 당시).

## 확인하지 못함
- ChatGPT 쇼핑 결과·쇼핑 리서치의 한국 제공 여부(국가 목록 없음)
- Instant Checkout 현재 상태(도움말 404)
- 한국 에이전트 결제 도입 계획
- ChatGPT Wallet 결제 한도
- Claude의 쇼핑·결제 전용 기능(공식 페이지 찾지 못함)

## 2026-12-21 점검
- 읽은 곳: support.claude.com Link by Stripe with Claude Duet(17666484), Shop Pay with Claude Duet, Get started with Claude Duet(17631495).
- **변경(영/한):** Link는 "available in Claude Duet on Pro, Max, and Ultra plans in the US, Brazil, Canada, Japan, Mexico, and Singapore", Shop Pay는 "on Pro, Max, and Ultra plans in the US". 요약·표 2행·본문·지역 제한 문단의 "미국 전용, 미국 결제 수단 필요"를 고침. 두 도움말 모두 "US payment method" 요건 문구가 없어 뺌. 한국은 여전히 제외.
- Gemini·ChatGPT 쇼핑 출처는 다시 읽지 않아 lastVerified 유지.

## 2026-12-28 재점검
- 읽은 곳: help.openai.com 쇼핑 결과·Wallet·클라우드 브라우저, openai.com buy-it-in-chatgpt·shopping-research·powering-product-discovery, Gemini 16730149·18891937, Google Pay 16421147, 구글 블로그 에이전트 결제, Claude Link·Shop Pay·Duet 시작·안전 글.
- 변경: (1) Wallet 도움말 "ChatGPT Wallet is temporarily unavailable. We're working to get it back up and running as soon as possible." 요약·표에 반영. (2) Shop Pay 도움말에 "A US payment method is required." 다시 있음 → 표에 추가. (3) 요약의 "Duet까지 모두 미국(또는 미국·호주)" → 한국 포함 기능 없음, Google Pay 호주, Duet Link 5개국 추가. 기준일 2026-12-28. lastVerified 2026-12-28.
