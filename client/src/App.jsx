import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import HomePage from './pages/HomePage'
import EnhancedProgressPage from './pages/EnhancedProgressPage'
import AdvancedStatsPage from './pages/AdvancedStatsPage'
import SettingsPage from './pages/SettingsPage'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/progress" element={<EnhancedProgressPage />} />
        <Route path="/stats" element={<AdvancedStatsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Routes>
    </Layout>
  )
}

export default App
