import { Routes, Route, Navigate } from 'react-router-dom'
import Index from './pages/index.jsx'
import Statistics from './pages/statistics.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/"            element={<Index />} />
      <Route path="/stats"       element={<Statistics />} />
      <Route path="*"            element={<Navigate to="/" replace />} />
    </Routes>
  )
}