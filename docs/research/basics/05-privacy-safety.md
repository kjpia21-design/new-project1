# 입문 05. 개인정보·안전 (E3, 2026-10-11)
- Claude(8325621 원문 확인): 소비자 플랜 대화는 "Model Improvement" 설정에서 허용한 경우에만 개선에 사용. 설정 claude.ai/settings/data-privacy-controls. 시크릿 채팅은 개선에 미사용. 금융·건강·비밀번호·기밀 문서 주의. 보관 기간은 해당 문서에 없음.
- Gemini(13594961 curl 원문): Keep Activity 켜짐이면 일부 대화 사람 검토, 기본 보관 18개월(3/36개월/무기한), 검토된 대화는 삭제해도 최대 3년. 임시 채팅 72시간, 학습 미사용. WebFetch는 호스트 해석 실패, curl로 확인.
- ChatGPT(learn.chatgpt.com/llms-full.txt): Settings > Data controls 존재, 임시 채팅 단축키 존재. 개인 계정 학습 기본값은 못 찾음. Business는 pricing.md에 "No training on your business data by default".

## 2026-10-26 재확인
- Claude 8325621: 변경 없음(Model Improvement 설정 경로, 시크릿 채팅 미사용, 보관 기간 문서에 없음). 요금제 페이지 Free/Pro/Max "unless you opt out", Team/Enterprise 기본 학습 없음 동일.
- Claude 11817273(메모리): 설정 > Your Claude에서 "Memory from chats" 끄기/일시중지/초기화, 새 채팅 + 버튼에서 그 채팅만 끄기, 시크릿(우상단 유령 아이콘) 확인 → 본문 6단계의 "설정의 메모리"를 "설정 > Your Claude(예전 화면은 Memory)"로 수정(C9와 일치).
- Gemini 13594961: 변경 없음(18개월 기본, 3/36개월/무기한, 검토본 최대 3년, 임시 채팅 72시간, 학습 미사용).
- ChatGPT: learn.chatgpt.com/llms-full.txt(curl, 2.5MB)에서 Settings > Data controls, 임시 채팅 단축키 재확인. 개인 계정 학습 기본값은 여전히 못 찾음.


## 재점검 2026-12-14
- 재열람: 8325621(10-30자, Free·Pro·Max·Ultra), 11817273, claude.com/pricing(모델 학습 행: Free/Pro/Max/Ultra 모두 Opt-out), 13594961(허브 2026-12-02 업데이트), learn.chatgpt.com llms-full, help.openai.com 7730893(이제 열림).
- 수정: Gemini 설정 이름이 Keep Activity → History(설정 > Gemini History), 임시 채팅·History 끈 대화 보관 72시간 → 약 2개월 (https://support.google.com/gemini/answer/13594961 , https://support.google.com/gemini/answer/13278892). ChatGPT 개인 기본값(Free·Plus·Pro 데이터 공유 기본 켜짐, "Improve the model for everyone"), 임시 채팅 최대 30일 보관을 새로 확인해 '확인 못 함' 칸 채움 (https://help.openai.com/en/articles/7730893-data-controls-faq). Claude 가격 페이지 Opt-out 플랜에 Ultra 추가. 스크린샷 자리 officialUrl을 13278892로.
