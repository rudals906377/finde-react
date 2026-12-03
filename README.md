# FINDE 홈페이지 React 재구현

「웹프로그래밍 활용」 기말 과제(Term Project)입니다.
뷰티 기록 서비스 FINDE의 홈페이지 [finde.beauty](https://finde.beauty)를 React 함수형 컴포넌트로 다시 만들었습니다.

**바로 보기: https://rudals906377.github.io/finde-react/**

- 과목: 웹프로그래밍 활용 (담당교수 민경주)
- 학과: 인공지능 소프트웨어
- 학번·이름: 2601110292 오경민

## 구현한 페이지

| 주소 | 페이지 |
| --- | --- |
| `/` | 고객용 홈 — 스크롤하면 앱 화면이 바뀌는 소개, 앱 내려받기, 자주 묻는 질문 |
| `/for-shops` | 매장용 소개 — 기능 소개, 시작하는 방법, 자주 묻는 질문 |
| `/guides/beauty-records` | 뷰티·시술 기록 이용 가이드 |
| `/shop` | 매장관리 — 로그인, 오늘, 고객, 예약판, 매출, 회원권, 문의, 매장 정보 |

매장관리는 서버 대신 예시 데이터를 쓰고, 입력한 내용은 브라우저(localStorage)에만 저장됩니다.
`/shop`에서 「데모 매장으로 둘러보기」를 누르면 바로 들어갈 수 있습니다.

## 사용 기술

- React 18 (함수형 컴포넌트), React Router 6, Vite 5
- useState, useEffect, useRef, useMemo, useReducer + Context API
- IntersectionObserver(스크롤 위치에 따라 화면 바꾸기), 반응형 CSS

## 실행 방법

공개 주소는 `npm run build` 결과(`dist`)를 `gh-pages` 가지에 올려 GitHub Pages로 보여 줍니다.

```bash
npm install
npm run dev
```

브라우저에서 http://localhost:5173 을 엽니다.

## 폴더 구조

```
src/
├─ App.jsx           라우트 정의
├─ components/       머리글, 바닥글, 스토리 스크롤, 휴대폰 틀, FAQ, 앱 내려받기
├─ data/stories.js   소개 구역·FAQ 데이터
├─ pages/            고객용 홈, 매장용 소개, 가이드, 없는 페이지
└─ shop/             매장관리 화면과 상태 관리(ShopContext)
```

앱 화면 이미지와 로고는 FINDE(finde.beauty)의 것을 사용했습니다.
