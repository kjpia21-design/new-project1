# automation/55 조사 노트: Google Sheets와 Copilot 연결

조사일: 2026-12-14. curl 기본 옵션(`-L`)으로 한 페이지씩 읽음(User-Agent 변경 없음). 모두 HTTP 200. 검색은 WebSearch로 URL만 찾고, 사실은 아래 공식 페이지 본문에서만 가져옴.

검색 의도: "how to connect google sheets to copilot" (Search Console 노출 7회, 84위).

## 읽은 공식 페이지
- https://support.microsoft.com/en-us/microsoft-copilot/connecting-microsoft-copilot-to-other-services
- https://blogs.windows.com/windows-insider/2025/10/09/copilot-on-windows-connectors-and-document-creation/
- https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/google-drive-overview (Last updated 2026-10-16)
- https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/google-drive-deployment
- https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/google-drive-admin-setup
- https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/google-drive-troubleshooting
- https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/connectors-gallery-microsoft
- https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/federated-connectors-overview
- https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/admin-published-federated-connectors
- https://support.microsoft.com/en-us/microsoft-365-copilot/file-formats-supported-by-microsoft-365-copilot
- https://support.microsoft.com/en-us/excel/copilot/frequently-asked-questions-about-copilot-in-excel
- https://support.google.com/docs/answer/49114?hl=en (Create, view, or download a file)
- https://support.google.com/docs/answer/9331167?hl=en (Use both Excel & Sheets)
- https://support.google.com/docs/answer/9330962?hl=en (Analyze data: Functions in Sheets and Excel)
- https://support.google.com/docs/answer/9330963?hl=en (Export spreadsheets)
- https://docs.github.com/en/copilot/get-started/about-github-copilot
- https://docs.github.com/en/copilot/how-tos/github-copilot-app/working-with-office-files

## 확인한 사실
### Microsoft Copilot (개인)
- 안내 적용 대상: 개인 Microsoft 계정(Microsoft 365 Personal, Family, Premium, Pro).
- 연결 가능: OneDrive, Outlook.com(메일·일정·연락처), Google Drive, Gmail·Calendar·Contacts.
- 사용처: Copilot.com, Copilot Mobile(iOS·Android). 로그인 필요.
- 처음 켜기: Profile → Connectors → Connect → "Continue to …" → 계정 선택·권한 허용 → Copilot으로 복귀.
- 대화별 켜기/끄기: Copilot.com은 + → Use connectors, 모바일은 Profile → Connectors. 프롬프트로 서비스를 언급하면 권한을 물음.
- Google 서비스는 Google 계정을 명시적으로 연결·허용해야 함. 사용자가 볼 수 있는 콘텐츠만. 별도 사본 저장 안 함, 답은 대화 기록에 남음. 연결 데이터로 학습 안 함.
- 예시 프롬프트: "Find my budget spreadsheet" 등 파일 찾기 위주. **구글 시트 셀 내용을 읽는지에 대한 설명 없음.**

### Windows의 Copilot 앱
- 2025-10-09 Insider 블로그: OneDrive, Outlook, Google Drive, Gmail, Google Calendar, Google Contacts 커넥터. Settings → Connectors. 옵트인. 앱 1.25095.161.0 이상, 모든 Insider 채널에 순차 배포. 첫 릴리스는 자연어 검색.

### Microsoft 365 Copilot (회사·학교)
- Google Drive 커넥터(synced): Drive 파일을 색인해 Microsoft 365 Copilot·Search에서 사용. ACL 유지. 본문 색인 형식 목록(DOC… XLSX, XLS, ODS 등), 그 외 형식은 메타데이터만. 20MB 초과 파일 본문 미색인. 폴더 메타데이터 미색인. **목록에 구글 고유 형식(Google Sheets)이 이름으로 없음.**
- 배포: Google Workspace 관리자가 도메인 전체 위임 서비스 계정·JSON 키·OAuth 범위(drive.readonly 등) 준비 → Microsoft 365 관리자가 admin center Copilot → Connectors → Gallery → Google Drive.
- 커넥터 갤러리(Microsoft-built): "Google Drive MCP"(Store, retrieve, and organize files and folders), "Google Sheets MCP"(Read and maintain spreadsheet-based data) — 둘 다 Publisher Microsoft, Learn more는 Federated connectors overview.
- 페더레이션 커넥터: MCP로 실시간 조회, 색인 안 함, 사용자 신원·권한, 도구가 있으면 사용자 승인으로 생성·수정·삭제. 지원: Copilot Chat, Agents, Cowork, Copilot in Word/Excel/PowerPoint/Outlook, Researcher(읽기 전용). 사용자에게 보이는 조건에 Microsoft 365 Copilot 라이선스 포함. 사용자 연결: Copilot Chat → ... → Settings → Sources → Connect.
- 파일 형식(회사·학교, Copilot 라이선스): 데이터 분석 .xlsx .xls .xlsm .csv .tsv.
- 개인(Personal·Family·Premium·Pro): Excel에서 OneDrive에 저장된 .xlsx .xlsm .xlsb 분석. 로컬 경로 불가.

### Copilot in Excel
- 라이선스: M365 Personal/Family + AI credits plan, M365 Premium, 상업용 Copilot 구독, Copilot Chat 가능 업무용 구독. 버튼이 없으면 앱 버전·라이선스·네트워크·개인정보 설정 확인. 구글 시트 직접 연결 언급 없음.

### GitHub Copilot
- "AI assistant that helps you write, understand, and ship software". GitHub Docs에서 Google Sheets 연동 문서는 찾지 못함.
- GitHub Copilot 앱 Office 캔버스(퍼블릭 프리뷰): Word·Excel·PowerPoint, OneDrive·SharePoint 파일만(로컬 파일은 OneDrive에 사본 업로드 제안, 12 MiB 제한).

### Google Sheets
- File → Download로 다른 형식 내려받기. 9331167: Excel, PDF, CSV, ODS 등. File → Email as attachment → Microsoft Excel. File → Import로 Excel 가져오기, Drive에서 Excel 열어 편집.
- 9330962: 대부분의 Excel 함수는 시트에서도 같음. 시트 고유 함수 예: FILTER, SORTN, SPARKLINE, QUERY, GOOGLEFINANCE, GOOGLETRANSLATE, IMPORTRANGE. (글에는 FILTER는 Excel에도 있어 혼동 방지로 QUERY·GOOGLEFINANCE·IMPORTRANGE만 인용)

## 확인하지 못한 것
- 개인용 Copilot의 Google Drive 커넥터가 구글 시트 파일의 내용(셀)을 읽어 답하는지.
- Microsoft 365 Google Drive 커넥터가 구글 고유 형식 시트를 어떻게 색인하는지.
- Google Sheets MCP 페더레이션 커넥터의 전용 설정·기능 문서(갤러리 한 줄 설명만 확인).
- 무료 Copilot(copilot.microsoft.com) 파일 업로드 안내 — "File upload in Microsoft Copilot" 링크(en-us, en-gb, da-dk)가 모두 회사·학교용 형식 페이지로 리디렉트되어 읽지 못함. 업로드 개수·크기 한도도 미확인.
- Windows Copilot 앱 커넥터의 일반 배포 시점.
- 한국어 UI 메뉴 이름(글에는 영어 메뉴 이름 표기).
- 시트 다운로드 메뉴의 정확한 형식 라벨(.xlsx/.csv 표기).
