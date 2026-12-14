# seoTitle·seoDescription 다듬기 (43단계 G3)

작성: 2026-12-14 · 범위: frontmatter의 `seoTitle`·`seoDescription`만. `title`, `description`, 사이드바 라벨, 본문은 그대로.

## 기준

- 명세 `docs/specs/step43-search-traffic.md` 공통 규칙의 SEO 원칙: `seoTitle`은 검색어 그대로의 정확한 제품명과 할 일을 앞쪽에, 60자 안팎. `seoDescription`은 영어 120~155자, 한국어 80~110자.
- 한국어 글은 한국어 검색어(클로드 듀엣, 메타 뮤즈, 닷츠, 클로드 태그 등)와 영문 제품명을 함께 넣었어요.
- 각 글 본문(Summary, 할 수 있게 되는 것, 소제목, 표)을 읽고 본문이 실제로 다루는 항목만 넣었어요. 새 사실을 더하지 않았고 외부 URL은 새로 확인하지 않았어요(본문 출처를 그대로 따름).
- 적용 방식: `src/routeMiddleware.ts`가 `seoTitle`을 `<title>`(" | 사이트 이름" 포함 60자 이하일 때만 접미사)과 `og:title`에, `seoDescription`을 `description`·`og:description`에 씀. 화면 H1은 그대로.

## 전후 표

| 언어 | 글 | 필드 | 전 | 후 |
| --- | --- | --- | --- | --- |
| en | claude/c34-claude-duet | seoTitle | Claude Duet: Getting Started and Staying in Control | Claude Duet: How to Use It, Plans, Setup and Limits (51자) |
| en | claude/c34-claude-duet | seoDescription | Claude Duet out of research preview: plans, countries, setup, approvals, usage limits, the Team default on 2026-12-17, and how to pause or delete data. | Start with Claude Duet: plans and countries (South Korea listed), setup, approvals, weekly usage limits, the Team default on 2026-12-17 and deleting data. (154자) |
| ko | claude/c34-claude-duet | seoTitle | (없음) | Claude Duet(클로드 듀엣) 사용법: 플랜·설정·사용량 (34자) |
| ko | claude/c34-claude-duet | seoDescription | (없음) | 클로드 듀엣(Claude Duet) 시작하기. 플랜과 국가(한국 포함), 설치와 앱 연결, 승인 카드, 주간 사용량, Team 기본 켜짐, 데이터 삭제를 정리했어요. (92자) |
| en | claude/c35-duet-approvals-safety | seoTitle | Claude Duet Approvals and Safety | Claude Duet Approvals and Safety: Rules, Routines, Data (55자) |
| en | claude/c35-duet-approvals-safety | seoDescription | How Claude Duet approvals, standing rules and routines work, what it never does, what it sees in its cloud browser, and how to pause or delete data. | How Claude Duet approval cards and rules work, what it won't do even with approval, routines, taking over its cloud browser, and pausing or deleting data. (154자) |
| ko | claude/c35-duet-approvals-safety | seoTitle | (없음) | Claude Duet(클로드 듀엣) 승인과 안전: 규칙·루틴·데이터 (37자) |
| ko | claude/c35-duet-approvals-safety | seoDescription | (없음) | 클로드 듀엣(Claude Duet)의 승인 카드와 상시 규칙, 승인해도 못 하는 일, 루틴, 클라우드 브라우저 넘겨받기, 일시 중지와 데이터 삭제를 정리했어요. (89자) |
| en | claude/c36-duet-connections | seoTitle | Claude Duet Connections and Coordination | Claude Duet Connections: Apps, Past Chats, Projects, Tasks (58자) |
| en | claude/c36-duet-connections | seoDescription | Connect apps to Claude Duet with care: partner services, past-chat search, projects, Claude Code and Cowork, the Tasks tab and current limitations. | Connect apps to Claude Duet with care: what disconnecting removes, Stripe vs Link and Shop Pay, past-chat search, projects, Claude Code, Cowork and Tasks. (154자) |
| ko | claude/c36-duet-connections | seoTitle | (없음) | Claude Duet(클로드 듀엣) 앱 연결: 커넥터·지난 채팅·프로젝트 (40자) |
| ko | claude/c36-duet-connections | seoDescription | (없음) | 클로드 듀엣(Claude Duet)이 쓰는 앱과 연결 해제 뒤 남는 것, Stripe·Link·Shop Pay 차이, 지난 채팅 검색, 프로젝트·Claude Code·Cowork 연동을 정리했어요. (110자) |
| en | claude/c37-duet-mac | seoTitle | Claude Duet for Mac: Setup, Permissions and Admin Settings | Claude Duet for Mac: Setup, Permissions and Admin Settings (58자) |
| en | claude/c37-duet-mac | seoDescription | Install Claude Duet for Mac, choose its permissions, use calls, Calendar, Reminders, apps and folders safely, and manage it for a Team or Enterprise organization. | Install Claude Duet for Mac (Apple silicon, macOS 26.5+), allow minimal permissions, use calls, Calendar, apps and folders safely, manage it for a team. (152자) |
| ko | claude/c37-duet-mac | seoTitle | (없음) | Mac용 Claude Duet(클로드 듀엣) 설치와 권한 설정 (34자) |
| ko | claude/c37-duet-mac | seoDescription | (없음) | Mac용 클로드 듀엣(Claude Duet) 설치 조건과 로그인, 권한 최소로 주기, 음성 통화, 캘린더·미리 알림, 앱·폴더 사용, 관리자 설정을 정리했어요. (89자) |
| en | claude/c38-duet-purchases | seoTitle | Claude Duet Purchases: Link by Stripe and Shop Pay | Claude Duet Payments: Link by Stripe and Shop Pay (49자) |
| en | claude/c38-duet-purchases | seoDescription | How Claude Duet pays with Link by Stripe and Shop Pay: US-only availability, setup, approval flow, one-time cards, limitations, refunds and safety tips. | How Claude Duet pays with Link by Stripe and Shop Pay: US-only availability, connecting a wallet, approvals, one-time cards, refunds and payment safety. (152자) |
| ko | claude/c38-duet-purchases | seoTitle | (없음) | Claude Duet(클로드 듀엣) 결제: Link by Stripe·Shop Pay (47자) |
| ko | claude/c38-duet-purchases | seoDescription | (없음) | 클로드 듀엣(Claude Duet)의 Link by Stripe·Shop Pay 결제. 미국 전용 조건, 연결과 승인, 일회용 카드, 환불 문의처, 안전 수칙을 정리했어요. (96자) |
| en | claude/c39-duet-playbook | seoTitle | Claude Duet Playbook: Prompt Recipes and a Two-Week Plan | Claude Duet Tips: Prompt Recipes and a Two-Week Plan (52자) |
| en | claude/c39-duet-playbook | seoDescription | Use Claude Duet well: morning brief, follow-ups, goals into tasks, prompt recipes for work and home, weekly-limit tips, feedback, and a two-week start plan. | Claude Duet examples: shape the morning brief, track follow-ups, turn goals into tasks, prompt recipes by situation, save your weekly limit, first 2 weeks. (155자) |
| ko | claude/c39-duet-playbook | seoTitle | (없음) | Claude Duet(클로드 듀엣) 활용법: 프롬프트 예시와 첫 2주 (38자) |
| ko | claude/c39-duet-playbook | seoDescription | (없음) | 클로드 듀엣(Claude Duet) 잘 쓰는 법. 아침 요약 다듬기, 후속 조치 챙기기, 목표 나누기, 상황별 프롬프트 레시피, 주간 한도 아끼기, 첫 2주 계획. (91자) |
| en | claude/c08-skills | seoTitle | (없음) | Claude Skills: How to Use and Create Your Own (SKILL.md) (56자) |
| en | claude/c08-skills | seoDescription | (없음) | Turn on Claude Skills, use the built-in Excel, Word, PowerPoint and PDF skills, and build a custom skill with SKILL.md for claude.ai and Claude Code. (149자) |
| ko | claude/c08-skills | seoTitle | (없음) | Claude 스킬(Skills) 사용법과 직접 만들기: SKILL.md (39자) |
| ko | claude/c08-skills | seoDescription | (없음) | 클로드 스킬(Claude Skills)을 켜고 Excel·Word·PDF 내장 스킬을 쓰는 법, SKILL.md로 직접 만들어 claude.ai와 Claude Code에서 쓰는 법을 정리했어요. (108자) |
| en | claude/c28-claude-tag | seoTitle | (없음) | Claude Tag in Slack: How to Use @Claude in Channels (51자) |
| en | claude/c28-claude-tag | seoDescription | Hand work to @Claude in your team's Slack with Claude Tag: channel vs DM, what Claude can see, writing tasks that finish, commands, memory and billing. | Hand work to @Claude in Slack with Claude Tag (Team, Enterprise): channel vs DM, what Claude can see, tasks that finish, commands, memory and billing. (150자) |
| ko | claude/c28-claude-tag | seoTitle | (없음) | Claude Tag(클로드 태그) 사용법: Slack에서 @Claude에 일 맡기기 (46자) |
| ko | claude/c28-claude-tag | seoDescription | (없음) | 클로드 태그(Claude Tag)로 팀 Slack에서 @Claude에게 일 맡기기. 채널과 DM 차이, 볼 수 있는 범위, 지시 쓰기, 명령어, 채널 메모리, 비용 주의점. (96자) |
| en | claude/c19-cowork | seoTitle | Claude Cowork: Getting Started | Claude Cowork: Getting Started, Folders and Approvals (53자) |
| en | claude/c19-cowork | seoDescription | What Claude Cowork is, which plans and devices it works on, folder permissions and approval modes, safety rules and first tasks, from official help. | What Claude Cowork is, which plans and devices it works on, folder permissions and approval modes, safety rules and a first task, from official help. (149자) |
| ko | claude/c19-cowork | seoTitle | Claude Cowork 시작하기: 데스크톱 에이전트 | Claude Cowork(클로드 코워크) 사용법: 폴더 권한·승인 방식 (39자) |
| ko | claude/c19-cowork | seoDescription | (없음) | 클로드 코워크(Claude Cowork)가 무엇인지, 쓸 수 있는 플랜과 기기, 폴더 권한과 승인 방식, 안전 수칙, 첫 작업 예시를 공식 도움말로 정리했어요. (89자) |
| en | agents/02-meta-muse | seoTitle | (없음) | Meta Muse AI Agent: Korea Launch, Pricing and Privacy (53자) |
| en | agents/02-meta-muse | seoDescription | What Meta's personal AI agent Muse is, what it can do, how it handles payments, permissions and privacy, and what to check now that it is out in Korea. | What Meta's AI agent Muse does, its 2026-12-10 launch in Korea, free and paid plans, and what to check on payments, permissions and AI training settings. (153자) |
| ko | agents/02-meta-muse | seoTitle | (없음) | 메타 뮤즈(Meta Muse) 한국 출시: 요금·결제·개인정보 (34자) |
| ko | agents/02-meta-muse | seoDescription | (없음) | Meta의 AI 에이전트 뮤즈(Muse)가 2026-12-10 한국에 출시됐어요. 할 수 있는 일, 무료·유료 플랜, 결제·권한·AI 학습 설정 등 확인할 점을 정리했어요. (96자) |
| en | agents/04-openai-dots | seoTitle | (없음) | OpenAI Dots in ChatGPT: Setup, Plans and Permissions (52자) |
| en | agents/04-openai-dots | seoDescription | (없음) | Create a dot with OpenAI Dots in ChatGPT: eligible plans, Korea, connecting apps and your computer, custom rules, payments and four ways to stop it. (148자) |
| ko | agents/04-openai-dots | seoTitle | (없음) | OpenAI Dots(닷츠) 사용법: ChatGPT 에이전트 설정·요금 (39자) |
| ko | agents/04-openai-dots | seoDescription | (없음) | ChatGPT의 상시 에이전트 OpenAI Dots(닷츠) 만드는 법, 쓸 수 있는 플랜과 한국 이용, 앱·컴퓨터 연결, 사용자 규칙, 멈추는 방법 4가지를 정리했어요. (94자) |
| en | agents/13-claude-agent-lineup | seoTitle | Claude's Agent Features: Cowork and More | Claude Agent Features Compared: Cowork, Duet, Tag, Meetings (59자) |
| en | agents/13-claude-agent-lineup | seoDescription | One table comparing Claude's agent features (Cowork, computer use, Meetings, Tag, Managed Agents): what each does, plans, status and when to pick it. | One table comparing Claude's agent features (Cowork, computer use, Meetings, Tag, Duet, Managed Agents): what each does, plans, status, when to pick it. (152자) |
| ko | agents/13-claude-agent-lineup | seoTitle | Claude의 에이전트 기능 한눈에 보기: Cowork·Tag 등 | Claude 에이전트 기능 비교: Cowork·Duet·Tag·Meetings (43자) |
| ko | agents/13-claude-agent-lineup | seoDescription | (없음) | Claude의 에이전트 기능(Cowork, 컴퓨터 사용, Meetings, Tag, Duet, Managed Agents)을 한 표로 비교해요. 하는 일, 플랜, 베타 여부, 고르는 법. (104자) |
| en | chat/56-voice-conversations | seoTitle | ChatGPT Voice, Gemini Live and Claude voice mode guide | How to Use ChatGPT Voice, Gemini Live and Claude Voice Mode (59자) |
| en | chat/56-voice-conversations | seoDescription | Start a voice chat with ChatGPT, Gemini Live or Claude: buttons, free limits, Korean, captions, what is saved, and driving safety. Official help, 2026-12-07. | Talk by voice with ChatGPT, Gemini Live or Claude: where it works, free limits, Korean, captions, what is saved, and driving safety. Official help pages. (153자) |
| ko | chat/56-voice-conversations | seoTitle | 챗GPT 음성·Gemini Live·Claude 음성 모드 사용법 | 챗GPT(ChatGPT) 음성·Gemini Live·Claude 음성 모드 사용법 (45자) |
| ko | chat/56-voice-conversations | seoDescription | ChatGPT, Gemini Live, Claude와 음성으로 대화하는 법을 정리했어요. 버튼 이름, 무료 한도, 한국어, 자막, 저장되는 것, 운전 중 주의. 공식 도움말 2026-12-07 확인. | ChatGPT, Gemini Live, Claude와 음성으로 대화하는 법을 정리했어요. 버튼 이름, 무료 한도, 한국어, 자막, 저장되는 것, 운전 중 주의. 공식 도움말 기준. (100자) |
| en | chat/57-gemini-plugins | seoTitle | Gemini app plugins: add them and use them with @ | Gemini App Plugins: How to Add Them and Use Them with @ (55자) |
| en | chat/57-gemini-plugins | seoDescription | Gemini plugins bundle Connected Apps and skills. Add one in Customize, call it with @, and know who can use it, what data it touches, and its limits. Official pages, 2026-12-11. | Gemini plugins bundle Connected Apps and skills. Add one in Customize, call it with @, and see who can use it, what data it touches, and its limits. (148자) |
| ko | chat/57-gemini-plugins | seoTitle | Gemini 앱 플러그인: 추가하고 @로 쓰는 법 | Gemini(제미나이) 플러그인 사용법: 추가하고 @로 부르기 (34자) |
| ko | chat/57-gemini-plugins | seoDescription | Gemini 플러그인은 연결된 앱과 스킬을 묶은 기능이에요. 맞춤설정에서 추가하고 @로 부르는 법, 이용 대상, 데이터, 한계를 정리했어요. 공식 페이지 2026-12-11 확인. | Gemini 플러그인은 연결된 앱과 스킬을 묶은 기능이에요. 맞춤설정에서 추가하고 @로 부르는 법, 이용 대상, 데이터, 한계를 정리했어요. 공식 페이지 2026-12-11 확인. (100자) |
| en | coding/48-claude-code-plugins | seoTitle | (없음) | Claude Code Plugins: Install, Manage and Share with /plugin (59자) |
| en | coding/48-claude-code-plugins | seoDescription | Find, install, disable and remove Claude Code plugins with /plugin, share a marketplace with your team, and review hooks and MCP servers first. | Find, install, disable and remove Claude Code plugins with /plugin, add marketplaces, share with your team, and review hooks and MCP servers first. (147자) |
| ko | coding/48-claude-code-plugins | seoTitle | (없음) | Claude Code 플러그인 설치·관리: /plugin과 마켓플레이스 (39자) |
| ko | coding/48-claude-code-plugins | seoDescription | (없음) | Claude Code 플러그인과 마켓플레이스란 무엇인지, /plugin으로 찾고 설치하고 끄고 지우는 법, 팀 공유, 설치 전 훅·MCP 서버 확인법을 정리했어요. (91자) |

## 확인하지 못한 것

- 실제 검색 순위·클릭 변화는 Search Console에서 2~4주 뒤 다시 봐야 해요.
- 빌드는 하지 않았어요(명세: 동시 빌드 충돌 방지). `npm run check:numbers` 통과.
