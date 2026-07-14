# 김포마이펫 웹사이트

흰색 베이스 + 핑크 포인트 컬러의 반려동물 토탈케어 매장 소개 사이트입니다.
별도 설치 없이 `index.html`을 더블클릭하면 브라우저에서 바로 열립니다.

## 페이지 구성

| 파일 | 내용 |
|---|---|
| `index.html` | 홈 — 히어로 슬라이더(4장), 소개, 서비스 8종 카드, 시설 캐러셀, 이용가이드 5단계, 후기, 공지 미리보기, CTA 배너 |
| `services.html` | 서비스 소개 — 미용 / 호텔 / 유치원 / 용품샵 상세 + 부가서비스 |
| `price.html` | 요금안내 — 멤버십 3종 카드, 미용/호텔/유치원 요금표 |
| `notice.html` | 공지사항 — 아코디언 목록 |
| `faq.html` | 자주묻는 질문 — 아코디언 9개 |
| `contact.html` | 문의하기 — 개인정보 동의 + 문의 폼(이메일 발송) |

## 수정 방법

- **색상**: `css/style.css` 상단의 `:root` 변수만 바꾸면 전체 색이 바뀝니다.
- **상호/주소/전화번호**: 각 html 파일의 푸터(`<footer>`)와 `contact.html`의 안내 카드에서 수정하세요. 현재는 자리표시(000-0000 등)입니다.
- **문의 수신 이메일**: `js/main.js` 맨 아래 `mailto:hello@gimpomypet.kr` 부분을 실제 이메일로 바꾸세요.
- **이미지 교체**: `images/` 폴더의 파일을 같은 이름으로 덮어쓰면 됩니다.

## 이미지 출처 (Unsplash — 무료 라이선스, 상업적 사용 가능)

| 파일 | 작가 |
|---|---|
| hero-1.jpg | Michal Mikulec |
| hero-2.jpg | Borna Bevanda |
| hero-3.jpg | FLOUFFY |
| hero-4.jpg | Ben Owen |
| biz-shop.jpg | Anastassia Anufrieva |
| biz-groom.jpg | Jamie Street |
| biz-hotel.jpg | Andrew Neel |
| biz-daycare.jpg | Mia Anderson |
| biz-vet.jpg | Karlo Tottoc |
| about-dog.jpg | Noémi Macavei-Katócz |
| cta-banner.jpg | Vitaly Gariev |

Unsplash 라이선스는 출처 표기 의무가 없지만, 감사 표시를 권장하여 기록해 둡니다.
