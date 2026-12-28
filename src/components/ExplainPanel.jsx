import StyleBadge from './StyleBadge'
import ChatBubble from './ChatBubble'

const ACTION_LABEL = {
  same: '같은 방식으로 다시 설명',
  switch: '설명 방식을 바꿈',
  prereq: '선수 개념으로 이동',
}

// 틀렸을 때 서버가 준 코치 판단과 Claude 설명을 보여 준다
export default function ExplainPanel({ result }) {
  return (
    <div className="space-y-4">
      <section className="space-y-2 rounded-xl border bg-indigo-50 p-4 text-sm">
        <div className="flex flex-wrap items-center gap-2">
          <StyleBadge style={result.style} />
          <span className="font-semibold text-indigo-900">{ACTION_LABEL[result.action]}</span>
        </div>
        <p className="text-gray-700">🧭 코치 판단: {result.reason}</p>
        {result.why && <p className="text-gray-700">🤖 Claude가 고른 이유: {result.why}</p>}
      </section>

      <ChatBubble>
        <p className="whitespace-pre-line">{result.explanation}</p>
      </ChatBubble>
    </div>
  )
}
