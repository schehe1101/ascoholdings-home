/*
 * 비상용 공고 목록 — 평소에는 ascowork(https://ascowork.com/api/public/support)에서 자동으로 읽어 옵니다.
 * ascowork 를 못 읽을 때만 이 목록을 씁니다. 비워 두면 '불러오지 못했습니다' 안내가 나옵니다.
 * kind: '지원' (손님이 신청하는 공고)만 홈페이지에 보입니다. '모집'(아스코가 지원할 공고)은 숨겨집니다.
 * start, end: YYYY-MM-DD (한국 날짜). end 가 지나면 자동으로 '마감' 탭으로 갑니다.
 * services: 홈페이지 제작, 프로그램 개발, 상품 사진촬영, 영상제작, 제품디자인, 패키지 디자인, 마케팅 중에서 고릅니다.
 */
window.SUPPORT_UPDATED = '';
window.SUPPORT = [];
