import { useState } from 'react'
import { useStudy } from '../context/StudyContext'

// 처음 들어왔을 때 이름을 받아 서버에 학습자로 등록한다
export default function LoginForm() {
  const { login } = useStudy()
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await login(name.trim())
    } catch (err) {
      setError(`서버에 연결하지 못했어요. API 서버가 켜져 있는지 확인해 주세요. (${err.message})`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border bg-white p-6">
      <p className="font-semibold">이름을 입력하면 학습 기록이 저장돼요.</p>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="예: 정연"
        required
        className="w-full rounded-lg border px-3 py-2"
      />
      <button
        type="submit"
        disabled={loading || !name.trim()}
        className="rounded-lg bg-indigo-600 px-5 py-2 text-white disabled:opacity-40"
      >
        {loading ? '등록하는 중…' : '시작하기'}
      </button>
      {error && <p className="text-sm text-red-600">{error}</p>}
    </form>
  )
}
