export default function ResultBadge({ isCorrect, explanation, wrongReason }) {
  return (
    <div
      className={`space-y-2 rounded-lg px-4 py-3 ${
        isCorrect ? 'bg-green-100 text-green-900' : 'bg-orange-100 text-orange-900'
      }`}
    >
      <p className="font-semibold">
        {isCorrect ? '정답이에요! 잘했어요.' : '아쉬워요. 이 부분은 많이들 헷갈려요.'}
      </p>

      {!isCorrect && wrongReason && (
        <p className="text-sm">이렇게 헷갈렸을 수 있어요: {wrongReason}</p>
      )}

      <p className="text-sm">{explanation}</p>
    </div>
  )
}