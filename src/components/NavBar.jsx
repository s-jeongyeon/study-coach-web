import { NavLink } from 'react-router'

const menus = [
  { to: '/quiz', label: '문제 풀이', icon: '✏️' },
  { to: '/dashboard', label: '학습 기록', icon: '📊' },
  { to: '/goals', label: '학습 목표', icon: '🎯' },
]

export default function NavBar() {
  return (
    <nav className="sticky top-0 z-10 border-b-2 border-violet-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-3xl items-center gap-2 px-4 py-3">
        <span className="mr-4 flex items-center gap-2 text-lg font-extrabold text-violet-600">
          <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-violet-100 text-xl">🌱</span>
          학습 코치
        </span>
        {menus.map((m) => (
          <NavLink
            key={m.to}
            to={m.to}
            className={({ isActive }) =>
              `rounded-2xl px-3 py-2 text-sm font-bold transition ${
                isActive ? 'bg-violet-100 text-violet-700' : 'text-slate-400 hover:bg-violet-50 hover:text-slate-600'
              }`
            }
          >
            <span className="mr-1">{m.icon}</span>
            {m.label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
