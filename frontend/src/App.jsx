import { Routes, Route, Navigate } from 'react-router-dom'

import Index      from './pages/index.jsx'
import Statistics from './pages/statistics.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-brand-bg font-body text-brand-text">
      <Routes>
        <Route path="/"            element={<Index />} />
        <Route path="/statistics"  element={<Statistics />} />
        <Route path="*"            element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}