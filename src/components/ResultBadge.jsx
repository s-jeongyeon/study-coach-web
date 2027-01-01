export default function ResultBadge({ isCorrect, explanation, wrongReason }) {
  return (
    <div
      className={`flex items-start gap-3 rounded-3xl border-2 px-5 py-4 ${
        isCorrect ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : 'border-orange-200 bg-orange-50 text-orange-900'
      }`}
    >
      <span className="text-3xl">{isCorrect ? '🎉' : '💪'}</span>
      <div className="space-y-1">
        <p className="text-lg font-extrabold">
          {isCorrect ? '정답이에요! 잘했어요.' : '아쉬워요. 이 부분은 많이들 헷갈려요.'}
        </p>

        {!isCorrect && wrongReason && (
          <p className="text-sm">이렇게 헷갈렸을 수 있어요: {wrongReason}</p>
        )}

        {explanation && <p className="text-sm font-medium">{explanation}</p>}
      </div>
    </div>
  )
}
