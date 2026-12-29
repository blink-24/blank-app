# 💌 가족 소식지형 모바일 청첩장

가족에게만 전하는 소소한 결혼 소식지입니다. GitHub Pages로 바로 열리는 정적 사이트(HTML/CSS/JS)이며, 서버·데이터베이스·외부 추적 스크립트가 없습니다.

- **주소**: https://blink-24.github.io/blank-app/ (GitHub Pages `main` 브랜치 루트)
- **검색 노출 방지**: `<meta name="robots" content="noindex, nofollow">` 적용
- **개인정보 없음**: 전화번호·계좌·주민번호 등은 넣지 않았습니다. (참석 여부는 단톡방·개별 연락으로)

## 구성

| 순서 | 섹션 | 파일 위치 (`index.html`) |
| --- | --- | --- |
| 1 | 표지 | `<header class="cover">` |
| 2 | 모시는 글 | `#letter` |
| 3 | 일시 · 장소 | `#when-where` |
| 4 | 식사 · 진행 안내 | `#meal` |
| 5 | 오시는 길 · 주차 | `#directions` |
| 6 | 소식 · 갤러리 | `#news` |
| 7 | 안내 사항 | `#notice` |

```
index.html                      사이트 본문 (모든 문구가 여기에 있음)
assets/
  css/style.css                 디자인 (라이트/다크 모드 자동)
  js/main.js                    주소 복사 버튼, 토스트, 스크롤 등장 효과
  fonts/Pretendard-Bold.woff2   Pretendard Bold (기존 루트 TTF를 woff2로 변환)
  fonts/Hahmlet-Regular.woff2   Hahmlet Regular (제목·이름용 명조, SIL OFL 1.1 — OFL-Hahmlet.txt)
  photos/photo-01~04.svg        사진 자리 일러스트 4장 (placeholder)
  favicon.svg
.nojekyll                       GitHub Pages Jekyll 처리 생략
```

## ✏️ 나중에 채울 곳 (placeholder)

`index.html`에서 점선 밑줄(`class="tbd"`)이 있는 부분이 수정 대상입니다.

- **신부 이름**: `[신부 이름]` — 표지, 모시는 글 서명, 푸터, `<title>`, `og:title` (모두 검색/치환하면 됨)
- **표지**: `2027년 8월`, `서울`, `일시 확정 후 반영`, 한 줄 인사말
- **일시 · 장소 (`#when-where`)**:
  - 날짜 `2027년 8월 ○일 (미정)`, 시간 `예식 시간 미정`
  - 장소 `JW 메리어트 동대문 스퀘어 서울` / `스튜디오 2` / `검토 중` 배지
  - 주소 `서울특별시 종로구 청계천로 279` 및 `주소 복사` 버튼의 `data-copy` 값
  - 카카오맵·네이버지도 링크 (`href`)
- **오시는 길 (`#directions`)**: 지하철 출구, 주차 시간·요금, 버스 정류장
- **사진 4장**: `assets/photos/`에 jpg를 넣고 각 `<figure class="shot">`의 `<img src>`·`alt`·`<figcaption>` 교체
- **공유 미리보기**: `<head>`의 `og:title` · `og:description` (현재 제목에 `[신부 이름]`이 들어 있음)

### 연락처 · 주소를 정했다면

```html
<!-- 일시·장소 카드의 주소 -->
<span id="venue-address">서울특별시 종로구 청계천로 279</span>
<button type="button" class="copy-btn" data-copy="서울특별시 종로구 청계천로 279">
```

주소 문자열 두 곳(`<span>`과 `data-copy`)을 함께 바꿔 주세요. 지도 링크는 `https://map.kakao.com/link/search/장소이름`, `https://map.naver.com/p/search/장소이름` 형식입니다.

## 로컬에서 미리 보기

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## 그대로 둔 파일

원래 `blank-app`에 있던 Streamlit 템플릿/앱 파일은 지우지 않고 그대로 두었습니다: `streamlit_app.py`, `requirements.txt`, `.devcontainer/`, `.github/CODEOWNERS`, `LICENSE`, `Pretendard_Bold.ttf`. 청첩장은 루트의 `index.html`이므로 서로 영향을 주지 않습니다.
