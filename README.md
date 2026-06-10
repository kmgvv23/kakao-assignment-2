# React Todo App

Vanilla JS로 만들었던 Todo 앱을 React Function Component 구조로 다시 구현한 프로젝트입니다.

## 실행 방법

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:5173`으로 접속합니다.

## 구현한 기능

- Vite + React 프로젝트 구성
- Tailwind CSS v4 Vite 플러그인 설정
- Todo 생성, 조회, 수정, 완료 처리, 삭제
- 빈 입력값 안내 메시지
- `prompt()` 대신 인라인 수정 입력창 사용
- 전체 / 진행 중 / 완료 필터링
- 선택 날짜 기준 일간 Todo 관리
- 주간 뷰에서 날짜 선택, 이전 주/다음 주 이동, 날짜별 Todo 개수 표시
- 오늘 날짜 시각적 구분
- Todo, 선택 날짜, 주간 기준 날짜 localStorage 저장

## 직접 확인한 흐름

1. Todo 입력 후 추가 버튼을 눌렀을 때 목록에 표시되는지 확인
2. 빈 값으로 추가했을 때 안내 메시지가 나오는지 확인
3. 수정 버튼을 눌렀을 때 인라인 입력창으로 바뀌는지 확인
4. 체크박스로 완료 처리 후 취소선이 보이는지 확인
5. 전체 / 진행 중 / 완료 탭이 각각 맞게 필터링되는지 확인
6. 날짜를 이동했을 때 날짜별 Todo가 따로 관리되는지 확인
7. 새로고침 후 localStorage 데이터가 유지되는지 확인

## 1차 과제와 달라진 점

Vanilla JS에서는 `querySelector`, `createElement`, `classList`로 DOM을 직접 수정했지만, React에서는 `todos`, `currentFilter`, `selectedDate`, `weekBaseDate` 같은 상태를 바꾸면 화면이 자동으로 다시 그려지도록 만들었습니다. 수정 기능은 `isEditing` 상태를 이용해 Todo 항목 안에서 바로 입력창이 나타나도록 바꿨습니다.
