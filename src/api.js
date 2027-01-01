// 학습 코치 API 서버를 부르는 함수 모음
// vite.config.js의 proxy 설정 덕분에 '/api/...'로 부르면 FastAPI 서버(8000번)로 간다.

async function request(path, options = {}) {
  const res = await fetch(`/api${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    // DB에 없는 학습자 번호면(기록을 지웠거나 다른 컴퓨터) 저장된 이름을 지우고 다시 입력받는다
    if (res.status === 404 && String(body.detail).startsWith('등록되지 않은 학습자')) {
      try {
        localStorage.removeItem('learner')
      } catch {
        // 무시
      }
      window.location.reload()
    }
    throw new Error(body.detail || `서버 요청 실패 (${res.status})`)
  }
  return res.json()
}

// 공부할 수 있는 개념 목록
export function getConcepts() {
  return request('/concepts')
}

// 이름으로 학습자 등록 (이미 있으면 그 학생 번호를 돌려줌)
export function registerLearner(name) {
  return request('/learners', { method: 'POST', body: JSON.stringify({ name }) })
}

// 문제 하나 받기 (정답은 들어 있지 않음). exclude: 이미 낸 문제 id 목록
export function getQuestion(concept, exclude = []) {
  const params = new URLSearchParams({ concept, exclude: exclude.join(',') })
  return request(`/question?${params}`)
}

// 답 제출 → 채점 결과, (틀리면) 코치 판단과 Claude 설명
export function submitAnswer({ learnerId, questionId, chosen, target }) {
  return request('/answer', {
    method: 'POST',
    body: JSON.stringify({
      learner_id: learnerId,
      question_id: questionId,
      chosen,
      target,
    }),
  })
}

// 개념별 풀이 요약 (DB 기록)
export function getSummary(learnerId) {
  return request(`/learners/${learnerId}/summary`)
}


// 학습 기록 화면에 필요한 것 한 번에 (요약, 개념별 정답률, 최근 오답, 설명 방식별 효과)
export function getDashboard(learnerId) {
  return request(`/learners/${learnerId}/dashboard`)
}


// 저장된 학습 목표와 오늘 푼 문제 수
export function getGoal(learnerId) {
  return request(`/learners/${learnerId}/goal`)
}

// 학습 목표 저장 (있으면 덮어씀)
export function saveGoal(learnerId, { text, examDate, dailyTarget, focusConcepts }) {
  return request(`/learners/${learnerId}/goal`, {
    method: 'PUT',
    body: JSON.stringify({
      text,
      exam_date: examDate,
      daily_target: Number(dailyTarget),
      focus_concepts: focusConcepts,
    }),
  })
}