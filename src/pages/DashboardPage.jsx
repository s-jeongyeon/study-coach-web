import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { useStudy } from '../context/StudyContext'
import { getDashboard } from '../api'
import AccuracyChart from '../components/AccuracyChart'
import StyleBadge from '../components/StyleBadge'
import LoginForm from '../components/LoginForm'

// 요약 카드 하나 (파스텔 색 + 아이콘)
function StatCard({ icon, label, value, color }) {
  return (
    <div className={`rounded-3xl border-2 p-5 ${color}`}>
      <p className="text-2xl">{icon}</p>
      <p className="mt-2 text-sm font-bold opacity-70">{label}</p>
      <p className="text-3xl font-extrabold">{value}</p>
    </div>
  )
}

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

  if (!learner) return <LoginForm />
  if (error) return <p className="rounded-2xl border-2 border-rose-200 bg-rose-50 px-4 py-3 text-rose-700">{error}</p>
  if (!data) return <p className="text-slate-500">기록을 불러오는 중…</p>

  // 아직 푼 문제가 없을 때
  if (data.total === 0) {
    return (
      <div className="card space-y-4 text-center">
        <p className="text-5xl">📭</p>
        <p className="text-xl font-extrabold">아직 푼 문제가 없어요</p>
        <Link to="/quiz" className="btn-primary">문제 풀러 가기</Link>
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
    <div className="space-y-6">
      <div>
        <p className="text-sm font-bold text-violet-500">{learner.name}님의</p>
        <h1 className="page-title">학습 기록</h1>
      </div>

      {/* ① 요약 카드 3개 */}
      <div className="grid grid-cols-3 gap-4">
        <StatCard icon="✏️" label="푼 문제" value={data.total} color="border-violet-200 bg-violet-50 text-violet-900" />
        <StatCard icon="✅" label="맞힌 문제" value={data.correct} color="border-emerald-200 bg-emerald-50 text-emerald-900" />
        <StatCard icon="🎯" label="정답률" value={`${data.rate}%`} color="border-amber-200 bg-amber-50 text-amber-900" />
      </div>

      {/* ② 개념별 정답률 차트 */}
      <section className="card">
        <h2 className="mb-4 text-lg font-extrabold">📈 개념별 정답률</h2>
        <AccuracyChart data={chartData} />
      </section>

      <div className="grid gap-6 sm:grid-cols-2">
        {/* ③ 숙달한 개념 */}
        <section className="card">
          <h2 className="text-lg font-extrabold">🏅 숙달한 개념</h2>
          <p className="mb-3 text-xs text-slate-400">최근 3문제를 연속으로 맞힌 개념이에요.</p>
          {mastered.length === 0 ? (
            <p className="text-sm text-slate-500">아직 없어요. 한 개념을 3문제 연속으로 맞혀 보세요!</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {mastered.map((c) => (
                <span key={c.concept} className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-bold text-emerald-800">
                  ✓ {c.concept}
                </span>
              ))}
            </div>
          )}
        </section>

        {/* ③-2 다음에 복습할 개념 */}
        <section className="card">
          <h2 className="mb-3 text-lg font-extrabold">📌 다음에 복습할 개념</h2>
          {weak.length === 0 && <p className="text-sm text-slate-500">푼 개념을 모두 숙달했어요. 대단해요!</p>}
          <ol className="space-y-2">
            {weak.map((c, i) => (
              <li key={c.concept} className="flex items-center justify-between rounded-2xl bg-rose-50 px-3 py-2 text-sm">
                <span className="font-bold">{i + 1}. {c.concept}</span>
                <span className="text-slate-500">
                  {c.accuracy}% ({c.total}문제)
                </span>
              </li>
            ))}
          </ol>
        </section>
      </div>

      {/* ④ 나에게 잘 맞는 설명 방식 (코치가 기록한 효과) */}
      <section className="card">
        <h2 className="text-lg font-extrabold">💡 나에게 잘 맞는 설명 방식</h2>
        <p className="mb-3 text-xs text-slate-400">
          그 방식으로 설명을 듣고, 다음 문제를 맞힌 비율이에요.
        </p>
        {data.styles.length === 0 ? (
          <p className="text-sm text-slate-500">설명을 듣고 다음 문제를 풀면 여기에 쌓여요.</p>
        ) : (
          <ul className="space-y-3">
            {data.styles.map((s) => (
              <li key={s.style} className="flex items-center gap-3">
                <span className="w-36 shrink-0"><StyleBadge style={s.style} /></span>
                <div className="h-3 flex-1 rounded-full bg-violet-100">
                  <div className="h-3 rounded-full bg-violet-400" style={{ width: `${s.rate}%` }} />
                </div>
                <span className="w-28 shrink-0 text-right text-sm text-slate-500">
                  {s.helped}/{s.used}번 ({s.rate}%)
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* ⑤ 최근 오답 */}
      <section className="card">
        <h2 className="mb-3 text-lg font-extrabold">📝 최근 오답</h2>
        {data.recent_wrong.length === 0 ? (
          <p className="text-sm text-slate-500">아직 틀린 문제가 없어요. 대단해요!</p>
        ) : (
          <ul className="space-y-3">
            {data.recent_wrong.map((w, i) => (
              <li key={i} className="space-y-1 rounded-2xl bg-slate-50 p-4 text-sm">
                <p className="font-semibold">
                  <span className="mr-2 rounded-full bg-violet-100 px-2 py-0.5 text-xs text-violet-700">{w.concept}</span>
                  {w.question}
                </p>
                <p className="text-rose-600">✗ 내 답: {w.my_answer}</p>
                <p className="text-emerald-700">✓ 정답: {w.answer}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
