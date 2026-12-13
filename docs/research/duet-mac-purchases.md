# C37·C38 조사 노트: Mac용 Claude Duet, Link by Stripe·Shop Pay 결제

조사일: 2026-12-13. curl 기본 옵션(`-L`)으로 한 페이지씩 읽음(User-Agent 변경 없음). 모두 HTTP 200.

## 읽은 공식 페이지
- https://support.claude.com/en/articles/18942477-install-and-use-claude-duet-for-mac (페이지 표시: "Updated yesterday")
- https://support.claude.com/ko/articles/18942477-install-and-use-claude-duet-for-mac (한국어 메뉴 번역 참고용)
- https://support.claude.com/en/articles/17666484-how-to-use-link-by-stripe-with-claude-duet ("Updated this week")
- https://support.claude.com/ko/articles/17666484-how-to-use-link-by-stripe-with-claude-duet
- https://support.claude.com/en/articles/17666489-how-to-use-shop-pay-with-claude-duet ("Updated this week")
- https://support.claude.com/ko/articles/17666489-how-to-use-shop-pay-with-claude-duet
- https://support.claude.com/en/articles/17631495-get-started-with-claude-duet (Partner integrations, Purchases with Link and Shop Pay, Limitations, 브라우저 넘겨받기, 데이터 삭제, 국가 목록)
- https://claude.com/resources/articles/claude-duet-safety-privacy-and-security (2026-12-10 업데이트)
- https://claude.com/resources/articles/claude-duet
- https://claude.com/resources/articles/claude-duet-waitlist-lifted
- https://claude.com/changelog/claude-duet-out-of-research-preview
- https://claude.com/product/claude-duet
- https://claude.com/ko/resources/articles/claude-duet (한국어 용어 참고)

## 확인한 사실 — Mac (C37)
- 필요 조건: Apple silicon + macOS 26.5 이상, 지원 플랜(Pro/Max/Ultra/Team, Enterprise는 비공개 베타; Team·Enterprise는 조직에서 켜져 있어야 함), Duet 가능 국가. 다른 Mac은 claude.ai/duet.
- 설치: 다운로드 → 열기 → Applications로 드래그 → 열고 로그인. Applications 밖에서는 자동 업데이트 불가("Quit and show in Finder"; 관리자 암호 요구 시 홈 폴더로).
- 로그인: Google, 이메일(6자리 코드), 조직 SSO. 18세 이상, macOS가 연령대 공유를 먼저 물을 수 있음. Sign in with Apple 불가. macOS 27 Reduced Security·SSO 특정 브라우저 요구 시 claude.ai/duet. 플랜·크레딧 구매는 웹.
- 업데이트: 자동 다운로드, 종료 시 설치. Claude Duet > Check for Updates. 비관리자 계정은 관리자 암호. "Can't update on this Mac".
- 권한: macOS가 알림·마이크·카메라·사진·위치·캘린더·미리 알림 전에 물음. 시스템 설정 > Privacy & Security / Notifications. "Take Window Screenshot". 메뉴 막대 상태(Settings > General) 기본 꺼짐, 확인 항목 목록.
- 통화: "Talk with Claude" / Control-Command-T. 다른 앱 사용 중 최대 1시간, 무음 시 일찍 종료, 잠금·잠자기 시 종료. "Send" 없이 들은 요청에 행동 가능(Enterprise·일부 조직은 다른 앱 사용 중 요청이 Send 대기). 근처 사람 말도 채팅에 저장 가능. **국가 제한 언급 없음.**
- 캘린더·미리 알림: **미국의 Pro, Max, Ultra 플랜**. Settings > This Mac에서 묻기 여부. Always여도 삭제, 5개 초과 변경, 초대자 있는 일정, 반복 시리즈 전체 변경 시 물음.
- 앱(컴퓨터 사용): 베타, 기본 꺼짐, 앱 단위 승인, 전체 제어 시 전체 화면. Settings > This Mac + Accessibility·Screen Recording. Team·Enterprise는 Owner가 먼저. 잠겨 있어도 스크린숏, 대화와 저장. 파일 변경·삭제 가능, 프롬프트 인젝션 경고.
- 폴더: Settings > This Mac, 잠겨 있어도 읽음, "Always allow" 아니면 먼저 물음, 변경 불가, 홈 폴더 가능(Library·숨김 제외), 시스템·소스 코드 폴더 불가, Anthropic 서버 처리, 폴더 제거 후에도 대화에 남음.
- 휴대폰에서 Mac 쓰기: "Use this Mac from your other devices", Mac 한 대, 깨어 있고 앱 열림, 앱은 잠금 해제 필요, 18시간마다 확인. Team·Enterprise는 Remote Control·Computer access 필요. 신뢰 기기 제한은 되돌릴 수 없음.
- 아직 없는 것: Mac 연락처에서 사람 찾기.
- 제거: 로그아웃 → 종료 → 휴지통. 채팅은 Claude 계정에 남음.
- 조직: Duet 조직 설정 따름, Mobile app restriction 미적용. Organization settings > Capabilities > Claude Desktop > Computer use. App access 목록 적용(통화 화면 공유 제외). HIPAA-ready, ZDR(Claude Code), CMEK, 사용자 지정 보존 기간, FERPA/K-12 조직은 불가. Compliance API 미포함. 훅 미지원. 프로필 도메인 `com.anthropic.aibo.macOS`, 키 forceLoginOrgUUID, disableMultiAccount, disableAutoUpdates, computerUseEnabled, 차단용 inferenceProvider/bootstrapUrl + deploymentMode 3p / disableDeploymentModeChooser.

## 확인한 사실 — 결제 (C38)
- Link·Shop Pay: Claude Duet에서만, **미국의 Pro, Max, Ultra 플랜**, **미국 결제 수단 필요**. Claude·Cowork·Claude Code에서는 지금 불가. Stripe 커넥터·Shopify 커넥터와 별개.
- 연결: Plugins 아이콘(또는 계정 > Connections/Plugins) > 맨 아래 Payments > Link / Shop Pay > 로그인·승인. 커넥터 디렉터리에 없음. 결제가 필요한 요청 시 연결 제안.
- Duet이 보는 것: 결제 수단 마지막 네 자리, 청구 주소. 전체 카드·계좌 번호 접근 없음.
- Link 흐름: 요청 → 승인 요청 → Link 모바일 앱 또는 app.link.com에서 Spend Request 승인 → 승인 금액 한도 일회용 카드. 최대 금액 승인 전 제출 안 함, 임시 승인 가능, 최종 청구는 판매자가 완료할 때만.
- Shop Pay 흐름: "Review in Shop Pay" 클릭 후 승인 → 승인 금액 범위 일회용 카드.
- 제한: 지갑 승인 전 결제 불가, 업체가 거절·차단 가능, 반복 결제 불가, 일부 사이트 차단 시 직접 구매. 실패 구매 보류 표시는 Link 페이지에만 있음.
- 문의처: 상점(주문·배송·취소·반품·환불), Link Support(계정·승인·결제 수단·중복/잘못된 금액·모르는 결제·보류), Shop support(Shop Pay 계정·결제), Claude 지원(잘못된 상품·상점·수량·옵션, Duet 오작동; 채팅으로도 보고). 모르는 구매(Link): 대기 승인 거절, Link 연결 해제, Link Support 연락.
- 해제: Plugins > Payments > Link/Shop Pay > Disconnect. Duet 데이터 삭제 시 1Password·Link·Shop Pay 연결 해제.
- 시작하기 도움말: 루틴이나 규칙이 있어도 결제 전에는 묻도록 설계.
- 안전 글: 결제·송금은 "다시 묻지 않기" 규칙 대상 아님. 일회용 카드는 그 상점·금액으로 제한, 실제 카드 번호 미공유. 승인 카드와 별도 검사는 모델 밖. 증권 거래·계좌 간 이체는 승인해도 불가.
- 블로그: 개인 용무(티켓 예매 등)는 업무만큼 강하지 않음.

## 한국 관련
- Claude Duet 자체: 시작하기 도움말 국가 목록에 "South Korea" 있음(153개국).
- Mac 앱: "Duet 가능 국가"면 됨 → 한국 포함(목록 기준).
- 통화: 국가 제한 언급 없음. 한국어 지원 여부 언급 없음.
- 캘린더·미리 알림: 미국만 명시. 한국 언급 없음.
- Link·Shop Pay: "only ... in the US", 미국 결제 수단 필요. 한국 언급 없음.

## 확인하지 못한 것
- 통화가 모든 지원 국가에서 되는지, 한국어를 알아듣는지.
- 캘린더·미리 알림, Link·Shop Pay가 Team 플랜이나 미국 밖(한국 포함)에 생기는지, 시기.
- 대화와 함께 저장된 스크린숏 보관 기간.
- 구매 한 번 최대 금액, 임시 승인 보류 기간, Duet이 주문을 대신 취소할 수 있는지, Shop Pay 실패 구매의 보류 표시 여부.
- 실제 앱 화면 메뉴 이름(설치·결제 직접 해 보지 않음). 한국어 도움말 번역 이름은 일부만 괄호로 병기.
