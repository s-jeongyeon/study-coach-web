import { useEffect, useState } from 'react'
import { useStudy } from '../context/StudyContext'
import { getConcepts, getGoal, saveGoal } from '../api'
import LoginForm from '../components/LoginForm'

// 시험까지 며칠 남았는지 계산
function getDDay(dateText) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const exam = new Date(dateText + 'T00:00:00')
  return Math.round((exam - today) / (1000 * 60 * 60 * 24))
}

export default function GoalsPage() {
  const { learner } = useStudy()

  const [concepts, setConcepts] = useState([])     // 서버의 개념 목록
  const [goal, setGoal] = useState(null)           // 서버에 저장된 목표
  const [todayCount, setTodayCount] = useState(0)  // 오늘 푼 문제 수

  // 입력창마다 칠판 하나씩
  const [text, setText] = useState('')
  const [examDate, setExamDate] = useState('')
  const [dailyTarget, setDailyTarget] = useState(10)
  const [focusConcepts, setFocusConcepts] = useState([])
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')

  // ① 화면이 열리면 개념 목록과 저장된 목표를 서버에서 가져온다
  useEffect(() => {
    if (!learner) return
    Promise.all([getConcepts(), getGoal(learner.learner_id)])
      .then(([conceptList, data]) => {
        setConcepts(conceptList)
        setTodayCount(data.today_count)
        if (data.goal) {
          setGoal(data.goal)
          setText(data.goal.text)
          setExamDate(data.goal.exam_date)
          setDailyTarget(data.goal.daily_target)
          setFocusConcepts(data.goal.focus_concepts)
        }
      })
      .catch((err) => setError(`목표를 불러오지 못했어요. API 서버가 켜져 있는지 확인해 주세요. (${err.message})`))
  }, [learner])

  if (!learner) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">학습 목표</h1>
        <LoginForm />
      </div>
    )
  }

  // ② 집중 개념 버튼: 누르면 고르고, 다시 누르면 빼기
  function toggleConcept(name) {
    if (focusConcepts.includes(name)) {
      setFocusConcepts(focusConcepts.filter((c) => c !== name))
    } else {
      setFocusConcepts([...focusConcepts, name])
    }
    setSaved(false)
  }

  // ③ 저장하기: 서버(DB)에 저장하고, 서버가 돌려준 값으로 화면을 바꾼다
  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    try {
      const data = await saveGoal(learner.learner_id, { text, examDate, dailyTarget, focusConcepts })
      setGoal(data.goal)
      setTodayCount(data.today_count)
      setSaved(true)
    } catch (err) {
      setError(`저장하지 못했어요. (${err.message})`)
    }
  }

  // 오늘 진행률 (100%를 넘지 않게)
  const progress = goal ? Math.min(100, Math.round((todayCount / goal.daily_target) * 100)) : 0

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">학습 목표</h1>

      {/* 저장된 목표 + 오늘 진행률 */}
      {goal && (
        <section className="rounded-xl border bg-indigo-50 p-6">
          <div className="flex items-start justify-between">
            <p className="text-lg font-semibold">{goal.text}</p>
            <span className="rounded-full bg-indigo-600 px-3 py-1 text-sm font-bold text-white">
              D-{getDDay(goal.exam_date)}
            </span>
          </div>
          <p className="mt-2 text-sm text-gray-600">
            하루 {goal.daily_target}문제
            {goal.focus_concepts.length > 0 && ` · 집중: ${goal.focus_concepts.join(', ')}`}
          </p>
          <div className="mt-4">
            <div className="mb-1 flex justify-between text-sm">
              <span>오늘 푼 문제</span>
              <span className="font-semibold">{todayCount} / {goal.daily_target}</span>
            </div>
            <div className="h-3 rounded-full bg-white">
              <div className="h-3 rounded-full bg-indigo-600" style={{ width: `${progress}%` }} />
            </div>
          </div>
        </section>
      )}

      {error && <p className="text-red-600">{error}</p>}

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
    </div>
  )
}