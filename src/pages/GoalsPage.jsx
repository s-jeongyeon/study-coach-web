import { useState } from 'react'
import { useStudy } from '../context/StudyContext'
import allQuestions from '../mocks/questions.json'

const concepts = [...new Set(allQuestions.map((q) => q.concept))]

// 시험까지 며칠 남았는지 계산
function getDDay(dateText) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const exam = new Date(dateText + 'T00:00:00')
  return Math.round((exam - today) / (1000 * 60 * 60 * 24))
}

export default function GoalsPage() {
  const { goal, saveGoal } = useStudy()

  // ① 입력창마다 칠판 하나씩 (저장된 목표가 있으면 그 값으로 시작)
  const [text, setText] = useState(goal ? goal.text : '')
  const [examDate, setExamDate] = useState(goal ? goal.examDate : '')
  const [dailyTarget, setDailyTarget] = useState(goal ? goal.dailyTarget : 10)
  const [focusConcepts, setFocusConcepts] = useState(goal ? goal.focusConcepts : [])
  const [saved, setSaved] = useState(false)

  // ② 집중 개념 버튼: 누르면 고르고, 다시 누르면 빼기
  function toggleConcept(name) {
    if (focusConcepts.includes(name)) {
      setFocusConcepts(focusConcepts.filter((c) => c !== name))
    } else {
      setFocusConcepts([...focusConcepts, name])
    }
    setSaved(false)
  }

  // ③ 저장하기
  function handleSubmit(e) {
    e.preventDefault()
    saveGoal({
      text,
      examDate,
      dailyTarget: Number(dailyTarget),
      focusConcepts,
    })
    setSaved(true)
  }

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">학습 목표</h1>

      {/* 목표 입력 */}
      <form onSubmit={handleSubmit} className="space-y-5 rounded-xl border bg-white p-6">
        <label className="block">
          <span className="mb-1 block text-sm font-semibold">목표</span>
          <input
            type="text"
            value={text}
            onChange={(e) => {
              setText(e.target.value)
              setSaved(false)
            }}
            placeholder="예: 자료구조 기말 대비, 트리·정렬 집중"
            required
            className="w-full rounded-lg border px-3 py-2"
          />
        </label>

        <div className="flex gap-4">
          <label className="block flex-1">
            <span className="mb-1 block text-sm font-semibold">시험 날짜</span>
            <input
              type="date"
              value={examDate}
              onChange={(e) => {
                setExamDate(e.target.value)
                setSaved(false)
              }}
              required
              className="w-full rounded-lg border px-3 py-2"
            />
          </label>

          <label className="block w-40">
            <span className="mb-1 block text-sm font-semibold">하루 목표 (문제)</span>
            <input
              type="number"
              min="1"
              value={dailyTarget}
              onChange={(e) => {
                setDailyTarget(e.target.value)
                setSaved(false)
              }}
              className="w-full rounded-lg border px-3 py-2"
            />
          </label>
        </div>

        <div>
          <span className="mb-2 block text-sm font-semibold">집중할 개념</span>
          <div className="flex flex-wrap gap-2">
            {concepts.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => toggleConcept(name)}
                className={`rounded-full px-4 py-1.5 text-sm ${
                  focusConcepts.includes(name)
                    ? 'bg-indigo-600 text-white'
                    : 'border bg-white text-gray-600'
                }`}
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button type="submit" className="rounded-lg bg-indigo-600 px-5 py-2 text-white">
            저장하기
          </button>
          {saved && <span className="text-sm text-green-700">저장했어요!</span>}
        </div>
      </form>

      {/* 저장된 목표 */}
      {goal && (
        <section className="rounded-xl border bg-indigo-50 p-6">
          <div className="flex items-start justify-between">
            <p className="text-lg font-semibold">{goal.text}</p>
            <span className="rounded-full bg-indigo-600 px-3 py-1 text-sm font-bold text-white">
              D-{getDDay(goal.examDate)}
            </span>
          </div>
          <p className="mt-2 text-sm text-gray-600">
            하루 {goal.dailyTarget}문제
            {goal.focusConcepts.length > 0 && ` · 집중: ${goal.focusConcepts.join(', ')}`}
          </p>
        </section>
      )}
    </div>
  )
}