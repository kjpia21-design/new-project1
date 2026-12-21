# Claude Code plans (C33), 2026-11-23

## Sources read (2026-11-23, plain curl, one at a time)
- https://claude.com/pricing
- https://support.claude.com/en/articles/11145838-using-claude-code-with-your-pro-or-max-plan
- https://support.claude.com/en/articles/11845131-using-claude-code-with-your-team-or-enterprise-plan
- https://code.claude.com/docs/en/authentication
- https://code.claude.com/docs/en/overview
- https://code.claude.com/docs/en/costs

## Verified facts
- Pricing feature table: Claude Code No on Free; Yes on Pro, Max, Ultra, Team, Enterprise.
- Free $0; Pro $17/mo annual ($200 up front), $20 monthly; Max $100; Ultra $200; Team standard $20 annual/$25 monthly, premium $100/$125; Enterprise US$20/seat/mo annual, 20-seat minimum, usage at API rates. Prices exclude tax.
- Pro/Max/Ultra help: one subscription for Claude and Claude Code; limits shared; IDEs covered; Pro/Max 5-hour + weekly limits; Ultra weekly, verified accounts no 5-hour; wrap-up allowance (gradual rollout); options on hitting limits; ANTHROPIC_API_KEY overrides subscription; Max/Ultra/Team monthly API credits cannot be used in Claude Code; /status shows allocation.
- Team/Enterprise help: Claude Code in every Team seat, premium seats more usage; new/self-serve Enterprise seat includes it with usage-based billing at API rates; older Enterprise seat types; HIPAA caveat; desktop Code tab recommended.
- Docs: Claude Code charges by API token consumption; enterprise average about $13 per developer per active day, $150-250 per month, 90% under $30 per active day. Overview: most surfaces require a Claude subscription or Console account; desktop app requires paid subscription; web needs no local setup.

## Not confirmed
- Per-plan Claude Code usage amounts (not published on pages read).
- Plan condition for Claude Code on the web beyond the general statement.
- KRW prices; free trial; suitability for non-developers (pages give no audience statement).
- Nothing was installed or run.

## 2026-12-07 재확인 (C33)
- 다시 읽음: claude.com/pricing, Claude Code Pro/Max·Team/Enterprise 도움말, Authentication, Overview, Costs 문서. 가격·좌석·HIPAA 안내·평균 비용($13/활성일, $150-250/월, 90%는 $30 미만) 변동 없음.
- 반영: Authentication 문서상 `ANTHROPIC_API_KEY`는 대화형 모드에서 한 번 승인을 묻고 기억, `-p`에서는 항상 사용 → 본문·문제 해결 원인 문구 보강.


## 2026-12-21 점검

C33 점검.

읽은 URL: https://claude.com/pricing , support 11145838, 11845131, https://code.claude.com/docs/en/authentication , /overview , /costs .

바뀐 것(두 언어): "Usage limit reached · wrapping up"에 추가 — 임시 5시간 한도가 걸린 Ultra 계정은 해제될 때까지 Max 규칙, 한도 뒤 새 메시지에는 적용 안 됨.

그대로 확인: Free에 Claude Code 없음, Pro $20/$17, Max $100, Ultra $200, Team $20/$25·$100/$125, Enterprise $20·20석, 평균 $13/일·$150-250/월·90%는 $30 미만, ANTHROPIC_API_KEY 경고.
