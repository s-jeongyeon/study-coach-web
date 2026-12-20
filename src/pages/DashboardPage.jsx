import { useStudy } from '../context/StudyContext'

export default function DashboardPage() {
  const { attempts } = useStudy()
  const correctCount = attempts.filter((a) => a.isCorrect).length

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">내 학습 기록</h1>
      <p className="text-gray-600">
        지금까지 {attempts.length}문제를 풀었어요 (맞힌 문제 {correctCount}개)
      </p>
    </div>
  )
}