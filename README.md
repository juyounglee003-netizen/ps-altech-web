# 풍산알텍 웹사이트

(주)풍산알텍(https://ps-altech.com) 홈페이지. Canva 웹사이트를 정적 HTML/CSS로 옮기고 반응형으로 다시 디자인한 버전입니다. 빌드 도구 없이 GitHub Pages에 바로 올릴 수 있습니다.

## 구조

```
index.html       HOME
company.html     회사소개 · 연혁 · 인증 현황 · 오시는 길
process.html     제조공정 9단계 · 압출 재질 및 최대 규격
facility.html    생산 설비 · 설비 특징 · 측정 장비 · 보유 금형
products.html    사업 분야 6종 · 주문생산
assets/css/style.css
assets/js/main.js   헤더/모바일 메뉴, 페이지 내 탭 표시, 이미지 확대 보기
assets/img/         기존 사이트에서 가져온 이미지 (용량 최적화)
```

## GitHub Pages 배포

1. GitHub에 새 저장소를 만들고 이 폴더 내용을 그대로 push 합니다.
2. 저장소 **Settings → Pages**에서 Source를 `Deploy from a branch`, 브랜치 `main` / 폴더 `/ (root)`로 지정합니다.
3. 몇 분 뒤 `https://<계정>.github.io/<저장소>/`에서 확인할 수 있습니다.

### 기존 도메인(ps-altech.com) 연결

1. Settings → Pages → **Custom domain**에 `ps-altech.com` 입력 (저장소에 `CNAME` 파일이 생성됩니다).
2. 도메인 관리 업체의 DNS에서 Canva를 가리키던 레코드를 지우고 아래로 교체합니다.
   - `A` 레코드 (@): `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` 레코드 (www): `<계정>.github.io`
3. DNS 반영 후 **Enforce HTTPS**를 켭니다.

## 로컬에서 보기

HTML 파일을 브라우저로 바로 열어도 되고, 지도(iframe)까지 확인하려면 간단한 로컬 서버를 쓰면 됩니다.

```bash
python -m http.server 8000
```

## 내용 수정

- 텍스트는 각 HTML 파일에서 바로 수정합니다. 머리글/바닥글은 다섯 페이지에 같은 내용이 들어 있으므로 바꿀 때는 모두 수정해야 합니다.
- 색상과 여백은 `assets/css/style.css` 맨 위 `:root` 변수에서 조정합니다.
- 연혁 추가: `company.html`의 `.history__row` 블록을 복사해 붙이면 됩니다.

## 기존 사이트 대비 변경 사항

- 콘텐츠(문구·수치·이미지)는 기존 사이트 그대로 사용했습니다.
- 영문 오탈자 수정: Manufacuring → Manufacturing, FACITLITY → FACILITY, EXTRUISION → EXTRUSION, Furnance → Furnace, Alluminum → Aluminum
- 팩스 번호 표기 통일: 031-9894205 → 031-989-4205
- '산업재, 소비재' 설명 문단은 기존 사이트 그대로 두었는데, 자동차 분야 설명과 같은 문구입니다. 전용 문구가 정해지면 `products.html`의 `#industrial` 부분에서 바꾸면 됩니다.
- 인증서 이미지에 인증서 이름 캡션을 달았습니다 (인증서 원본 기준).
