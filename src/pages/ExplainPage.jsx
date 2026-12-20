import { useState } from 'react'
import { useParams, useNavigate } from 'react-router'
import allQuestions from '../mocks/questions.json'
import { useStudy } from '../context/StudyContext'
import { STYLES, fakeExplanation } from '../mocks/styles'
import StyleBadge from '../components/StyleBadge'
import ChatBubble from '../components/ChatBubble'

export default function ExplainPage() {
  const { questionId } = useParams()
  const navigate = useNavigate()
  const { attempts } = useStudy()
  const [extra, setExtra] = useState(0) // "다른 방식으로" 누른 횟수

  // ① 주소의 문제 번호로 문제 찾기
  const question = allQuestions.find((q) => q.id === questionId)

  if (!question) {
    return <p className="text-gray-600">문제를 찾을 수 없어요.</p>
  }

  // ② 이 문제에서 내가 마지막으로 낸 답
  const myAttempt = attempts.filter((a) => a.questionId === questionId).at(-1)

  // ③ 같은 개념을 몇 번 틀렸는지
  const wrongCount = attempts.filter(
    (a) => a.concept === question.concept && !a.isCorrect
  ).length

  // ④ 틀린 횟수로 설명 방식 고르기 (1번째→기본, 2번째→비유, 3번째→그림, 4번째 이상→단계별)
  const baseIndex = Math.min(Math.max(wrongCount - 1, 0), STYLES.length - 1)
  const styleIndex = (baseIndex + extra) % STYLES.length
  const style = STYLES[styleIndex].key

  // ⑤ 왜 이 방식인지 안내 문구
  let reason = '먼저 기본 설명부터 볼게요.'
  if (extra > 0) {
    reason = '다른 방식으로 다시 설명할게요.'
  } else if (wrongCount >= 2) {
    reason = `「${question.concept}」을(를) ${wrongCount}번째 틀렸어요. 지난번과 다른 방식으로 설명할게요.`
  }

  const wrongReason =
    myAttempt && !myAttempt.isCorrect ? question.wrong_reasons?.[myAttempt.selected] : null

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
            const isAnswer = i === question.answer
            const isMine = myAttempt && i === myAttempt.selected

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

      {/* 설명 방식 + 이유 */}
      <div className="flex flex-wrap items-center gap-2">
        <StyleBadge style={style} />
        <span className="text-sm text-gray-500">{reason}</span>
      </div>

      {/* AI 말풍선 */}
      <ChatBubble>{fakeExplanation(style, question)}</ChatBubble>

      {/* 헷갈린 포인트 */}
      {wrongReason && (
        <p className="rounded-lg bg-orange-50 px-4 py-3 text-sm text-orange-900">
          헷갈린 포인트: {wrongReason}
        </p>
      )}

      {/* 버튼 */}
      <div className="flex gap-2">
        <button
          onClick={() => navigate('/quiz')}
          className="rounded-lg bg-indigo-600 px-5 py-2 text-white"
        >
          이해했어요
        </button>
        <button
          onClick={() => setExtra(extra + 1)}
          className="rounded-lg border border-indigo-600 px-5 py-2 text-indigo-600"
        >
          다른 방식으로 설명해 줘
        </button>
      </div>
    </div>
  )
}