import { STYLES } from '../mocks/styles'

export default function StyleBadge({ style }) {
  const info = STYLES.find((s) => s.key === style)

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${info.color}`}>
      {info.label}
    </span>
  )
}