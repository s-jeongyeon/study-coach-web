// 설명 방식 4가지
export const STYLES = [
  { key: 'basic', label: '기본 설명', color: 'bg-gray-100 text-gray-700' },
  { key: 'analogy', label: '비유로 설명', color: 'bg-amber-100 text-amber-800' },
  { key: 'visual', label: '그림으로 설명', color: 'bg-sky-100 text-sky-800' },
  { key: 'step', label: '단계별 설명', color: 'bg-emerald-100 text-emerald-800' },
]

// 가짜 설명 (4주차에 진짜 AI 설명으로 바꿀 자리)
export function fakeExplanation(style, question) {
  if (style === 'basic') {
    return question.explanation
  }
  if (style === 'analogy') {
    return `「${question.concept}」을(를) 생활 속 예시에 빗대어 설명하는 자리예요. 4주차에 AI가 이 문제에 맞는 비유를 만들어 줄 거예요.`
  }
  if (style === 'visual') {
    return `「${question.concept}」을(를) 그림으로 보여주는 자리예요. 4주차에 AI가 그림 설명을 만들어 줄 거예요.`
  }
  return `「${question.concept}」을(를) 한 단계씩 나눠서 설명하는 자리예요. 4주차에 AI가 단계별 풀이를 만들어 줄 거예요.`
}