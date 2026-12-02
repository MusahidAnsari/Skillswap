import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import GlobalAIAssistant from './components/GlobalAIAssistant';
import ClearStorage from './components/ClearStorage';
import ErrorBoundary from './components/ErrorBoundary';
import Landing from './pages/Landing';
import Register from './pages/Register';
import Login from './pages/Login';
import Onboarding from './pages/Onboarding';
import Dashboard from './pages/Dashboard';
import Skills from './pages/Skills';
import Sessions from './pages/Sessions';
import Profile from './pages/Profile';
import Leaderboard from './pages/Leaderboard';
import Chat from './pages/Chat';
import VideoCall from './pages/VideoCall';

function App() {
  return (
    <ErrorBoundary>
      <Router basename={import.meta.env.BASE_URL}>
        <ClearStorage />
        <Navbar />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/register" element={<Register />} />
          <Route path="/verify-otp" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/onboarding" element={<ProtectedRoute><Onboarding /></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/sessions" element={<ProtectedRoute><Sessions /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/chat/:sessionId" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
          <Route path="/video/:sessionId" element={<ProtectedRoute><VideoCall /></ProtectedRoute>} />
        </Routes>
        <GlobalAIAssistant />
      </Router>
    </ErrorBoundary>
  );
}

export default App;
