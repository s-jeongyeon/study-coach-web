import { STYLES } from '../mocks/styles'

export default function StyleBadge({ style }) {
  const info = STYLES.find((s) => s.key === style) || { label: style, color: 'bg-gray-100 text-gray-700' }

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${info.color}`}>
      {info.label}
    </span>
  )
}
