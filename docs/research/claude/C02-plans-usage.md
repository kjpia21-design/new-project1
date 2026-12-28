# 요금제와 사용량 한도 (Free / Pro / Max / Team / Enterprise)

## 핵심 사실
### 요금제 (https://claude.com/pricing 기준; anthropic.com/pricing은 claude.com/pricing으로 301 리디렉션됨)
- Free: $0. 웹/데스크톱/모바일 채팅, 웹 검색, 파일 생성·코드 실행, 메모리, Artifacts, Claude Design/Slides/Docs, 프로젝트 최대 5개. Claude Code 없음. (출처: https://claude.com/pricing)
- Pro: 연간 결제 시 월 $17(선결제 $200), 월 결제 시 월 $20. Free 대비 5시간 세션당 최소 5배 사용량. Claude Code, 무제한 프로젝트, Opus 등 더 많은 모델, Claude in Chrome, Microsoft 365 연동, 작업 인계·스케줄링 포함. usage credits 사용 가능. (출처: 동일)
- Max: 월 $100부터(월 결제). 5시간 세션당 Pro의 5배 또는 20배. Max 5x $100/월, Max 20x $200/월. 더 높은 출력 한도, 신기능 조기 접근, 혼잡 시 우선 접근, 월 $100~$200의 Claude Platform API 크레딧. Max 플랜은 월 단위 결제만. (출처: https://claude.com/pricing , https://support.claude.com/en/articles/11049741-what-is-the-max-plan)
- Team(2~150명): 스탠더드 좌석 연간 월 $20/월 결제 시 $25, 프리미엄 좌석 연간 $100/월 결제 시 $125. 스탠더드는 Pro의 세션당 1.25배, 프리미엄은 6.25배(Pro 대비). 최소 2명. Claude Code, Cowork, Projects, 중앙 청구, SSO, 관리자 커넥터 통제, 기본적으로 콘텐츠로 모델 학습 안 함, 월 풀링 API 크레딧(최대 $500/월). (출처: https://claude.com/pricing , https://support.claude.com/en/articles/9266767-what-is-the-team-plan)
- Enterprise: 좌석당 연 결제 월 $20 + 사용량은 API 요율로 청구(고정 배수 없음). 지출 한도, 역할 기반 접근, SCIM, 감사 로그, Compliance API, 맞춤 데이터 보존, IP 허용 목록, HIPAA 대응. 셀프서비스 또는 영업 경유. (출처: https://claude.com/pricing)
- 사용량 기반 Enterprise(셀프서브 포함)는 좌석별 사용 한도가 없고 API 요율로 과금. 구형 Enterprise는 Chat + Claude Code 좌석과 Premium 좌석이 존재. (출처: https://support.claude.com/en/articles/11845131-use-claude-code-with-your-team-or-enterprise-plan)
### 사용량 한도
- 유료 플랜은 5시간마다 리셋되는 "세션 한도"와 주 1회 리셋되는 "주간 한도"가 있다. 주간 한도는 모든 모델에 적용되며 계정마다 정해진 고정 시각에 리셋. 다음 리셋은 Settings > Usage에서 확인. (출처: https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work , https://support.claude.com/en/articles/8325606-what-is-the-pro-plan)
- 사용량은 대화 길이·복잡도, 사용 기능, 모델, 선택한 effort, 플랜에 좌우된다. (출처: 11647753 문서)
- Claude(웹/앱)·Claude Code·Desktop은 같은 한도를 공유한다. VS Code/Cursor/JetBrains 사용도 합산. `/status`·`/usage`로 확인. (출처: https://support.claude.com/en/articles/11145838-using-claude-code-with-your-pro-or-max-plan)
- Team 한도는 팀 전체가 아니라 구성원별. (출처: Team 플랜 문서)
- 정확한 토큰/메시지 수치(예: 세션당 몇 개)는 공식 문서에 없다. 길이·모델에 따라 달라진다고만 설명. (출처: Pro 플랜 문서)
### 모델별 별도 주간 한도 / Fable (공식 문서 간 서술이 다름)
- Claude Code용 Pro/Max 문서: "Max 플랜은 Fable에 대한 별도의 주간 한도도 있다." (출처: https://support.claude.com/en/articles/11145838-using-claude-code-with-your-pro-or-max-plan)
- "Claude Fable models on your plan" 문서: Fable 5/5.1은 모든 유료 플랜에서 사용 가능(Free 제외). Max·Team 프리미엄 좌석·Enterprise 프리미엄 좌석은 플랜에 포함되며 "주간 한도의 최대 50%까지 추가 비용 없이" Fable에 쓸 수 있다. 이 50%는 추가 용량이 아니라 같은 주간 한도 안의 상한이고 Fable은 다른 모델보다 한도를 더 빨리 소모한다. Pro·Team 스탠더드·Enterprise 스탠더드 좌석은 Fable이 플랜 한도에 포함되지 않고 usage credits(종량)로만 사용. Claude Code는 Fable 5에 v2.1.170+, Fable 5.1에 v2.1.255+ 필요. (출처: https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan)
- Claude Code에서 "You've hit your Opus limit"/"Sonnet limit" 같은 모델 계열별 메시지 후에는 `/model`로 다른 계열로 바꾸면 계속 작업 가능. 반면 "session limit"/"weekly limit" 메시지는 전 모델 공통이라 모델 전환으로 해결 안 됨. (출처: https://code.claude.com/docs/en/costs)
### 추가 사용량 (Usage credits = extra usage)
- 한도를 다 쓴 뒤 막히는 대신 표준 API 요율의 종량제로 이어서 쓰게 해 준다. 대상: Pro, Max 5x, Max 20x(그리고 Team, 좌석제 Enterprise). Pro는 5시간/주간 한도 후, Max는 5시간·주간·Fable 주간 한도 후에 적용. (출처: https://support.claude.com/en/articles/12429409-extra-usage-for-paid-claude-plans , 11145838 문서)
- 켜는 법: Settings > Usage > Usage credits > Enable → 결제수단 → 월 지출 한도(또는 무제한) 설정 → Add funds(선불). 자동 충전(auto-reload), 사용량 알림 가능. 모바일 앱으로 구독한 경우 웹에서만 활성화/구매. (출처: 12429409 문서)
- 구독과 별도 청구. Max/Team에 포함된 월 API 크레딧은 usage credits나 Claude Code/Claude 앱에 쓸 수 없다. 크레딧은 대체로 만료되지 않으나 일본은 구매 후 6개월(2026-09-10부터). (출처: 동일)
- Claude Code: `/usage-credits`로 설정. Research 모드와 프로젝트 콘텐츠도 초과 시 크레딧을 소모. (출처: https://code.claude.com/docs/en/costs , 12429409 문서)
- 한도 도달 시 대안: Pro->Max 5x->Max 20x 업그레이드, Console API 크레딧 구매, 리셋 대기. (출처: 11145838 문서)
### 클라우드 세션
- 클라우드 세션은 Pro/Max/Team(및 Enterprise 프리미엄/Chat+Claude Code 좌석)에서 가능하고, 별도 VM 요금 없이 같은 플랜 사용량에 합산된다. 루틴은 한도 도달 시 usage credits가 켜져 있으면 종량 초과분으로 계속 실행. (출처: https://code.claude.com/docs/en/claude-code-on-the-web , https://code.claude.com/docs/en/routines)

## 따라하기에 쓸 수 있는 절차
1. 내 사용량 확인: claude.ai 설정 > Usage, 또는 Claude Code에서 `/usage` / `/status`. (출처: https://code.claude.com/docs/en/costs)
2. 한도 초과 대비 크레딧 설정: Settings > Usage > Usage credits > Enable → 월 상한 지정 → Add funds. (출처: https://support.claude.com/en/articles/12429409-extra-usage-for-paid-claude-plans)
3. 사용량 아끼기: 무관한 작업 사이 `/clear`, 작업에 맞는 작은 모델 사용, effort 낮추기. (출처: https://code.claude.com/docs/en/costs)

## 확인 못 함 / 주의
- Free 플랜의 구체적 한도 수치, Pro/Max의 절대 토큰·메시지 수치는 공식 문서에 없어 확인 못 함.
- Fable 한도 서술이 두 문서에서 다름("별도 주간 한도" vs "주간 한도의 50% 상한"). 두 번째 문서(Fable models on your plan)가 더 구체적이나, 어느 쪽이 최신인지 단정하지 못함. 튜토리얼에서는 "Fable은 주간 한도를 더 빨리 소모하고 상한이 있다" 정도로 서술 권장.
- Max 플랜 도움말(11049741)에는 Fable 주간 한도 언급이 없었음.
- Team 좌석 사용량 배수: Team 문서는 스탠더드 1.25배/프리미엄 6.25배(Pro 대비), 가격 페이지는 "Premium: 5x Standard"로 서술. 6.25 = 5 x 1.25로 일치.
- "클라우드 세션 크레딧"이라는 별도 제도는 확인 못 함.
- 가격은 미국 기준이며 지역별 상이.

## 출처 목록
- [Claude pricing](https://claude.com/pricing) — 확인일 2026-10-10
- [What is the Pro plan?](https://support.claude.com/en/articles/8325606-what-is-the-pro-plan) — 확인일 2026-10-10
- [What is the Max plan?](https://support.claude.com/en/articles/11049741-what-is-the-max-plan) — 확인일 2026-10-10
- [What is the Team plan?](https://support.claude.com/en/articles/9266767-what-is-the-team-plan) — 확인일 2026-10-10
- [Use Claude Code with your Pro or Max plan](https://support.claude.com/en/articles/11145838-using-claude-code-with-your-pro-or-max-plan) — 확인일 2026-10-10
- [Use Claude Code with your Team or Enterprise plan](https://support.claude.com/en/articles/11845131-use-claude-code-with-your-team-or-enterprise-plan) — 확인일 2026-10-10
- [How do usage and length limits work?](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work) — 확인일 2026-10-10
- [Extra usage for paid Claude plans](https://support.claude.com/en/articles/12429409-extra-usage-for-paid-claude-plans) — 확인일 2026-10-10
- [Claude Fable models on your plan](https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan) — 확인일 2026-10-10
- [Manage costs effectively](https://code.claude.com/docs/en/costs) — 확인일 2026-10-10

## 2026-10-11 업데이트 반영
- 월 API 크레딧 수령법: https://platform.claude.com/docs/en/about-claude/api-credits-for-subscribers 를 직접 열어 확인. Max 5x $100, Max 20x $200, Team 스탠더드 좌석 $20/프리미엄 $100(월 풀링, 상한 $500). Console 조직 연결로 수령(Max: Settings > Billing, Team: Organization settings > Billing). 신규 구독자 7일 후, 플랜당 조직 1개, 이월 없음, Claude Code·앱 추가 사용량·타 클라우드 미적용. 지원센터 릴리스 노트(2026-10-07)와 일치.
- "클라우드 세션 크레딧" 항목은 이번 확인에서도 공식 문서에서 찾지 못함(변경 없음).
- 출처 추가: 위 문서, https://support.claude.com/en/articles/12138966-release-notes (확인일 2026-10-11)

## 2026-10-12 점검 반영
- 가격 페이지, Pro/Max/Team 도움말, 추가 사용량, Fable 문서, API 크레딧 문서를 다시 읽었고 가격·배수·좌석 수·월 크레딧 금액은 변동 없음.
- Fable 5.1 최소 Claude Code 버전이 고객센터(v2.1.255)와 model-config 문서(v2.1.257)에서 다름. 본문에 병기.
- "클라우드 세션 크레딧"은 릴리스 노트, Pro/Max·Team/Enterprise Claude Code 도움말, 사용량 한도 도움말, claude-code-on-the-web 어디에도 아직 설명 없음(2026-10-12 기준).
- 가격 페이지에 Pro 포함 기능으로 Claude Dashboards(베타), Claude Science가, Team에 Claude Motion이 새로 보임(본문 미반영).

## 2026-10-19 점검 반영
- 가격 페이지, 추가 사용량, Fable 모델, 사용량 한도, Pro/Max Claude Code 도움말, claude-code-on-the-web를 다시 읽음. 가격·배수·좌석 수·Fable 50% 설명·최소 버전(v2.1.170/v2.1.255) 변동 없음. '클라우드 세션 크레딧'은 이번에도 공식 문서에서 찾지 못함. 추가 사용량 문서: 일본에서는 2026-09-10부터 구매 후 6개월 만료(한국 안내는 없음). 가격 페이지에 한국 언급 없음.

## 2026-10-26 점검 반영
- claude.com/pricing·Fable 안내(15424964)·추가 사용량(12429409) 재확인: 가격(Pro $17/$20, Max $100/$200, Team $20·$25/$100·$125, Enterprise $20) 변동 없음. 신규 반영: Enterprise 최소 20석, Free는 Sonnet·Haiku만. Fable: Free·Pro는 usage credits, Max·프리미엄 Team은 주간 한도의 50%까지(기존 서술 일치). 추가 사용량 대상은 도움말 본문상 Pro/Max 5x/Max 20x(Team 포함 서술은 Claude Code 문서 기준). "클라우드 세션 크레딧"은 두 문서 모두 언급 없음(변동 없음). 릴리스 노트 2026-10-21 Claude Duet(Pro/Max 연구 프리뷰)는 본문 미반영.

## 2026-12-07 재확인
- 다시 읽음: claude.com/pricing, Max 플랜·Team 플랜 도움말, Claude Code Pro/Max·Team/Enterprise 도움말, 사용량 한도 도움말, Extra usage 도움말, Fable 모델 도움말, Claude Code costs 문서, API credits for subscribers 문서, claude.com/changelog.
- 가격·배수·좌석·크레딧 금액·만료 규칙(2026-12-07 이후 구매분 12개월) 변동 없음.
- 반영: (1) 가격 페이지가 Pro와 Team 카드에 Claude Science를 표기 → 표에 추가(Team에는 Claude Design/Slides/Docs도). (2) Fable 도움말: Enterprise에서 Fable 5.2는 관리자가 켜기 전까지 꺼져 있음 → 추가. (3) API 크레딧 문서의 Console 역할은 "Admin or Billing"(Owner 없음) → 수정.
- 미반영 참고: Fable 5.2 출시 후 한시적 추가 Fable 사용량 제공(기간·양 미공개라 본문 생략). Pro 플랜 도움말, cloud sessions·routines 문서는 이번에 다시 읽지 않음.


## 2026-12-21 점검

- 읽은 URL: https://claude.com/pricing, https://support.claude.com/en/articles/8325606, /11049741, /9266767, /11145838, /11845131, /11647753, /12429409, /15424964, /17506494, https://platform.claude.com/docs/en/about-claude/api-credits-for-subscribers, https://code.claude.com/docs/en/costs, https://code.claude.com/docs/en/claude-code-on-the-web, https://code.claude.com/docs/en/routines, https://code.claude.com/docs/en/commands, 변경 기록(Sheets/Whiteboards/Motion GA)
- 가격 변동 없음: Pro $20(연 $200, 월 $17), Max $100(API 크레딧 $100), Ultra $200($200), Team 스탠더드 $25/$20·프리미엄 $125/$100·풀링 크레딧 최대 $500, Enterprise 좌석 $20+API 요율·최소 20석.
- 바꾼 것: 가격 페이지에서 Sheets·Whiteboards가 Free 포함 모든 플랜으로 표시되고 베타 표기 없음 → Free 행에 Sheets/Whiteboards 추가, Pro 행의 "Sheets and Whiteboards (beta)" 삭제, Team 행에 Sheets/Whiteboards/Motion/Data 추가, Motion은 Team/Enterprise 전용이라는 설명 추가. Enterprise 행에 Claude Security(베타) 추가. Duet의 선제 작업(아침 브리핑·체크인)은 주간 한도에만 잡히고 5시간 한도에는 안 잡힌다는 내용 추가(11647753). API 크레딧 위치를 Console Billing 페이지(platform.claude.com/spending/billing)의 Promotional credits 영역으로 갱신. 날짜 표기 2026-12-21.
- 참고: support 12138966(Apps release notes)은 이제 claude.com/changelog로 302 리다이렉트됨. 출처 URL은 그대로 둠.

## 2026-12-28 재점검

- Team 공동 한도: 도움말 "How do usage and length limits work?"(11647753)와 "What is the Team plan?"(9266767)이 "일부 Team 플랜은 팀 전체 사용량에 대한 일간·주간 공동 한도도 있다. 팀이 닿으면 usage credits가 켜져 있을 때만 계속, 아니면 내 한도가 남아도 리셋까지 대기"라고 새로 적음. 구성원별 한도 설명은 유지(한 사람이 닿아도 다른 사람에겐 영향 없음). C2 본문 "한도는 어디까지 공유될까요?", 플랜 표 Team 행, "팀원이 많이 써서…" 항목에 반영.
- 연말 프로모션: 도움말 "Holiday 2026 usage promotion"(https://support.claude.com/en/articles/19096155-holiday-2026-usage-promotion). 2026-12-21 11am PT~2027-01-03 4pm PT, Pro·Max·Ultra·Team·좌석제 Enterprise에서 5시간·주간 한도에 사용량이 절반만 반영(2026-12-21 10am PT 이전 생성 계정·조직). Max·Ultra·프리미엄 좌석은 Fable도 절반, Pro·스탠더드 좌석 Fable은 usage credits(대상 아님). Free·사용량 기반 Enterprise·HIPAA·정부/공립 교육 Enterprise, API·usage credits·클라우드 플랫폼 제외. 1회 리셋은 2026-12-24까지. C2에 팁 상자 추가, 출처 추가.
- 가격 페이지(claude.com/pricing): Pro $20/연 $200(월 $17), Max $100·API 크레딧 $100, Ultra $200·$200·인증 계정 5시간 한도 없음, Team 스탠더드 $25/$20·프리미엄 $125/$100·풀링 크레딧 최대 $500, Enterprise $20/석·최소 20석 — 변동 없음. Free 카드에 "Connect your apps and tools", Pro~Ultra 비교표에 "Claude 3D Builds (beta)" 표기(C40 담당).
- Fable 도움말(15424964): Enterprise "관리자가 켜기 전까지 꺼짐" 문구는 이제 없고 "Team·Enterprise에서는 owner가 사용 가능한 모델을 관리"라고만 씀. 스탠더드 좌석(좌석제 Enterprise)은 조직이 usage credits를 켰을 때만 Fable 사용. Fable 5.2 런치 오퍼: Pro·Team 스탠더드 2026-11-16 종료, 기타 플랜 리셋은 2027-03-08 만료. C2 본문 Enterprise 문장은 "2026-12-07 기준" 표기가 있어 이번엔 손대지 않음(다음 점검에서 문구 정리 검토).
