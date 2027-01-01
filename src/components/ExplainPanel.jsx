import StyleBadge from './StyleBadge'
import ChatBubble from './ChatBubble'

// Claude가 쓴 **굵게** 표시를 진짜 굵은 글씨로 바꿔서 보여 준다
function renderBold(text) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? <strong key={i} className="text-violet-700">{part}</strong> : part,
  )
}

const ACTION_LABEL = {
  same: { text: '같은 방식으로 다시 설명', icon: '🔁' },
  switch: { text: '설명 방식을 바꿈', icon: '🔀' },
  prereq: { text: '선수 개념으로 이동', icon: '🧱' },
}

// 틀렸을 때 서버가 준 코치 판단과 Claude 설명을 보여 준다
export default function ExplainPanel({ result }) {
  const action = ACTION_LABEL[result.action] || { text: result.action, icon: '🧭' }

  return (
    <div className="space-y-4">
      <section className="space-y-3 rounded-3xl border-2 border-violet-200 bg-violet-50 p-5 text-sm">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xl">{action.icon}</span>
          <span className="text-base font-extrabold text-violet-900">{action.text}</span>
          <StyleBadge style={result.style} />
        </div>
        <p className="rounded-2xl bg-white px-4 py-2 text-slate-600">
          <span className="font-bold text-slate-700">🧭 코치 판단</span> · {result.reason}
        </p>
        {result.why && (
          <p className="rounded-2xl bg-white px-4 py-2 text-slate-600">
            <span className="font-bold text-slate-700">🤖 Claude가 고른 이유</span> · {result.why}
          </p>
        )}
      </section>

      <ChatBubble>
        <p className="whitespace-pre-line">{renderBold(result.explanation)}</p>
      </ChatBubble>
    </div>
  )
}
