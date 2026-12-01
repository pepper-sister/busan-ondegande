# 🛳️ 부산 온데간데 (Busan Ondegande)

> **"부산 어디 갈지 막막할 때, 온데간데!"**<br/>
> 부산 관광 데이터를 한곳에 모은 **부산광역시 관광특화 웹 서비스**입니다.

- 🏆 **2024 관광데이터 활용 공모전 장려상** 수상작
- 🌐 한국관광공사 · 부산광역시 Tour API, Kakao Map API 등 공공데이터와 오픈 API 적극 활용
- ♻️ UI/UX 및 코드 품질 개선을 위해 **2025년 리팩토링** 진행 (페이지별 컴포넌트 분리, 커스텀 훅 도입, 기능별 스타일 분리)

## ✨ 주요 기능

| 메뉴 | 한 줄 소개 | 사용 기술 / API |
| --- | --- | --- |
| 🗺️ **코스 짜보이소** | 장소를 검색해 Day별 나만의 여행 일정 만들기 | Kakao Map, Drag & Drop, Clipboard |
| 🎡 **인자 머하노?** | 내 위치 주변 관광지·맛집·숙소 추천 | Geolocation, Kakao Geocoder, 한국관광공사 Tour API |
| 🖼️ **이래 가보이소** | 지역·테마별 추천 코스 + 랜덤 코스 | 부산광역시 추천여행 정보 API |
| 🎇 **홈 - 이달의 축제** | 이번 달에 열리는 부산 축제 자동 노출 | 부산광역시 축제정보 API, moment.js |
| 📹 **유튜바 코스** | 유튜버 영상 기반 코스 (현재 서비스 중단) | - |

## 📷 화면 구성

### 🗂️ 홈 - 대시보드

<img width="600" alt="대시보드" src="https://github.com/user-attachments/assets/45f410f7-b354-4cd5-9162-2c9e7c515bb8" />

- **React Router v7** (`createBrowserRouter` + `Outlet`)로 공통 레이아웃(Header/Footer) 안에서 페이지를 전환
- 페이지 이동 시 `ScrollToTop` 컴포넌트가 스크롤 위치를 자동 초기화
- **기능 개요**:
  - <code>코스 짜보이소</code>: 나만의 여행 코스 설계
  - <code>인자 머하노?</code>: 현위치 기반 여행지 추천
  - <code>이래 가보이소</code>: 지역·테마별 추천 코스
  - <code>유튜바 코스</code>: 유튜버 여행 코스 제공

---

### 🎇 홈 - 축제 정보

<img width="600" alt="축제정보" src="https://github.com/user-attachments/assets/59fbb931-f4f2-434f-9bf9-1bf9be7dde77" />

- **부산광역시\_부산축제정보 서비스 API**로 축제 데이터를 수집 (`useFestival` 커스텀 훅)
- **moment.js**로 현재 월을 구한 뒤, 월별로 큐레이션한 축제 ID(`UC_SEQ`) 목록과 대조해 **이달의 축제만 자동 필터링**
- 사용자에게 이달의 축제 정보를 직관적으로 제공

---

### 🗺️ 코스 짜보이소 - 지도

<img width="600" alt="코스짜보이소" src="https://github.com/user-attachments/assets/1bfe5aac-ca17-4926-90c0-d634f92b85a8" />

- **Kakao Map API**의 키워드 장소 검색으로 상위 5개 결과를 제공 (`usePlacesSearch`)
- 검색된 장소의 **이름·주소·좌표**를 기반으로 마커를 표시하고, `LatLngBounds`로 결과가 한눈에 보이도록 지도 범위를 자동 조정
- SDK 로딩과 지도 초기화, 창 크기 변경 시 **디바운스된 `relayout`** 처리를 `useKakaoMap` 훅으로 분리

---

### 📑 코스 짜보이소 - 일정 관리

<img width="600" alt="여행일정" src="https://github.com/user-attachments/assets/3516f1fa-3445-4c83-a78a-ee192584941e" />

- **Day 추가/삭제**로 최대 **9일**까지 일정 구성, 삭제 시 `Day 1, 2, …` 제목과 방문 순서가 자동 재정렬 (`useDaysManager`)
- **clipboard.js**로 `Day별 순서 · 장소명 · 주소` 형태의 텍스트를 한 번에 복사해 공유 가능 (`useClipboard`)
- 동선 확인 버튼을 누르면 Kakao Map 위에 **순번 마커와 Polyline**으로 전체 이동 경로를 시각화
- **react-beautiful-dnd** 기반 **드래그 앤 드롭**으로 코스 순서 조정, Day 간 이동도 가능

---

### 🎡 인자 머하노?

<img width="600" alt="인자머하노" src="https://github.com/user-attachments/assets/806f980d-85b7-4026-a22a-e44a48973866" />

- **Geolocation API**로 현재 위치를 감지하고, **Kakao Geocoder**로 좌표를 주소로 변환해 표시
- 주소 직접 검색도 지원하며, 주소 검색 결과가 없으면 **키워드 장소 검색**으로 자동 대체
- **한국관광공사 Tour API (국문 관광정보 서비스, 위치기반 목록 조회)** 로 관광지(12) · 음식점(39) · 숙박(32) 카테고리별 주변 장소 표시
- **검색 반경 슬라이더**(기본 1.5km)는 디바운스를 적용해 불필요한 API 호출을 방지
- 이미지가 있는 장소만 노출하고, `http` 이미지는 `https`로 변환해 혼합 콘텐츠 문제 방지
- 카드를 클릭하면 Kakao Map 검색 페이지로 연결

---

### 🖼️ 이래 가보이소

<img width="600" alt="이래가보이소" src="https://github.com/user-attachments/assets/e7f43ca3-9c15-4936-8c93-44d99d3eafe1" />

- **부산광역시\_부산추천여행정보 서비스 API**의 XML 응답을 `DOMParser`로 파싱해 코스 데이터로 가공
- **구·군(지역) 다중 선택 × 테마 다중 선택** 필터링 (`전체` 토글 지원, 테마→콘텐츠ID 매핑 데이터 `themeToSEQ` 활용)
- **랜덤 코스** 기능으로 선택한 조건에 맞는 코스 중 하나를 무작위 추천
- 코스 카드를 누르면 팝업으로 상세 설명·교통·휴무 정보 확인

---

### 📹 유튜바코스

 <img width="600" alt="유튜바코스" src="https://github.com/user-attachments/assets/aed8762c-1cdf-48c8-8ecf-4da3ff78022b" />

- **초기 버전 (리팩토링 전)**:
  - 부산을 여행한 유튜버들의 영상을 기반으로 한 코스 제공 기능 구현
  - **Kakao Map API**로 영상 내 장소를 시각화하고 동선 표시
  - 조회수 정렬로 인기 코스 탐색 가능
- ⚠️ **현재 상태**:
  - 해당 기능은 백엔드 API 서비스 중단으로 인해 더 이상 제공되지 않음
  - 향후 기능 대체 또는 백엔드 API 서비스 재개 검토 중

---

## 🛠️ 기술 스택

| 구분 | 사용 기술 |
| --- | --- |
| **Frontend** | React 19, React Router v7, Create React App (react-scripts 5) |
| **Styling** | CSS3 (기능·컴포넌트별 CSS 파일 분리, Flex/Grid 반응형 레이아웃), Font Awesome |
| **라이브러리** | react-beautiful-dnd, clipboard.js, moment.js |
| **외부 API** | Kakao Map JavaScript API (지도·Geocoder·장소 검색), 한국관광공사 Tour API, 부산광역시 공공데이터 API (축제·추천여행) |
| **배포 / 서버리스** | Netlify, Netlify Functions (CORS 우회 프록시) |

<div align="center">

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![React.js](https://img.shields.io/badge/-ReactJs-61DAFB?logo=react&logoColor=white&style=for-the-badge)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)
![Netlify](https://img.shields.io/badge/Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)

</div>

---

## 📁 폴더 구조

기능(페이지) 단위로 `components / hooks / styles / data`를 묶어 관리합니다.

```
busan-ondegande
├── netlify/functions/proxy.js   # CORS 우회용 서버리스 프록시
├── public/                      # index.html, SPA 리다이렉트(_redirects)
└── src
    ├── index.js                 # 라우터 설정 (createBrowserRouter)
    ├── App.js                   # 공통 레이아웃 (Header / Outlet / Footer)
    ├── components/              # 공통 컴포넌트 (Header, Footer, ScrollToTop)
    ├── pages/                   # 라우트 단위 페이지 (Home, MakeCourse, DoNow, GoThis, Youtuber)
    ├── home/                    # 홈: Hero, Feature, Festival + hooks/useFestival
    ├── makeCourse/              # 코스 짜보이소
    │   └── hooks/               # useKakaoMap, usePlacesSearch, useDaysManager, useClipboard
    ├── doNow/                   # 인자 머하노?: 위치 검색, 카테고리, 반경, 결과 카드
    ├── goThis/                  # 이래 가보이소
    │   └── data/                # regions, themes, themeToSEQ
    └── styles/                  # 전역 Header / Footer 스타일
```

---

## 🔍 핵심 구현 포인트

- **커스텀 훅으로 로직과 UI 분리**: Kakao 지도 초기화(`useKakaoMap`), 장소 검색·마커(`usePlacesSearch`), Day/코스 상태 관리(`useDaysManager`), 클립보드(`useClipboard`), 축제 데이터(`useFestival`)를 훅으로 분리해 컴포넌트를 선언적으로 유지
- **Kakao Map SDK 동적 로딩**: `autoload=false`로 스크립트를 필요할 때 주입하고 `kakao.maps.load` 콜백에서 초기화, 이미 로드된 경우 중복 주입 방지
- **Netlify Functions 프록시**: 브라우저에서 직접 호출이 막히는 Tour API를 `proxy.js`가 대신 요청해 CORS 문제 해결
- **성능·UX 최적화**: 지도 리사이즈와 반경 슬라이더에 디바운스 적용, 마커 재검색 시 기존 마커 제거 및 지도 범위 자동 맞춤
- **일정 상태 불변 관리**: 코스 추가·삭제·드래그 이동 시마다 순서(`order`)와 Day 제목을 재계산해 데이터 일관성 유지
- **공공데이터 가공**: JSON(Tour API, 축제)과 XML(추천여행) 등 서로 다른 응답 포맷을 필터링·매핑해 일관된 UI 데이터로 변환

---

## 🚀 설치 및 실행 방법

### 1. 사전 준비

- Node.js 18 이상, Yarn (또는 npm)
- [공공데이터포털](https://www.data.go.kr) 서비스 키 (한국관광공사 국문 관광정보, 부산광역시 축제·추천여행 API 활용 신청)
- [Kakao Developers](https://developers.kakao.com) JavaScript 키 (사용할 도메인 등록 필요)

### 2. 설치

```bash
git clone https://github.com/pepper-sister/busan-ondegande.git
cd busan-ondegande
yarn install
```

### 3. 환경 변수 설정

프로젝트 루트에 `.env` 파일을 생성합니다.

```env
REACT_APP_SERVICE_KEY=발급받은_공공데이터포털_서비스_키
REACT_APP_KAKAO_JAVASCRIPT_KEY=발급받은_카카오_JavaScript_키
```

### 4. 실행 및 빌드

```bash
yarn start    # 개발 서버 실행 (http://localhost:3000)
yarn build    # 프로덕션 빌드 (build/)
```

> 💡 **참고**: `인자 머하노?` 기능은 Netlify Functions 프록시(`/.netlify/functions/proxy`)를 사용합니다. 로컬에서 프록시까지 함께 테스트하려면 `netlify dev`(Netlify CLI)로 실행하고, 코드 내 프록시 주소를 로컬 주소로 바꿔 사용하세요.

---

### 💡 배운점

- **공공데이터 API 통합**: 다양한 기관의 Open API를 조합하여 일관된 데이터 구조로 가공 및 렌더링
- **지도 UX 설계 능력**: Kakao Map을 활용한 마커·동선·검색 기능 구현을 통해 지도 UI/UX에 대한 이해도 강화
- **협업 중심의 개발 프로세스**: GitHub를 통한 버전 관리, API 문서 기반 협업, 공모전 제출용 문서 정리
- **코드 구조화 및 리팩토링 경험**: 2025년 리팩토링 과정에서 컴포넌트 구조 개선, 기능별 CSS 분리, 커스텀 훅 기반 상태 관리 최적화
