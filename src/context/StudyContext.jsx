import { createContext, useContext, useState } from 'react'

// 1. 게시판 만들기
const StudyContext = createContext(null)

// 2. 게시판을 설치하는 컴포넌트
export function StudyProvider({ children }) {
  const [attempts, setAttempts] = useState([])

  function addAttempt(attempt) {
    setAttempts([...attempts, attempt])
  }

  return (
    <StudyContext.Provider value={{ attempts, addAttempt }}>
      {children}
    </StudyContext.Provider>
  )
}

// 3. 게시판을 보러 가는 함수
export function useStudy() {
  return useContext(StudyContext)
}