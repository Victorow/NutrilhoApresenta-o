import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'

// Páginas públicas
import LandingPage from './pages/public/LandingPage'
import Login from './pages/public/Login'
import RegisterPatient from './pages/public/RegisterPatient'
import RegisterNutritionist from './pages/public/RegisterNutritionist'
import ForgotPassword from './pages/public/ForgotPassword'
import Onboarding from './pages/public/Onboarding'
import EmailConfirmation from './pages/public/EmailConfirmation'
import ApprovalStatus from './pages/public/ApprovalStatus'
import Videos from './pages/public/Videos'
import Recipes from './pages/public/Recipes'
import SeedPage from './pages/SeedPage'

// Páginas do Paciente
import PatientDashboard from './pages/patient/Dashboard'
import MealPlan from './pages/patient/MealPlan'
import ProgressTracking from './pages/patient/ProgressTracking'
import PatientProfile from './pages/patient/Profile'
import MyNutritionist from './pages/patient/MyNutritionist'

// Páginas do Nutricionista
import NutritionistDashboard from './pages/nutritionist/Dashboard'
import PatientList from './pages/nutritionist/PatientList'
import PatientManagement from './pages/nutritionist/PatientManagement'
import SelectPatient from './pages/nutritionist/SelectPatient'
import CreateMealPlan from './pages/nutritionist/CreateMealPlan'
import FoodDatabase from './pages/nutritionist/FoodDatabase'
import NutritionistProfile from './pages/nutritionist/Profile'
import Reports from './pages/nutritionist/Reports'
import PatientRequests from './pages/nutritionist/PatientRequests'

// Páginas compartilhadas
import Home from './pages/shared/Home'
import Settings from './pages/shared/Settings'
import Notifications from './pages/shared/Notifications'
import Help from './pages/shared/Help'
import Chat from './pages/shared/Chat'
import ExamViewer from './pages/shared/ExamViewer'
import Feedback from './pages/shared/Feedback'
import NotFound from './pages/shared/NotFound'

import ProtectedRoute from './components/ProtectedRoute'

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Rotas públicas */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cadastro/paciente" element={<RegisterPatient />} />
          <Route path="/cadastro/nutricionista" element={<RegisterNutritionist />} />
          <Route path="/recuperar-senha" element={<ForgotPassword />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/confirmar-email" element={<EmailConfirmation />} />
          <Route path="/status-aprovacao" element={<ApprovalStatus />} />
          <Route path="/videos" element={<Videos />} />
          <Route path="/recipes" element={<Recipes />} />
          <Route path="/seed" element={<SeedPage />} />

          {/* Rota Home para usuários autenticados */}
          <Route path="/home" element={<ProtectedRoute allowedRoles={['patient', 'nutritionist']} />}>
            <Route index element={<Home />} />
          </Route>

          {/* Rotas do Paciente */}
          <Route path="/paciente" element={<ProtectedRoute allowedRoles={['patient']} />}>
            <Route index element={<Navigate to="/home" replace />} />
            <Route path="dashboard" element={<PatientDashboard />} />
            <Route path="plano-alimentar" element={<MealPlan />} />
            <Route path="progresso" element={<ProgressTracking />} />
            <Route path="perfil" element={<PatientProfile />} />
            <Route path="nutricionista" element={<MyNutritionist />} />
            <Route path="chat/:id?" element={<Chat />} />
          </Route>

          {/* Rotas do Nutricionista */}
          <Route path="/nutricionista" element={<ProtectedRoute allowedRoles={['nutritionist']} />}>
            <Route index element={<Navigate to="/home" replace />} />
            <Route path="dashboard" element={<NutritionistDashboard />} />
            <Route path="pacientes" element={<PatientList />} />
            <Route path="pacientes/:id" element={<PatientManagement />} />
            <Route path="criar-plano" element={<SelectPatient />} />
            <Route path="planos/novo/:patientId" element={<CreateMealPlan />} />
            <Route path="planos/editar/:planId" element={<CreateMealPlan />} />
            <Route path="alimentos" element={<FoodDatabase />} />
            <Route path="perfil" element={<NutritionistProfile />} />
            <Route path="relatorios" element={<Reports />} />
            <Route path="solicitacoes" element={<PatientRequests />} />
            <Route path="chat/:id?" element={<Chat />} />
            <Route path="exames/:patientId" element={<ExamViewer />} />
          </Route>

          {/* Rotas compartilhadas (autenticadas) */}
          <Route path="/configuracoes" element={<ProtectedRoute allowedRoles={['patient', 'nutritionist']} />}>
            <Route index element={<Settings />} />
          </Route>
          <Route path="/notificacoes" element={<ProtectedRoute allowedRoles={['patient', 'nutritionist']} />}>
            <Route index element={<Notifications />} />
          </Route>
          <Route path="/ajuda" element={<ProtectedRoute allowedRoles={['patient', 'nutritionist']} />}>
            <Route index element={<Help />} />
          </Route>
          <Route path="/avaliar" element={<ProtectedRoute allowedRoles={['patient']} />}>
            <Route index element={<Feedback />} />
          </Route>

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AuthProvider>
    </Router>
  )
}

export default App
