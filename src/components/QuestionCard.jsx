export default function QuestionCard({ question, selected, onSelect, submitted }) {
  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
      <p className="text-lg font-semibold">{question.question}</p>

      <div className="mt-4 flex flex-col gap-2">
        {question.choices.map((choice, i) => {
          let style = 'border-gray-200 hover:bg-gray-50'
          if (submitted && i === question.answer) style = 'border-green-500 bg-green-50'
          else if (submitted && i === selected) style = 'border-red-400 bg-red-50'
          else if (i === selected) style = 'border-indigo-500 bg-indigo-50'

          return (
            <button
              key={i}
              onClick={() => onSelect(i)}
              disabled={submitted}
              className={`rounded-lg border px-4 py-3 text-left ${style}`}
            >
              {i + 1}. {choice}
            </button>
          )
        })}
      </div>
    </div>
  )
}