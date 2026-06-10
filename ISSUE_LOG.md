# 기능 단위 작업 기록

## 0. 전체 구조 잡기

- 작업 내용: Vite 기반 React 프로젝트 구조를 만들고 `src/components`, `src/utils` 폴더를 나누었다.
- 확인 내용: 화면 전체 상태는 `App.jsx`에서 관리하고, UI는 컴포넌트 단위로 분리했다.
- 메모: 1차 Todo 앱의 `app.js`에서 상태 변수, 날짜 유틸, 렌더링 함수, CRUD 함수를 먼저 나누어 보고 React 컴포넌트로 옮겼다.

## 1. 프로젝트 세팅하기

- 작업 내용: React 18, Vite 5, Tailwind CSS v4 기준으로 `package.json`, `vite.config.js`, `index.css`를 설정했다.
- 확인 내용: `src/main.jsx`에서 `App` 컴포넌트를 렌더링하도록 연결했다.

## 2. Todo CRUD 마이그레이션

- 작업 내용: `TodoForm`, `TodoList`, `TodoItem` 컴포넌트로 생성, 조회, 수정, 완료, 삭제 기능을 구현했다.
- 확인 내용: 빈 문자열은 추가되지 않도록 막고 안내 메시지를 표시했다.
- 수정 방식: `prompt()` 대신 `isEditing` 상태를 사용해서 인라인 수정창을 띄웠다.

## 3. 상태별 필터링

- 작업 내용: `currentFilter` 상태를 만들고 전체, 진행 중, 완료 탭을 구현했다.
- 확인 내용: 현재 선택된 탭은 보라색 배경으로 구분했고, 필터를 바꿔도 Todo 원본 데이터는 유지된다.

## 4. Todo 일간 뷰

- 작업 내용: `selectedDate` 상태를 만들고 Todo 생성 시 현재 날짜가 `date` 값으로 저장되도록 했다.
- 확인 내용: 이전/다음 버튼으로 날짜를 바꾸면 해당 날짜의 Todo만 보인다.

## 5. localStorage 연동

- 작업 내용: `useState` 함수형 초기화로 저장된 데이터를 불러오고, `useEffect`로 변경사항을 자동 저장했다.
- 확인 내용: `todos`, `selectedDate`, `weekBaseDate`가 각각 localStorage에 JSON 형태로 저장된다.

## 도전. 주간 뷰

- 작업 내용: 1차 과제의 주간 뷰를 기준으로 월요일부터 일요일까지 한 주 날짜를 표시하고, 각 날짜별 Todo 개수를 보여주도록 했다.
- 확인 내용: 날짜를 클릭하면 일간 뷰의 선택 날짜가 바뀌고, 이전 주/다음 주 이동도 가능하다.
