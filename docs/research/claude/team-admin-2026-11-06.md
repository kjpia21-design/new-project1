# Team/Enterprise admin basics (C29), 2026-11-06

## Sources read (2026-11-06, plain curl, one page at a time)
- https://support.claude.com/en/articles/9267276-roles-and-permissions
- https://support.claude.com/en/articles/13133750-manage-members-on-team-and-enterprise-plans
- https://support.claude.com/en/articles/13132885-set-up-single-sign-on-sso
- https://support.claude.com/en/articles/10276682-important-considerations-before-enabling-single-sign-on-sso-and-jit-scim-provisioning (first ~5000 chars)
- https://support.claude.com/en/articles/13133195-set-up-jit-or-scim-provisioning (first ~3500 chars)
- https://support.claude.com/en/articles/13163631-configuring-session-security-settings
- https://support.claude.com/en/articles/10440198-configure-custom-data-retention-controls-for-enterprise-plans
- https://support.claude.com/en/articles/9970975-access-audit-logs
- https://support.claude.com/en/articles/18246629-review-your-organization-s-security-posture-with-the-security-center
- https://support.claude.com/en/articles/16059458-inference-hooks-overview
- https://support.claude.com/en/articles/18232924-get-started-with-centralized-management (first ~3500 chars)
- https://support.claude.com/en/articles/14546867-set-organization-instructions
- https://support.claude.com/en/articles/14625619-claim-and-migrate-accounts-on-your-domain
- https://support.claude.com/en/articles/13200993-restrict-access-to-claude-with-ip-allowlisting
- https://support.claude.com/en/articles/9265372-who-owns-and-manages-the-data-of-my-team
- https://support.claude.com/en/articles/13930458-set-up-role-based-permissions-on-enterprise-plans (first ~3500 chars)
- https://support.claude.com/en/articles/9797531-what-is-the-enterprise-plan, https://support.claude.com/en/articles/9266767-what-is-the-team-plan
- https://support.claude.com/en/articles/12138966-release-notes (11-05 entry)
- https://claude.com/pricing (Security and administration table)
- Collection/index pages used to find article URLs: support.claude.com/en/ , /en/collections/9387370-team-and-enterprise-plans, /en/collections/17270717-identity-management-sso-jit-scim

## Verified facts
- Roles: User, Admin, Owner, Primary Owner; one Primary Owner, uses a license, may be a service account. Custom roles are Enterprise only; Custom members have no default permissions.
- Admins manage members (Organization settings > Members); only Owners/Primary Owner access Billing. Export CSV of members: Admins and above.
- SSO: Team, Enterprise, Console; set up by Owner/Primary Owner on Claude; domain verification by TXT record `anthropic-domain-verification-...`, 10 min wait, DNS may take 24-48 h; value not shown again once Pending. Restrict organization creation toggle appears after verification. WorkOS handles verification/SSO setup. Require SSO may lock out unassigned users; expired cert/secret with Require SSO on locks everyone out (contact Support from Owner email).
- Provisioning: invite only (default; invites expire in 21 days; pending invites use seats), JIT (all plans, never removes members), SCIM (Enterprise/Console only).
- Shortened session length (Enterprise Admins+): 1/7/14/28 days. Sign out everywhere (beta) in Members menu and Admin API (write:members scope).
- Retention (Enterprise, Owner): min 30 days, default indefinite, shortening deletes permanently; excludes Claude Design standalone, Claude Tag, Managed Agents, cloud Claude Code. Audit logs: Enterprise, Owner export past 180 days, link 24 h, no chat title/content.
- Security center (beta, Enterprise): view-only, Owners and Primary Owner only, statuses Passed/Failed/Not attested/Shown for information, PDF report not a certification.
- Inference hooks: help page says generally available to Enterprise, Owners/Primary Owners manage. Centralized management: beta, Enterprise, admin.claude.com. IP allowlisting: public beta, Enterprise.
- Organization instructions: Owners on Team and Enterprise, 3,000 chars, up to 1 hour to apply.
- Domain capture: Enterprise only, irreversible, 30-day window, prerequisites (restrict org creation, DNS verification, enforced SSO, JIT or SCIM).
- Pricing page (2026-11-06): Team Standard $20 annual/$25 monthly; Enterprise $20/seat/month annual + usage at API rates, 20-seat minimum. Table: SSO, domain verification, usage analytics, org instructions on Team; domain capture, role-based access, SCIM, audit logs, Compliance API, custom retention, HIPAA-ready, inference hooks Enterprise only.
- Release notes 11-05: "security center, inference hooks, centralized management, and additional access controls, several in beta" (links to an Anthropic blog post).

## Not verified
- The 11-05 Anthropic blog post text (address not found on the news page; not guessed).
- Roles table column mapping (extracted text lost columns); only role requirements stated in prose elsewhere were used.
- Per-IdP guides, custom roles/groups/spend limits detail, Compliance API, Admin API reference, IP allowlisting API docs, whether betas are enabled for any given org.
- Not tested in a live organization.

## 2026-12-07 재확인 (C29 부분 갱신)
- 읽음: 사용자 지정 데이터 보관 도움말(10440198), Restrict access to Claude mobile apps(18704443), Block files and email from Claude by sensitivity label(18549037), Auto-connect 도움말(15537633), claude.com/changelog 해당 항목.
- 반영: 모바일 앱 접근 제한(Team·Enterprise, 2026-12-02 GA, Organization settings > Capabilities > Claude mobile apps, 3가지 옵션, HIPAA 신규 조직 기본값), Purview 민감도 레이블 차단(**Enterprise 전용**, Owner/Primary Owner, Data and privacy > Blocked sensitivity labels, HIPAA 조직 불가, best-effort), 자동 연결(Team·Enterprise, 2026-12-01 GA, Connectors > Configuration), 보관 기간 예외 문구를 "독립형 claude.ai/design"으로 수정하고 Claude로 옮긴 Design 프로젝트는 아티팩트 보관 기간 적용 가능함을 추가. 빠른 참조 표 2행 추가, 출처 3건 추가.
- 주의: 변경 기록 요약만 보면 Purview 차단이 Team·Enterprise처럼 보이지만, 도움말은 Enterprise 전용이라고 명시.
- 나머지 출처(역할, SSO, JIT/SCIM, 세션, 감사 로그, 보안 센터 등)는 다시 읽지 않아 lastVerified는 유지(2026-11-16).


## 2026-12-21 점검

C29 점검.

읽은 URL: support 9267276, 13133750, 13132885, 10276682, 13133195, 13163631, 10440198, 9970975, 18246629, 16059458, 18232924, 14546867, 14625619, 13200993, 9265372, 18704443, 18549037, 15537633, 17631495; https://claude.com/pricing ; changelog(https://claude.com/changelog, 12138966은 여기로 리다이렉트), security-center-is-generally-available, centralized-management-is-generally-available, new-menu-in-organization-settings.

바뀐 것(두 언어):
- Duet Team 기본값: "12-17 전에 정하세요" → "12-17부터 기본 켜짐(Keep disabled 고른 조직 제외), 언제든 변경 가능"으로 시제 정리(요약·8단계·빠른 참조·다음 글).
- 감사 로그: "최근 180일" → 30·90·180일 또는 180일 안 사용자 지정(기본 30일). 도움말에 Duet 활동·설정은 감사 로그에서 빠진다는 문구 추가 → Duet 문단에 반영.
- 자동 연결 경로: "> Configuration" → "> 커넥터 > Auto-connect 옆 Set up(또는 Roles > 사용자 지정 역할 Connectors 탭)".

그대로 확인: Team $20/$25, Enterprise $20·20석, 초대 21일, SSO·JIT·SCIM, 세션 1/7/14/28일, 보관 최소 30일, 조직 지침 3,000자.
참고: 추론 훅 도움말은 "generally available"이고 Claude Duet에서도 동작한다고 적음(본문에 베타 표기 없음, 수정 안 함).

## 2026-12-28 재점검 (C29)

읽은 URL: support 9267276, 13133750, 13132885, 10276682, 13133195, 13163631, 10440198, 9970975, 18246629, 16059458, 18232924, 14546867, 14625619, 13200993, 9265372, 18704443, 18549037, 15537633, 17631495; claude.com/pricing; changelog security-center-is-generally-available, centralized-management-is-generally-available, new-menu-in-organization-settings. support 12138966(Release notes)은 claude.com/changelog로 302 리다이렉트됨.

바뀐 것(두 언어):
- 도메인 캡처 주의 문단: "30일 안에 이전하지 않은 계정은 비활성화" → 클레임 시작 후 30일 안에 이전하지 않은 개인 계정은 데이터와 함께 닫히고 삭제, Anthropic에서 직접 산 Pro·Max·Ultra 구독은 일할 환불로 취소(App Store는 Apple ID에서 직접 취소)(14625619).
- 빠른 참조 세션 길이 경로: "Organization and access > Session security" → "Organization and access > Security > Shortened session length"(13163631).
- 데이터 보관 설정 권한: Owner → Owner·Primary Owner 또는 Privacy 권한이 "Can manage"인 사용자 지정 역할(10440198).
- 조직 지침이 Claude for Excel·PowerPoint·Word·Outlook에는 적용되지 않는다는 문장 추가(14546867).

그대로 확인: 역할 4종, 초대 21일, Sign out everywhere 베타, SSO 플랜·IdP 목록·경고, JIT(Team·Enterprise·Console)·SCIM(Enterprise), 세션 1/7/14/28일, 보관 최소 30일·제외 기능, 감사 로그 Enterprise, 보안 센터 GA(12-09), 중앙 관리 GA(12-08), 조직 지침 3,000자·1시간, IP 허용 목록 공개 베타, 추론 훅 GA, 라벨 차단 HIPAA 불가, Duet Team 기본 켜짐.
참고: 중앙 관리 도움말은 Enterprise·Team·Claude Platform 제공이라고 적지만 변경 이력(12-08)은 Enterprise GA로만 적음.
