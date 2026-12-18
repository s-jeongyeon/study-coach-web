import { useState } from 'react'
import { Link } from 'react-router'
import allQuestions from '../mocks/questions.json'
import QuestionCard from '../components/QuestionCard'
import ResultBadge from '../components/ResultBadge'

// ★ 문제 40개에서 개념 이름만 뽑아서, 겹치는 건 하나로 모으기
const concepts = [...new Set(allQuestions.map((q) => q.concept))]

export default function QuizPage() {
  const [concept, setConcept] = useState(concepts[0]) // ★ 개념 이름으로 기억
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState(null)
  const [submitted, setSubmitted] = useState(false)
  const [attempts, setAttempts] = useState([])

  const questions = allQuestions.filter((q) => q.concept === concept) // ★
  const question = questions[index]
  const isCorrect = selected === question.answer
  const isLast = index === questions.length - 1
  const correctCount = attempts.filter((a) => a.isCorrect).length

  function changeConcept(name) {
    setConcept(name)
    setIndex(0)
    setSelected(null)
    setSubmitted(false)
  }

  function submit() {
    setSubmitted(true)
    setAttempts([
      ...attempts,
      {
        questionId: question.id,
        concept, // ★
        selected,
        isCorrect,
        createdAt: new Date().toISOString(),
      },
    ])
  }

  function next() {
    setIndex(index + 1)
    setSelected(null)
    setSubmitted(false)
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">문제 풀이</h1>

      {/* 개념 고르기 */}
      <div className="flex flex-wrap gap-2">
        {concepts.map((name) => (
          <button
            key={name}
            onClick={() => changeConcept(name)}
            className={`rounded-full px-4 py-1.5 text-sm ${
              name === concept ? 'bg-indigo-600 text-white' : 'border bg-white text-gray-600'
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      {/* 진행 상황 + 난이도 ★ */}
      <p className="text-sm text-gray-500">
        {index + 1} / {questions.length} · 난이도 {question.level}
      </p>

      <QuestionCard
        question={question}
        selected={selected}
        onSelect={setSelected}
        submitted={submitted}
      />

      {/* ★ 해설과 오답 이유도 같이 넘겨주기 */}
      {submitted && (
        <ResultBadge
          isCorrect={isCorrect}
          explanation={question.explanation}
          wrongReason={question.wrong_reasons?.[selected]}
        />
      )}

      <div className="flex gap-2">
        {!submitted && (
          <button
            onClick={submit}
            disabled={selected === null}
            className="rounded-lg bg-indigo-600 px-5 py-2 text-white disabled:opacity-40"
          >
            제출하기
          </button>
        )}

        {submitted && !isCorrect && (
          <Link
            to={`/explain/${question.id}`}
            className="rounded-lg border border-indigo-600 px-5 py-2 text-indigo-600"
          >
            AI 설명 보기
          </Link>
        )}

        {submitted && !isLast && (
          <button onClick={next} className="rounded-lg bg-gray-800 px-5 py-2 text-white">
            다음 문제
          </button>
        )}

        {submitted && isLast && (
          <button
            onClick={() => changeConcept(concept)}
            className="rounded-lg bg-gray-800 px-5 py-2 text-white"
          >
            처음부터 다시
          </button>
        )}
      </div>

      <p className="text-sm text-gray-400">
        지금까지 {attempts.length}문제를 풀었어요 (맞힌 문제 {correctCount}개)
      </p>
    </div>
  )
}