const MARKS = ['1', '2', '3', '4']

export default function QuestionCard({ question, selected, onSelect, submitted }) {
  return (
    <div className="card">
      <p className="text-xl font-bold leading-relaxed">{question.question}</p>

      <div className="mt-5 flex flex-col gap-3">
        {question.choices.map((choice, i) => {
          // 보기 상태별 색: 기본 / 고름 / 정답 / 내가 고른 오답
          let box = 'border-slate-200 bg-white hover:bg-violet-50'
          let mark = 'border-slate-200 text-slate-400'
          if (submitted && i === question.answer) {
            box = 'border-emerald-400 bg-emerald-50'
            mark = 'border-emerald-400 bg-emerald-400 text-white'
          } else if (submitted && i === selected) {
            box = 'border-rose-300 bg-rose-50'
            mark = 'border-rose-300 bg-rose-300 text-white'
          } else if (i === selected) {
            box = 'border-violet-400 bg-violet-50'
            mark = 'border-violet-400 bg-violet-400 text-white'
          }

          return (
            <button
              key={i}
              onClick={() => onSelect(i)}
              disabled={submitted}
              className={`flex items-center gap-3 rounded-2xl border-2 border-b-4 px-4 py-3 text-left font-medium transition ${box}`}
            >
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border-2 text-sm font-bold ${mark}`}>
                {MARKS[i]}
              </span>
              {choice}
            </button>
          )
        })}
      </div>
    </div>
  )
}
