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
    <form onSubmit={handleSubmit} className="card mx-auto max-w-lg space-y-5 text-center">
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-violet-100 text-5xl">
        🌱
      </div>
      <div className="space-y-1">
        <p className="text-2xl font-extrabold">반가워요!</p>
        <p className="text-slate-500">
          틀리면 쉬운 문제 대신, <b className="text-violet-600">나에게 맞는 설명</b>을 찾아 주는 코치예요.
          <br />
          이름을 입력하면 학습 기록이 저장돼요.
        </p>
      </div>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="예: 정연"
        required
        className="field text-center"
      />
      <button type="submit" disabled={loading || !name.trim()} className="btn-primary w-full">
        {loading ? '등록하는 중…' : '시작하기'}
      </button>
      {error && <p className="text-sm text-rose-600">{error}</p>}
    </form>
  )
}
