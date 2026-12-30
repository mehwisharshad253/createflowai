import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import ErrorBoundary from './components/ErrorBoundary'
import FlowBotMascot from './components/FlowBotMascot'
import ScrollProgressBar from './components/ScrollProgressBar'
import DashboardLayout from './layouts/DashboardLayout'
import Landing from './pages/Landing'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import Dashboard from './pages/Dashboard'
import CampaignKit from './pages/CampaignKit'
import BrandVoice from './pages/BrandVoice'
import Pipeline from './pages/Pipeline'
import ContentGenerator from './pages/ContentGenerator'
import ScriptGenerator from './pages/ScriptGenerator'
import CaptionGenerator from './pages/CaptionGenerator'
import ContentRepurposer from './pages/ContentRepurposer'
import History from './pages/History'
import Settings from './pages/Settings'
import Login from './pages/Login'
import Register from './pages/Register'

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />

            <Route element={<ProtectedRoute />}>
              <Route element={<DashboardLayout />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/campaign-kit" element={<CampaignKit />} />
                <Route path="/pipeline" element={<Pipeline />} />
                <Route path="/brand-voice" element={<BrandVoice />} />
                <Route path="/content-generator" element={<ContentGenerator />} />
                <Route path="/script-generator" element={<ScriptGenerator />} />
                <Route path="/caption-generator" element={<CaptionGenerator />} />
                <Route path="/content-repurposer" element={<ContentRepurposer />} />
                <Route path="/history" element={<History />} />
                <Route path="/settings" element={<Settings />} />
              </Route>
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <ScrollProgressBar />
          <FlowBotMascot />
          <ToastContainer position="bottom-right" theme="dark" />
        </BrowserRouter>
      </AuthProvider>
    </ErrorBoundary>
  )
}

export default App
