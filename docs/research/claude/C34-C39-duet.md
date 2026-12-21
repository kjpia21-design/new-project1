# C34~C39 Claude Duet 시리즈 점검 노트

이전 조사 노트는 `docs/research/duet-approvals-connections.md`, `docs/research/duet-mac-purchases.md`, `docs/research/duet-playbook.md`에 있어요.

## 2026-12-21 점검

읽은 URL: https://support.claude.com/en/articles/17631495-get-started-with-claude-duet , https://support.claude.com/en/articles/18942477-install-and-use-claude-duet-for-mac (curl 원문), https://support.claude.com/en/articles/17666484-how-to-use-link-by-stripe-with-claude-duet (curl 원문), https://support.claude.com/en/articles/17666489-how-to-use-shop-pay-with-claude-duet (curl 원문), https://claude.com/resources/articles/claude-duet , .../claude-duet-waitlist-lifted , .../claude-duet-safety-privacy-and-security , https://claude.com/product/claude-duet , https://claude.com/changelog/claude-duet-out-of-research-preview , https://claude.com/pricing .

한국·플랜(그대로): Pro·Max·Ultra·Team 포함(추가 비용 없음), Enterprise 비공개 베타, 153개국·결제 국가 기준, 도움말 국가 목록에 "South Korea" 있음, EEA·영국·스위스 미지원. 요금 페이지 각주 "Claude Duet availability depends on your billing country". 모델 Opus 5.5 기본, Max·Ultra·대부분 Team Premium은 Fable 5.2 선택 가능.

바뀐 것(두 언어):
- C38·C36·C34: Link by Stripe 지원 국가가 미국 → 미국·브라질·캐나다·일본·멕시코·싱가포르(Pro·Max·Ultra). Link 페이지에는 "US payment method" 문구 없음, 통화 FAQ(원화 KRW 포함)만 있음. Shop Pay는 여전히 미국 전용이고 "A US payment method is required"가 원문에 그대로 있음(curl 확인). 한국은 두 목록 모두 없음.
- C34·C39: 리서치 프리뷰 한도 리셋 12-15 만료 → 과거형.
- C34: Team 기본 켜짐(12-17) 절을 과거·현재형으로 정리, Owner 전 확인 팁 수정.
- C37·C34: Mac 도움말 "Updated yesterday" — Enterprise에서 Duet 채팅이 Compliance API에 베타로 포함(컴퓨터 사용·폴더는 도구 이름만, 스크린숏·파일 텍스트 제외, 음성 통화 Claude 발화 등 일부 제외). 기존 "아직 Compliance API에 없음" 수정. 감사 로그에는 Duet 활동·설정이 빠짐(support 9970975).
- C35: 바뀐 사실 없음, lastVerified만 갱신.

확인 못 한 것: 한국어 인터페이스·한국어 처리 품질, Link·Shop Pay의 한국 추가 계획, 캘린더·미리 알림(Mac)의 미국 외 확대.
