import { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './hooks/useAuth';
import { Layout } from './components/Layout';
import { RequireAuth } from './components/RequireAuth';
import { CarregandoPagina } from './components/CarregandoPagina';
import { ErroAoCarregar } from './components/ErroAoCarregar';
import { lazyPagina } from './utils/lazyPagina';
import LandingPage from './pages/LandingPage';

// A página inicial vai no arquivo principal; as demais são baixadas quando abertas.
const LoginPage = lazyPagina(() => import('./pages/LoginPage'));
const DashboardPage = lazyPagina(() => import('./pages/DashboardPage'));
const SimuladosPage = lazyPagina(() => import('./pages/SimuladosPage'));
const StudyPlanPage = lazyPagina(() => import('./pages/StudyPlanPage'));
const ResultsPage = lazyPagina(() => import('./pages/ResultsPage'));
const HistoryPage = lazyPagina(() => import('./pages/HistoryPage'));
const HistoryDetailPage = lazyPagina(() => import('./pages/HistoryDetailPage'));
const EditalSimuladoPage = lazyPagina(() => import('./pages/EditalSimuladoPage'));
const ProfilePage = lazyPagina(() => import('./pages/ProfilePage'));
const PlanosPage = lazyPagina(() => import('./pages/PlanosPage'));
const EsqueciSenhaPage = lazyPagina(() => import('./pages/EsqueciSenhaPage'));
const RedefinirSenhaPage = lazyPagina(() => import('./pages/RedefinirSenhaPage'));
const NaoEncontradaPage = lazyPagina(() => import('./pages/NaoEncontradaPage'));
const ExamSessionPage = lazyPagina(() => {
  // Adianta a tela de resultado, para ela abrir sem espera ao finalizar a prova.
  import('./pages/ResultsPage').catch(() => {});
  return import('./pages/ExamSessionPage');
});

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <ErroAoCarregar>
          <Suspense fallback={<CarregandoPagina />}>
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
          </Suspense>
        </ErroAoCarregar>
      </Router>
    </AuthProvider>
  );
}
