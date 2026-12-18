import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './hooks/useAuth';
import { Layout } from './components/Layout';
import { RequireAuth } from './components/RequireAuth';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import SimuladosPage from './pages/SimuladosPage';
import StudyPlanPage from './pages/StudyPlanPage';
import ExamSessionPage from './pages/ExamSessionPage';
import ResultsPage from './pages/ResultsPage';
import HistoryPage from './pages/HistoryPage';
import HistoryDetailPage from './pages/HistoryDetailPage';
import EditalSimuladoPage from './pages/EditalSimuladoPage';
import ProfilePage from './pages/ProfilePage';
import PlanosPage from './pages/PlanosPage';
import EsqueciSenhaPage from './pages/EsqueciSenhaPage';
import RedefinirSenhaPage from './pages/RedefinirSenhaPage';
import NaoEncontradaPage from './pages/NaoEncontradaPage';

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<LoginPage />} />
          <Route path="/planos" element={<PlanosPage />} />
          <Route path="/esqueci-senha" element={<EsqueciSenhaPage />} />
          <Route path="/redefinir-senha" element={<RedefinirSenhaPage />} />

          {/* Protected Routes */}
          <Route element={<RequireAuth><Layout /></RequireAuth>}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/simulados" element={<SimuladosPage />} />
            <Route path="/study-plan" element={<StudyPlanPage />} />
            <Route path="/results" element={<ResultsPage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/history/:id" element={<HistoryDetailPage />} />
            <Route path="/edital-simulado" element={<EditalSimuladoPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Route>

          {/* Full Screen Exam Session - Unified Route */}
          <Route path="/exam-session/:id?" element={<RequireAuth><ExamSessionPage /></RequireAuth>} />

          {/* Fallback */}
          <Route path="*" element={<NaoEncontradaPage />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
