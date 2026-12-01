# 🛳️ 부산 온데간데 (Busan Ondegande)

> 부산 관광 데이터를 한곳에 모은 부산광역시 관광특화 웹 서비스<br/>
> 2024 관광데이터 활용 공모전 장려상 수상작<br/>
> 공공데이터(한국관광공사 · 부산광역시 Tour API) 및 Kakao Map API 통합 연동<br/>
> 커스텀 훅 분리 및 디바운싱을 통한 유지보수성과 성능 최적화 적용 (2025년 리팩토링)

<div align="center">

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![React.js](https://img.shields.io/badge/-ReactJs-61DAFB?logo=react&logoColor=white&style=for-the-badge)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)
![Netlify](https://img.shields.io/badge/Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)

</div>

## 📷 프로젝트 소개

### 🗂️ 홈 - 대시보드

<img width="600" alt="대시보드" src="https://github.com/user-attachments/assets/45f410f7-b354-4cd5-9162-2c9e7c515bb8" />

- **React Router v7** (`createBrowserRouter` + `Outlet`)로 공통 레이아웃(Header/Footer) 안에서 페이지별 관심사를 분리
- 페이지 이동 시 `ScrollToTop` 컴포넌트가 스크롤 위치를 자동 초기화
- <code>코스 짜보이소</code>, <code>인자 머하노?</code>, <code>이래 가보이소</code>, <code>유튜바 코스</code> 등 4가지 핵심 관광 탐색 기능 제공

---

### 🎇 홈 - 축제 정보

<img width="600" alt="축제정보" src="https://github.com/user-attachments/assets/59fbb931-f4f2-434f-9bf9-1bf9be7dde77" />

- **부산광역시\_부산축제정보 서비스 API**를 `useFestival` 커스텀 훅으로 분리해 데이터 수집 및 상태 관리
- **moment.js**로 현재 월을 판별한 뒤, 월별 큐레이션 축제 ID(`UC_SEQ`)와 대조해 **이달의 축제만 자동 필터링**

---

### 🗺️ 코스 짜보이소 - 지도

<img width="600" alt="코스짜보이소" src="https://github.com/user-attachments/assets/1bfe5aac-ca17-4926-90c0-d634f92b85a8" />

- **Kakao Map API** 키워드 검색(`usePlacesSearch`)으로 상위 5개 장소의 이름·주소·좌표 기반 마커 표시
- `LatLngBounds`를 활용해 검색된 모든 장소가 한눈에 들어오도록 지도 범위 자동 조정
- SDK 동적 로딩 및 창 크기 변경 시 **디바운스된 `relayout`** 처리를 `useKakaoMap` 훅으로 모듈화

---

### 📑 코스 짜보이소 - 일정 관리

<img width="600" alt="여행일정" src="https://github.com/user-attachments/assets/3516f1fa-3445-4c83-a78a-ee192584941e" />

- **Day 추가/삭제**로 최대 9일까지 일정을 구성하고, 삭제 시 `Day 1, 2, …` 제목과 방문 순서를 자동 재정렬 (`useDaysManager`)
- **react-beautiful-dnd** 기반 **드래그 앤 드롭**으로 Day 내 순서 변경 및 Day 간 장소 이동 지원
- 동선 확인 시 Kakao Map 위에 **순번 마커와 Polyline**으로 전체 이동 경로 시각화, **clipboard.js**로 텍스트 일괄 공유 (`useClipboard`)

---

### 🎡 인자 머하노?

<img width="600" alt="인자머하노" src="https://github.com/user-attachments/assets/806f980d-85b7-4026-a22a-e44a48973866" />

- **Geolocation API**와 **Kakao Geocoder**로 현재 위치를 감지해 주소로 변환하고, 주소 검색 실패 시 키워드 검색으로 자동 대체
- **한국관광공사 Tour API (위치기반 목록 조회)** 로 관광지(12) · 음식점(39) · 숙박(32) 카테고리별 주변 정보 제공
- **검색 반경 슬라이더**(기본 1.5km)에 디바운스를 적용해 불필요한 API 재호출 방지

---

### 🖼️ 이래 가보이소

<img width="600" alt="이래가보이소" src="https://github.com/user-attachments/assets/e7f43ca3-9c15-4936-8c93-44d99d3eafe1" />

- **부산광역시\_부산추천여행정보 서비스 API**의 XML 응답을 `DOMParser`로 파싱해 일관된 JSON 데이터 구조로 가공
- **구·군(지역) 다중 선택 × 테마 다중 선택** 필터링(`themeToSEQ` 매핑 활용) 및 조건 기반 **랜덤 코스 추천** 제공
- 코스 카드 클릭 시 모달 팝업을 통해 상세 설명·교통·휴무 정보 안내

---

### 📹 유튜바 코스

 <img width="600" alt="유튜바코스" src="https://github.com/user-attachments/assets/aed8762c-1cdf-48c8-8ecf-4da3ff78022b" />

- **초기 구현**: 유튜버 여행 영상 기반 코스를 **Kakao Map API** 동선으로 시각화하고 조회수순 탐색 지원
- ⚠️ **현재 상태**: 외부 백엔드 API 서비스 중단으로 현재 비활성화 상태이며, 향후 대체 API 연동 검토 중

---

## 🛠️ 기술 스택

| 구분        | 사용 기술                                                                                |
| ----------- | ---------------------------------------------------------------------------------------- |
| 프레임워크  | React 19, React Router v7, Create React App (react-scripts 5)                            |
| 스타일      | CSS3 (기능·컴포넌트별 CSS 분리, Flex/Grid 반응형 레이아웃), Font Awesome                 |
| 라이브러리  | react-beautiful-dnd, clipboard.js, moment.js                                             |
| 외부 API    | Kakao Map JavaScript API (지도·Geocoder·장소 검색), 한국관광공사 Tour API, 부산광역시 API |
| 배포/서버리스 | Netlify, Netlify Functions (CORS 우회 프록시)                                            |

- **React Router v7**: 중첩 라우팅(`Outlet`) 및 공통 레이아웃 구조 설계
- **커스텀 훅 아키텍처**: 지도 제어, 장소 검색, 일정 상태 관리를 훅으로 분리해 선언적 UI 유지
- **Netlify Functions**: 서버리스 프록시를 통한 외부 공공 API 통신 보안 및 CORS 해결

---

## 🔧 트러블슈팅

### 1. 브라우저에서 공공데이터 API 직접 호출 시 CORS 에러 발생

- **문제**: 클라이언트 브라우저에서 한국관광공사 Tour API를 직접 요청할 때 CORS 정책으로 인해 호출이 차단되었습니다.
- **해결**: `netlify/functions/proxy.js` 서버리스 프록시 함수를 구축해 클라이언트가 프록시 엔드포인트를 거쳐 안전하게 데이터를 수신하도록 해결했습니다.

### 2. 반경 슬라이더 조작 및 창 크기 변경 시 과도한 API·리렌더 호출

- **문제**: 사용자가 검색 반경 슬라이더를 드래그할 때마다 매 순간 API 요청이 발생하고, 브라우저 리사이즈 시 지도 영역이 깨지는 현상이 있었습니다.
- **해결**: 반경 변경 핸들러와 Kakao Map `relayout` 함수에 **디바운스(Debounce)**를 적용해 조작이 멈춘 시점에만 요청을 실행하도록 최적화했습니다.

### 3. 비동기 SDK 로딩 순서 충돌 및 Mixed Content(HTTP 이미지) 차단

- **문제**: Kakao Map SDK 스크립트가 완전히 로드되기 전에 지도 객체가 초기화되거나, 공공 API의 `http://` 이미지 경로가 HTTPS 환경에서 차단되는 문제가 있었습니다.
- **해결**: `autoload=false`와 `kakao.maps.load` 콜백으로 SDK 초기화 시점을 제어하고, 이미지 URL의 `http` 프로토콜을 `https`로 일괄 변환해 해결했습니다.

---

## 🚀 설치 및 실행 방법

```bash
# 1. 저장소 클론 및 의존성 설치
git clone https://github.com
cd busan-ondegande
yarn install

# 2. 환경 변수 설정 (프로젝트 루트에 .env 생성)
REACT_APP_SERVICE_KEY=<공공데이터포털_서비스_키>
REACT_APP_KAKAO_JAVASCRIPT_KEY=<카카오_JavaScript_키>

# 3. 개발 서버 실행 → http://localhost:3000
yarn start
```

| 명령어       | 설명                                             |
| ------------ | ------------------------------------------------ |
| `yarn start` | 개발 서버 실행                                   |
| `yarn build` | 프로덕션 빌드 (`build/`)                         |
| `netlify dev`| Netlify Functions 로컬 프록시 환경 포함 개발 실행 |

---

### 💡 배운점

- **공공데이터 API 통합 및 파싱**: JSON과 XML 등 서로 다른 공공 API 응답 포맷을 일관된 데이터 구조로 정제·가공하는 역량 습득
- **지도 기반 UX 설계**: Kakao Map의 마커, 폴리라인, 좌표 경계(`LatLngBounds`) 제어를 통한 직관적인 여행 동선 UI 구현
- **리팩토링을 통한 코드 품질 개선**: 2025년 리팩토링을 거치며 거대한 페이지 컴포넌트를 기능별 폴더와 커스텀 훅으로 분리해 유지보수성 향상
