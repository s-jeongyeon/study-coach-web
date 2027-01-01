# 학습 코치 에이전트 - 화면 (study-coach-web)

같은 개념을 다시 틀리면 **난이도 대신 설명 방식을 바꿔 주는** 학습 코치 에이전트의 React 화면입니다.
코치 판단, Claude 설명, 학습 기록은 백엔드 [study-coach-agent](https://github.com/s-jeongyeon/study-coach-agent)(FastAPI)가 담당합니다.

![문제 풀이 화면](docs/web-quiz-switch.png)

## 화면

| 화면 | 하는 일 |
|---|---|
| 문제 풀이 | 개념을 골라 문제를 풀고, 틀리면 코치의 판단(같은 방식 / 방식 바꿈 / 선수 개념)과 Claude 설명을 바로 보여 줌 |
| 학습 기록 | 개념별 정답률 차트, 숙달한 개념, 다음에 복습할 개념, 나에게 잘 맞는 설명 방식, 최근 오답 |
| 학습 목표 | 목표·시험 날짜(D-day)·하루 목표·집중 개념 저장, 오늘 푼 문제 진행률 |

## 설계에서 신경 쓴 점

- **정답은 서버에만:** 화면은 정답을 뺀 문제만 받고, 채점은 서버가 합니다. 개발자 도구로 정답을 볼 수 없습니다.
- **API 키는 화면에 없음:** Claude API 키는 백엔드 `.env`에만 있고, 화면 코드에는 들어 있지 않습니다.
- **기록은 DB 기준:** 학습 기록, 목표, 오늘 푼 문제 수는 모두 서버 DB에서 가져와 새로고침해도 사라지지 않습니다.
- **Vite 프록시:** 화면에서 `/api/...`로 요청하면 Vite가 FastAPI 서버(8000번)로 전달합니다.

## 기술 스택

React, Vite, React Router, Tailwind CSS, Recharts

## 실행 방법

먼저 백엔드 서버를 켭니다 (`uvicorn api:app --reload`, 자세한 방법은 백엔드 저장소 README).

```bash
npm install
npm run dev
```

http://localhost:5173 에 접속해 이름을 입력하면 시작합니다.
