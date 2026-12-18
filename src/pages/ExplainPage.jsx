import { useParams } from 'react-router'

export default function ExplainPage() {
  const { questionId } = useParams()
  return <h1 className="text-2xl font-bold">AI 설명 (문제 {questionId})</h1>
}