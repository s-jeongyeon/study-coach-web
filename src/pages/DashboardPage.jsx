import { Link } from 'react-router'
import { useStudy } from '../context/StudyContext'
import allQuestions from '../mocks/questions.json'
import AccuracyChart from '../components/AccuracyChart'

export default function DashboardPage() {
  const { attempts } = useStudy()

  // 아직 푼 문제가 없을 때
  if (attempts.length === 0) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">내 학습 기록</h1>
        <p className="text-gray-600">아직 푼 문제가 없어요.</p>
        <Link to="/quiz" className="inline-block rounded-lg bg-indigo-600 px-5 py-2 text-white">
          문제 풀러 가기
        </Link>
      </div>
    )
  }

  // ① 전체 요약
  const correctCount = attempts.filter((a) => a.isCorrect).length
  const totalRate = Math.round((correctCount / attempts.length) * 100)

  // ② 개념별 정답률
  const concepts = [...new Set(attempts.map((a) => a.concept))]
  const stats = concepts.map((name) => {
    const list = attempts.filter((a) => a.concept === name)
    const correct = list.filter((a) => a.isCorrect).length
    return {
      name,
      total: list.length,
      accuracy: Math.round((correct / list.length) * 100),
    }
  })

  // ③ 자주 틀리는 개념 TOP 3 (정답률 낮은 순)
  const weak = [...stats].sort((a, b) => a.accuracy - b.accuracy).slice(0, 3)

  // ④ 최근 오답 5개 (최신 순)
  const recentWrong = attempts
    .filter((a) => !a.isCorrect)
    .slice(-5)
    .reverse()
    .map((a) => allQuestions.find((q) => q.id === a.questionId))

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">내 학습 기록</h1>

      {/* ① 요약 카드 3개 */}
      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-xl border bg-white p-4">
          <p className="text-sm text-gray-500">푼 문제</p>
          <p className="text-2xl font-bold">{attempts.length}</p>
        </div>
        <div className="rounded-xl border bg-white p-4">
          <p className="text-sm text-gray-500">맞힌 문제</p>
          <p className="text-2xl font-bold">{correctCount}</p>
        </div>
        <div className="rounded-xl border bg-white p-4">
          <p className="text-sm text-gray-500">정답률</p>
          <p className="text-2xl font-bold">{totalRate}%</p>
        </div>
      </div>

      {/* ② 개념별 정답률 차트 */}
      <section className="rounded-xl border bg-white p-4">
        <h2 className="mb-4 font-semibold">개념별 정답률</h2>
        <AccuracyChart data={stats} />
      </section>

      {/* ③ 자주 틀리는 개념 */}
      <section className="rounded-xl border bg-white p-4">
        <h2 className="mb-3 font-semibold">자주 틀리는 개념</h2>
        <ol className="space-y-2">
          {weak.map((s, i) => (
            <li key={s.name} className="flex justify-between">
              <span>{i + 1}. {s.name}</span>
              <span className="text-gray-500">
                정답률 {s.accuracy}% ({s.total}문제)
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* ④ 최근 오답 */}
      <section className="rounded-xl border bg-white p-4">
        <h2 className="mb-3 font-semibold">최근 오답</h2>
        {recentWrong.length === 0 ? (
          <p className="text-gray-500">아직 틀린 문제가 없어요. 대단해요!</p>
        ) : (
          <ul className="space-y-3">
            {recentWrong.map((q, i) => (
              <li key={i} className="flex items-center justify-between gap-4">
                <span className="text-sm">
                  <span className="mr-2 rounded bg-gray-100 px-2 py-0.5 text-xs">{q.concept}</span>
                  {q.question}
                </span>
                <Link to={`/explain/${q.id}`} className="shrink-0 text-sm text-indigo-600">
                  설명 보기
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}