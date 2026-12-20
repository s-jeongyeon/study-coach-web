import { createContext, useContext, useState } from 'react'

const StudyContext = createContext(null)

export function StudyProvider({ children }) {
  const [attempts, setAttempts] = useState([])
  const [goal, setGoal] = useState(null) // ★ 목표 칸 (처음엔 비어 있음)

  function addAttempt(attempt) {
    setAttempts([...attempts, attempt])
  }

  // ★ 목표 저장하기
  function saveGoal(newGoal) {
    setGoal(newGoal)
  }

  return (
    // ★ goal, saveGoal도 게시판에 같이 붙이기
    <StudyContext.Provider value={{ attempts, addAttempt, goal, saveGoal }}>
      {children}
    </StudyContext.Provider>
  )
}

export function useStudy() {
  return useContext(StudyContext)
}