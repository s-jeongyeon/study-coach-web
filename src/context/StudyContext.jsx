import { createContext, useContext, useState } from 'react'
import { registerLearner } from '../api'

const StudyContext = createContext(null)

// 새로고침해도 학습자 정보가 남도록 브라우저 저장소에서 꺼내 온다
function loadLearner() {
  try {
    return JSON.parse(localStorage.getItem('learner'))
  } catch {
    return null
  }
}

export function StudyProvider({ children }) {
  const [attempts, setAttempts] = useState([])
  const [goal, setGoal] = useState(null)
  const [learner, setLearner] = useState(loadLearner) // { learner_id, name }
  const [lastExplain, setLastExplain] = useState(null) // 마지막으로 틀린 문제와 서버 응답

  function addAttempt(attempt) {
    setAttempts((prev) => [...prev, attempt])
  }

  function saveGoal(newGoal) {
    setGoal(newGoal)
  }

  // 이름으로 서버에 학습자 등록
  async function login(name) {
    const data = await registerLearner(name)
    setLearner(data)
    try {
      localStorage.setItem('learner', JSON.stringify(data))
    } catch {
      // 저장이 안 되는 환경이면 이번 접속 동안만 기억
    }
  }

  function logout() {
    setLearner(null)
    try {
      localStorage.removeItem('learner')
    } catch {
      // 무시
    }
  }

  return (
    <StudyContext.Provider
      value={{
        attempts, addAttempt, goal, saveGoal,
        learner, login, logout,
        lastExplain, setLastExplain,
      }}
    >
      {children}
    </StudyContext.Provider>
  )
}

export function useStudy() {
  return useContext(StudyContext)
}
