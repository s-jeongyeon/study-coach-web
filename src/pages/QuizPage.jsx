import { useEffect, useState } from 'react'
import QuestionCard from '../components/QuestionCard'
import ResultBadge from '../components/ResultBadge'
import LoginForm from '../components/LoginForm'
import ExplainPanel from '../components/ExplainPanel'
import { useStudy } from '../context/StudyContext'
import { getConcepts, getGoal, getQuestion, submitAnswer } from '../api'

export default function QuizPage() {
  const { learner, logout, setLastExplain } = useStudy()

  const [concepts, setConcepts] = useState([])
  const [target, setTarget] = useState(null)     // 학생이 고른 목표 개념
  const [current, setCurrent] = useState(null)   // 지금 문제를 내는 개념 (선수 개념이면 다를 수 있음)
  const [question, setQuestion] = useState(null)
  const [seen, setSeen] = useState([])           // 이번에 이미 낸 문제 id
  const [selected, setSelected] = useState(null)
  const [result, setResult] = useState(null)     // 서버가 준 채점 결과
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [today, setToday] = useState({ count: 0, target: null }) // 오늘 푼 문제 수 (DB 기준)

  // ① 처음 한 번: 개념 목록을 서버에서 받아 온다
  useEffect(() => {
    if (!learner) return
    getConcepts()
      .then((list) => {
        setConcepts(list)
        startConcept(list[0])
      })
      .catch((err) => setError(`개념 목록을 받지 못했어요: ${err.message}`))
    // 오늘 푼 문제 수와 하루 목표 (새로고침해도 DB에서 다시 센다)
    getGoal(learner.learner_id)
      .then((data) => setToday({ count: data.today_count, target: data.goal?.daily_target ?? null }))
      .catch(() => {})
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [learner])

  // ② 문제 하나를 서버에서 받아 온다 (정답은 안 들어 있음)
  async function loadQuestion(conceptName, seenIds) {
    setLoading(true)
    setError('')
    try {
      const q = await getQuestion(conceptName, seenIds)
      setQuestion(q)
      setSeen([...seenIds, q.id])
      setCurrent(conceptName)
      setSelected(null)
      setResult(null)
    } catch (err) {
      setError(`문제를 받지 못했어요: ${err.message}`)
    } finally {
      setLoading(false)
    }
  }

  function startConcept(name) {
    setTarget(name)
    loadQuestion(name, [])
  }

  // ③ 답을 서버로 보내서 채점 + (틀리면) 코치 판단과 Claude 설명을 받는다
  async function submit() {
    setLoading(true)
    setError('')
    try {
      const res = await submitAnswer({
        learnerId: learner.learner_id,
        questionId: question.id,
        chosen: selected,
        target,
      })
      setResult(res)
      setToday((t) => ({ ...t, count: t.count + 1 }))
      if (!res.correct) {
        // 학습 기록 화면의 '설명 보기'에서 다시 볼 수 있게 문제·내 답·서버 응답을 저장
        setLastExplain({ question, selected, result: res })
      }
    } catch (err) {
      setError(`채점하지 못했어요: ${err.message}`)
    } finally {
      setLoading(false)
    }
  }

  // ④ 다음 문제: 서버가 알려 준 next_concept에서 낸다 (선수 개념으로 내려가거나 목표로 복귀)
  function next() {
    const nextConcept = result?.next_concept || target
    loadQuestion(nextConcept, nextConcept === current ? seen : [])
  }

  if (!learner) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">문제 풀이</h1>
        <LoginForm />
      </div>
    )
  }

  const submitted = result !== null
  // 제출한 뒤에는 서버가 알려 준 정답을 문제에 붙여서 초록색으로 표시
  const shownQuestion = submitted ? { ...question, answer: result.answer } : question
  const goingToPrereq = submitted && result.next_concept && result.next_concept !== current

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">문제 풀이</h1>
        <span className="text-sm text-gray-500">
          {learner.name}님 ·{' '}
          <button onClick={logout} className="underline">다른 이름으로</button>
        </span>
      </div>

      {/* 개념 고르기 */}
      <div className="flex flex-wrap gap-2">
        {concepts.map((name) => (
          <button
            key={name}
            onClick={() => startConcept(name)}
            className={`rounded-full px-4 py-1.5 text-sm ${
              name === target ? 'bg-indigo-600 text-white' : 'border bg-white text-gray-600'
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      {error && <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      {question && (
        <>
          <p className="text-sm text-gray-500">
            {current !== target && (
              <span className="mr-2 rounded bg-amber-100 px-2 py-0.5 text-amber-800">
                선수 개념 복습 중
              </span>
            )}
            {question.concept} · 난이도 {question.level}
          </p>

          <QuestionCard
            question={shownQuestion}
            selected={selected}
            onSelect={setSelected}
            submitted={submitted}
          />
        </>
      )}

      {submitted && (
        <ResultBadge
          isCorrect={result.correct}
          explanation={result.correct ? result.message : ''}
        />
      )}

      {/* 틀렸으면 코치 판단과 Claude 설명을 바로 아래에 보여 준다 */}
      {submitted && !result.correct && <ExplainPanel result={result} />}

      {goingToPrereq && (
        <p className="text-sm text-amber-700">
          다음 문제는 '{result.next_concept}'에서 나와요.
        </p>
      )}

      <div className="flex gap-2">
        {!submitted && question && (
          <button
            onClick={submit}
            disabled={selected === null || loading}
            className="rounded-lg bg-indigo-600 px-5 py-2 text-white disabled:opacity-40"
          >
            {loading ? '채점하고 설명을 준비하는 중…' : '제출하기'}
          </button>
        )}

        {submitted && (
          <button
            onClick={next}
            disabled={loading}
            className="rounded-lg bg-gray-800 px-5 py-2 text-white disabled:opacity-40"
          >
            다음 문제
          </button>
        )}
      </div>

      <p className="text-sm text-gray-400">
        오늘 {today.count}문제를 풀었어요{today.target && ` (하루 목표 ${today.target}문제)`}
      </p>
    </div>
  )
}
