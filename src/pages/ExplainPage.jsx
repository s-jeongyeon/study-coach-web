import { useParams, useNavigate, Link } from 'react-router'
import { useStudy } from '../context/StudyContext'
import ExplainPanel from '../components/ExplainPanel'

export default function ExplainPage() {
  const { questionId } = useParams()
  const navigate = useNavigate()
  const { lastExplain } = useStudy()

  // 문제 풀이 화면에서 방금 틀린 문제의 서버 응답을 꺼내 온다
  if (!lastExplain || lastExplain.question.id !== questionId) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">AI 설명</h1>
        <p className="text-gray-600">
          가장 최근에 틀린 문제의 설명만 다시 볼 수 있어요. 문제 풀이 화면에서 틀리면 바로 아래에 설명이 나와요.
        </p>
        <Link to="/quiz" className="inline-block rounded-lg bg-indigo-600 px-5 py-2 text-white">
          문제 풀러 가기
        </Link>
      </div>
    )
  }

  const { question, selected, result } = lastExplain

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">AI 설명</h1>

      {/* 문제와 내 답 */}
      <section className="rounded-xl border bg-white p-5">
        <p className="mb-3 font-semibold">
          <span className="mr-2 rounded bg-gray-100 px-2 py-0.5 text-xs">{question.concept}</span>
          {question.question}
        </p>
        <ul className="space-y-2">
          {question.choices.map((choice, i) => {
            const isAnswer = i === result.answer
            const isMine = i === selected

            let box = 'border-gray-200'
            if (isAnswer) box = 'border-green-500 bg-green-50'
            else if (isMine) box = 'border-red-400 bg-red-50'

            return (
              <li key={i} className={`rounded-lg border px-3 py-2 text-sm ${box}`}>
                {i + 1}. {choice}
                {isAnswer && <span className="ml-2 text-xs font-semibold text-green-700">정답</span>}
                {isMine && !isAnswer && (
                  <span className="ml-2 text-xs font-semibold text-red-600">내 답</span>
                )}
              </li>
            )
          })}
        </ul>
      </section>

      <ExplainPanel result={result} />

      <button
        onClick={() => navigate('/quiz')}
        className="rounded-lg bg-indigo-600 px-5 py-2 text-white"
      >
        문제 풀러 가기
      </button>
    </div>
  )
}
