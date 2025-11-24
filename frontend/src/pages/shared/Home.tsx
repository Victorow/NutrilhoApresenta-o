import { Link } from 'react-router-dom'
import { LayoutDashboard, Video, ChefHat, Settings, User, TrendingUp, Calendar, BookOpen, HelpCircle } from 'lucide-react'
import Header from '../../components/Header'
import { useAuth } from '../../contexts/AuthContext'
import './Home.css'

export default function Home() {
  const { user } = useAuth()
  const isPatient = user?.role === 'patient'

  const patientLinks = [
    {
      to: '/paciente/dashboard',
      icon: LayoutDashboard,
      title: 'Dashboard',
      description: 'Visão geral do seu progresso',
      color: 'primary'
    },
    {
      to: '/paciente/plano-alimentar',
      icon: ChefHat,
      title: 'Plano Alimentar',
      description: 'Seu cardápio personalizado',
      color: 'success'
    },
    {
      to: '/paciente/progresso',
      icon: TrendingUp,
      title: 'Progresso',
      description: 'Acompanhe sua evolução',
      color: 'tertiary'
    },
    {
      to: '/videos',
      icon: Video,
      title: 'Vídeos',
      description: 'Conteúdo educativo em vídeo',
      color: 'error'
    },
    {
      to: '/recipes',
      icon: BookOpen,
      title: 'Receitas',
      description: 'Receitas saudáveis e deliciosas',
      color: 'warning'
    },
    {
      to: '/paciente/nutricionista',
      icon: User,
      title: 'Meu Nutricionista',
      description: 'Informações do profissional',
      color: 'secondary'
    }
  ]

  const nutritionistLinks = [
    {
      to: '/nutricionista/dashboard',
      icon: LayoutDashboard,
      title: 'Dashboard',
      description: 'Visão geral dos pacientes',
      color: 'primary'
    },
    {
      to: '/nutricionista/pacientes',
      icon: User,
      title: 'Pacientes',
      description: 'Gerenciar pacientes',
      color: 'success'
    },
    {
      to: '/nutricionista/criar-plano',
      icon: ChefHat,
      title: 'Criar Plano',
      description: 'Novo plano alimentar',
      color: 'secondary'
    },
    {
      to: '/nutricionista/alimentos',
      icon: BookOpen,
      title: 'Base de Alimentos',
      description: 'Consultar tabela nutricional',
      color: 'warning'
    },
    {
      to: '/videos',
      icon: Video,
      title: 'Vídeos',
      description: 'Conteúdo educativo',
      color: 'error'
    },
    {
      to: '/recipes',
      icon: BookOpen,
      title: 'Receitas',
      description: 'Receitas para pacientes',
      color: 'tertiary'
    },
    {
      to: '/nutricionista/relatorios',
      icon: TrendingUp,
      title: 'Relatórios',
      description: 'Análises e estatísticas',
      color: 'primary'
    }
  ]

  const links = isPatient ? patientLinks : nutritionistLinks

  return (
    <div className="home-page">
      <Header />
      
      <div className="home-container">
        <div className="home-hero">
          <div className="welcome-badge">
            <span className="badge-icon">👋</span>
            <span>Bem-vindo de volta</span>
          </div>
          <h1>Olá, {user?.name}!</h1>
          <p>O que você gostaria de fazer hoje?</p>
        </div>

        <div className="home-grid">
          {links.map((link) => {
            const Icon = link.icon
            return (
              <Link 
                key={link.to} 
                to={link.to} 
                className={`home-card home-card-${link.color}`}
              >
                <div className="home-card-icon">
                  <Icon size={28} />
                </div>
                <div className="home-card-content">
                  <h3>{link.title}</h3>
                  <p>{link.description}</p>
                </div>
                <div className="home-card-arrow">
                  →
                </div>
              </Link>
            )
          })}
        </div>

        <div className="home-shortcuts">
          <h2>Acesso Rápido</h2>
          <div className="shortcuts-grid">
            <Link to="/configuracoes" className="shortcut-card">
              <Settings size={20} />
              <span>Configurações</span>
            </Link>
            <Link to={isPatient ? '/paciente/perfil' : '/nutricionista/perfil'} className="shortcut-card">
              <User size={20} />
              <span>Meu Perfil</span>
            </Link>
            <Link to="/ajuda" className="shortcut-card">
              <HelpCircle size={20} />
              <span>Ajuda</span>
            </Link>
            {isPatient && (
              <Link to="/paciente/nutricionista" className="shortcut-card">
                <Calendar size={20} />
                <span>Próxima Consulta</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
