# automation/50 반복 문서 템플릿 만들기 조사 노트 (2026-11-02, Z4)

## (a) 확인됨 (curl 기본 옵션, -L, 한 페이지씩)
- https://support.claude.com/en/articles/9517075-what-are-projects (200) : 프로젝트는 자체 대화 기록과 지식 베이스를 가진 독립 작업 공간. 문서·컨텍스트 업로드, 프로젝트 지침 설정. 모든 사용자(무료 포함) 사용 가능, 무료는 프로젝트 최대 5개. 유료 플랜은 RAG로 지식 용량 확장(최대 10배). Team/Enterprise는 프로젝트 공유(Can view / Can edit). 새 버전 프로젝트(베타)가 단계적으로 배포 중이며 이 글은 "현재 버전" 설명.
- https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects (200) : claude.ai/projects에서 "+ New Project", 이름·설명(Claude는 이 둘을 볼 수 없음), 지식 베이스 "+" 업로드, "Set project instructions" -> "Save instructions". 같은 프로젝트의 대화 간 컨텍스트는 지식 베이스에 넣은 것만 공유. 프로젝트별 메모리 있음.
- https://support.claude.com/en/articles/12512180-use-skills-in-claude (200) : 스킬은 Free/Pro/Max/Ultra/Team/Enterprise에서 사용 가능, 코드 실행 활성화 필요. Customize > Skills에서 토글, 사용자 지정 스킬은 ZIP 업로드(+ > Create skill > Upload a skill). 올린 스킬은 공유 전에는 동료에게 안 보임. Team/Enterprise는 공유(보기 전용)·조직 게시. Anthropic 기본 스킬: Excel, Word, PowerPoint, PDF.
- https://support.claude.com/en/articles/12512198-how-to-create-custom-skills (200) : skill.md 필수(YAML 머리말 name 64자, description 200자 이내), 폴더 이름=스킬 이름, ZIP 루트가 스킬 폴더, 업로드 전후 테스트, 모범 사례(한 워크플로에 집중, 예시 포함), 보안(비밀 정보 하드코딩 금지, 내려받은 스킬은 검토). 화면 녹화로 스킬 만들기는 Mac용 Cowork, Pro/Max/Ultra/Team 한정(녹화 중 비밀번호·민감 정보 표시 금지).
- https://support.google.com/docs/answer/148819?hl=en (200) : Google 템플릿 갤러리(Docs/Sheets/Slides/Forms), 템플릿은 복사본으로 열림, 파일 > 사본 만들기, Docs에서 파일 > 새로 만들기 > 템플릿에서 삽입. 일부 템플릿 기능은 업무/학교 계정 한정.

## (b) 확인하지 못함 / 글에서 주장하지 않음
- ChatGPT·Gemini의 프로젝트/Gem 등 템플릿 재사용 기능 공식 도움말은 이번에 읽지 않음(글에서 다루지 않음).
- Microsoft Word 템플릿(.dotx) 공식 도움말: 읽지 않음.
- 새 버전 프로젝트(베타)의 UI와 세부 동작: 읽은 페이지는 개요만 제공. 현재 버전 기준으로만 설명.
- 스킬 이름 `skill.md` 대소문자 표기: 페이지는 소문자 skill.md로 적음(Claude Code 문서의 SKILL.md와 다를 수 있음, 미확인).
- 실제 계정에서 단계를 실행하지 않음.

## 2026-12-07 재확인
- 다시 읽음: support.claude.com 9517075(프로젝트), 12512180(스킬).
- 그대로: 프로젝트 모든 사용자·무료 5개·유료 RAG, 새 버전 베타 단계 배포; 스킬은 Free~Enterprise, 코드 실행 필요, Customize > Skills에서 ZIP 업로드, 공유 스킬 보기 전용, Publish to org.
- 변경(en/ko): 프로젝트 도움말의 "새 버전 프로젝트는 다른 구성원과 공유할 수 없음"을 공유 표 프로젝트 행에 추가.
- 참고: 스킬이 Claude Code(v2.1.273+)와 한 방향 동기화, 개인→조직 이전 시 사용자 지정 스킬 미이전 — 본문 미반영.


## 재점검 2026-12-14
- 다시 읽음: support.claude.com 9517075, 9519177, 12512180, 12512198, docs/answer/148819.
- 그대로: Projects 전 사용자·무료 5개, 새 버전(베타) 공유 불가, Skills 전 플랜·코드 실행 필요·Customize > Skills, SKILL.md name 64자·description 200자, Docs 템플릿 갤러리(일부 기능 직장·학교 계정). 본문 수정 없음.
- 참고: 프로젝트 만들기 화면에 "Project coordinator"가 보이면 끄면 클래식 프로젝트(도움말).

## 2026-12-21 점검
- 다시 읽음: support.claude.com 9517075, 9519177, 12512180, 12512198, docs/answer/148819.
- 변경(en/ko): (1) 커스텀 스킬 도움말의 description 최대 길이가 1,024자로 표기됨(본문은 200자) → 수정(https://support.claude.com/en/articles/12512198-how-to-create-custom-skills). (2) 스킬 사용 도움말이 업로드 경로를 "사이드바 Plugins(claude.ai/plugins) > Add > Upload plugin → Your plugins", 예전 화면은 Customize > Skills > + > + Create skill > Upload a skill로 안내 → 요약과 6단계 수정(https://support.claude.com/en/articles/12512180-use-skills-in-claude).
- 그대로: Projects 전 사용자·무료 5개, 새 버전(베타) 공유 불가·Project coordinator 끄면 클래식, Skills 전 플랜·코드 실행 필요, Docs 템플릿 갤러리(일부 기능 직장·학교 계정).
- 범위 밖 보고: claude/c08-skills는 description '200자 이하'로 적혀 있음(도움말은 1,024자).

## 2026-12-28 재점검
- https://support.claude.com/en/articles/12512180-use-skills-in-claude: 개인 플랜 사용자 지정 스킬은 내 계정에만 저장되고 공유 기능 없음, 개인 계정을 Team·Enterprise로 옮기면 이전되지 않으니 먼저 다운로드 → 공유 표의 '스킬(개인 플랜)' 행 수정(en/ko).
- 그대로: skill.md name 64자·description 1,024자, ZIP 루트 폴더, Plugins > Add > Upload plugin(또는 Customize > Skills), 프로젝트 무료 5개, 새 버전(베타) 프로젝트 공유 불가.
