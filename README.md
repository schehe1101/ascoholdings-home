# 주식회사 아스코홀딩스 홈페이지

주소: https://new.ascoholdings.com (GitHub Pages)

## 파일
- `index.html` 메인 페이지, `support.html` 지원사업 페이지
- `page.css` 화면 꾸밈 (`tokens.css` 색·크기, `base.css` 기본), `pretendard/` 글꼴, `img/` 사진
- `support.js` 지원사업 카드 — ascowork(`https://ascowork.com/api/public/support`)에서 매일 모은 공고를 읽어 옴
- `support-data.js` ascowork 를 못 읽을 때만 쓰는 비상용 목록
- 1:1 문의는 구글 Apps Script 로 사장님 Gmail 에 전달 (`index.html` 의 `data-endpoint`)
- `CNAME` 연결 주소 (카페24 DNS 에 `new` → `schehe1101.github.io`)

## 문구 규칙
- 쉼표는 명사를 나열할 때만 씁니다.
- 문장 끝은 '~습니다/~합니다'로 씁니다.
