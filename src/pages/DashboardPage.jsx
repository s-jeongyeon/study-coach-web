import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { useStudy } from '../context/StudyContext'
import { getDashboard } from '../api'
import AccuracyChart from '../components/AccuracyChart'
import StyleBadge from '../components/StyleBadge'
import LoginForm from '../components/LoginForm'

export default function DashboardPage() {
  const { learner } = useStudy()
  const [data, setData] = useState(null)   // 서버가 보내 준 학습 기록
  const [error, setError] = useState('')

  // 화면이 열리면 서버(DB)에서 내 학습 기록을 가져온다
  useEffect(() => {
    if (!learner) return
    getDashboard(learner.learner_id)
      .then(setData)
      .catch((err) => setError(`기록을 불러오지 못했어요. API 서버가 켜져 있는지 확인해 주세요. (${err.message})`))
  }, [learner])

  if (!learner) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">내 학습 기록</h1>
        <LoginForm />
      </div>
    )
  }
  if (error) return <p className="text-red-600">{error}</p>
  if (!data) return <p className="text-gray-500">기록을 불러오는 중…</p>

  // 아직 푼 문제가 없을 때
  if (data.total === 0) {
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

  // 차트는 { name, accuracy } 모양을 쓴다
  const chartData = data.concepts.map((c) => ({ name: c.concept, accuracy: c.accuracy }))
  // 숙달한 개념 (최근 3문제 연속 정답)
  const mastered = data.concepts.filter((c) => c.mastered)
  // 다음에 복습할 개념 TOP 3: 숙달 안 한 것 중 정답률 낮은 순
  const weak = data.concepts
    .filter((c) => !c.mastered)
    .sort((a, b) => a.accuracy - b.accuracy)
    .slice(0, 3)

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">{learner.name}님의 학습 기록</h1>

      {/* ① 요약 카드 3개 */}
      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-xl border bg-white p-4">
          <p className="text-sm text-gray-500">푼 문제</p>
          <p className="text-2xl font-bold">{data.total}</p>
        </div>
        <div className="rounded-xl border bg-white p-4">
          <p className="text-sm text-gray-500">맞힌 문제</p>
          <p className="text-2xl font-bold">{data.correct}</p>
        </div>
        <div className="rounded-xl border bg-white p-4">
          <p className="text-sm text-gray-500">정답률</p>
          <p className="text-2xl font-bold">{data.rate}%</p>
        </div>
      </div>

      {/* ② 개념별 정답률 차트 */}
      <section className="rounded-xl border bg-white p-4">
        <h2 className="mb-4 font-semibold">개념별 정답률</h2>
        <AccuracyChart data={chartData} />
      </section>

      {/* ③ 숙달한 개념 */}
      <section className="rounded-xl border bg-white p-4">
        <h2 className="mb-1 font-semibold">숙달한 개념</h2>
        <p className="mb-3 text-xs text-gray-500">최근 3문제를 연속으로 맞힌 개념이에요.</p>
        {mastered.length === 0 ? (
          <p className="text-gray-500">아직 없어요. 한 개념을 3문제 연속으로 맞혀 보세요!</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {mastered.map((c) => (
              <span key={c.concept} className="rounded-full bg-green-100 px-3 py-1 text-sm text-green-800">
                ✓ {c.concept}
              </span>
            ))}
          </div>
        )}
      </section>

      {/* ③-2 다음에 복습할 개념 */}
      <section className="rounded-xl border bg-white p-4">
        <h2 className="mb-3 font-semibold">다음에 복습할 개념</h2>
        {weak.length === 0 && <p className="text-gray-500">푼 개념을 모두 숙달했어요. 대단해요!</p>}
        <ol className="space-y-2">
          {weak.map((c, i) => (
            <li key={c.concept} className="flex justify-between">
              <span>{i + 1}. {c.concept}</span>
              <span className="text-gray-500">
                정답률 {c.accuracy}% ({c.total}문제)
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* ④ 나에게 잘 맞는 설명 방식 (코치가 기록한 효과) */}
      <section className="rounded-xl border bg-white p-4">
        <h2 className="mb-1 font-semibold">나에게 잘 맞는 설명 방식</h2>
        <p className="mb-3 text-xs text-gray-500">
          그 방식으로 설명을 듣고, 다음 문제를 맞힌 비율이에요.
        </p>
        {data.styles.length === 0 ? (
          <p className="text-gray-500">설명을 듣고 다음 문제를 풀면 여기에 쌓여요.</p>
        ) : (
          <ul className="space-y-2">
            {data.styles.map((s) => (
              <li key={s.style} className="flex items-center justify-between">
                <StyleBadge style={s.style} />
                <span className="text-sm text-gray-600">
                  {s.helped}/{s.used}번 효과 ({s.rate}%)
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* ⑤ 최근 오답 */}
      <section className="rounded-xl border bg-white p-4">
        <h2 className="mb-3 font-semibold">최근 오답</h2>
        {data.recent_wrong.length === 0 ? (
          <p className="text-gray-500">아직 틀린 문제가 없어요. 대단해요!</p>
        ) : (
          <ul className="space-y-4">
            {data.recent_wrong.map((w, i) => (
              <li key={i} className="space-y-1 text-sm">
                <p>
                  <span className="mr-2 rounded bg-gray-100 px-2 py-0.5 text-xs">{w.concept}</span>
                  {w.question}
                </p>
                <p className="text-red-600">내 답: {w.my_answer}</p>
                <p className="text-green-700">정답: {w.answer}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}