import { Routes, Route, Navigate } from 'react-router'
import NavBar from './components/NavBar'
import QuizPage from './pages/QuizPage'
import ExplainPage from './pages/ExplainPage'
import DashboardPage from './pages/DashboardPage'
import GoalsPage from './pages/GoalsPage'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <NavBar />
      <main className="mx-auto max-w-4xl px-4 py-8">
        <Routes>
          <Route path="/" element={<Navigate to="/quiz" replace />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/explain/:questionId" element={<ExplainPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/goals" element={<GoalsPage />} />
          <Route path="*" element={<p>없는 페이지예요.</p>} />   {/* ← 여기로 옮기기 */}
        </Routes>
      </main>
    </div>
  )
}