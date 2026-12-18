import { NavLink } from 'react-router'

const menus = [
  { to: '/quiz', label: '문제 풀이' },
  { to: '/dashboard', label: '학습 기록' },
  { to: '/goals', label: '학습 목표' },
  { to: 'explain/q1', label: '설명 테스트' }
]

export default function NavBar() {
  return (
    <nav className="border-b bg-white">
      <div className="mx-auto flex max-w-4xl items-center gap-6 px-4 py-3">
        <span className="font-bold text-indigo-600">학습 코치</span>
        {menus.map((m) => (
          <NavLink
            key={m.to}
            to={m.to}
            className={({ isActive }) =>
              isActive ? 'font-semibold text-indigo-600' : 'text-gray-500 hover:text-gray-800'
            }
          >
            {m.label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}