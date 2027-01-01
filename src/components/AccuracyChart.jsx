import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'

// 정답률에 따라 막대 색을 바꾼다: 잘함(민트) / 보통(노랑) / 약함(분홍)
function colorOf(accuracy) {
  if (accuracy >= 70) return '#6ee7b7'
  if (accuracy >= 40) return '#fcd34d'
  return '#fda4af'
}

export default function AccuracyChart({ data }) {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis domain={[0, 100]} unit="%" fontSize={12} tickLine={false} axisLine={false} />
          <Tooltip formatter={(value) => `${value}%`} cursor={{ fill: '#f5f3ff' }} />
          <Bar dataKey="accuracy" radius={[12, 12, 12, 12]} maxBarSize={56}>
            {data.map((d) => (
              <Cell key={d.name} fill={colorOf(d.accuracy)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
