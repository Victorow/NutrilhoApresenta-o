import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { Menu, X, Bell, User, LogOut } from 'lucide-react'
import { useState, useEffect } from 'react'
import { NotificationRepository } from '../database'
import './Header.css'

interface HeaderProps {
  transparent?: boolean
}

const Header: React.FC<HeaderProps> = ({ transparent = false }) => {
  const { user, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [unreadCount, setUnreadCount] = useState(0)

  useEffect(() => {
    if (user?.id) {
      loadUnreadCount()
      // Atualizar a cada 30 segundos
      const interval = setInterval(loadUnreadCount, 30000)
      return () => clearInterval(interval)
    }
  }, [user?.id])

  const loadUnreadCount = () => {
    if (!user?.id) return
    try {
      const notifications = NotificationRepository.findByUserId(user.id)
      const unread = notifications.filter(n => n.is_read === 0).length
      setUnreadCount(unread)
    } catch (error) {
      // Silenciar erro
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const getDashboardPath = () => {
    return user?.role === 'patient' ? '/paciente/dashboard' : '/nutricionista/dashboard'
  }

  return (
    <header className={`header ${transparent ? 'header-transparent' : ''}`}>
      <div className="container header-container">
        <Link to={isAuthenticated ? "/home" : "/"} className="header-logo">
          <div className="logo-icon">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="16" fill="#8B5CF6"/>
              <path d="M16 8C12 8 10 10 10 14C10 16 11 17 12 18C11 19 10 20 10 22C10 24 12 26 16 26C20 26 22 24 22 22C22 20 21 19 20 18C21 17 22 16 22 14C22 10 20 8 16 8Z" fill="white"/>
            </svg>
          </div>
          <span className="logo-text">NUTRILHO</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="header-nav desktop-nav">
          {!isAuthenticated ? (
            <>
              <a href="/#sobre" className="nav-link" onClick={(e) => {
                if (window.location.pathname === '/') {
                  e.preventDefault();
                  document.getElementById('sobre')?.scrollIntoView({ behavior: 'smooth' });
                }
              }}>Sobre</a>
              <a href="/#videos" className="nav-link" onClick={(e) => {
                if (window.location.pathname === '/') {
                  e.preventDefault();
                  document.getElementById('videos')?.scrollIntoView({ behavior: 'smooth' });
                }
              }}>Vídeos</a>
              <a href="/#receitas" className="nav-link" onClick={(e) => {
                if (window.location.pathname === '/') {
                  e.preventDefault();
                  document.getElementById('receitas')?.scrollIntoView({ behavior: 'smooth' });
                }
              }}>Receitas</a>
              <a href="/#contato" className="nav-link" onClick={(e) => {
                if (window.location.pathname === '/') {
                  e.preventDefault();
                  document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
                }
              }}>Contato</a>
              <Link to="/login" className="nav-link">Entrar</Link>
              <a href="/#como-funciona" className="btn btn-primary btn-sm" onClick={(e) => {
                if (window.location.pathname === '/') {
                  e.preventDefault();
                  document.getElementById('como-funciona')?.scrollIntoView({ behavior: 'smooth' });
                }
              }}>Começar Agora</a>
            </>
          ) : (
            <>
              <Link to={getDashboardPath()} className="nav-link">Dashboard</Link>
              <Link to="/notificacoes" className="nav-link-icon">
                <Bell size={20} />
                {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
              </Link>
              
              <div className="user-menu">
                <button 
                  className="user-menu-trigger"
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                >
                  <img 
                    src={user?.avatar || 'https://ui-avatars.com/api/?name=User'} 
                    alt={user?.name}
                    className="user-avatar"
                  />
                  <span className="user-name">{user?.name}</span>
                </button>
                
                {userMenuOpen && (
                  <div className="user-menu-dropdown">
                    <Link to={user?.role === 'patient' ? '/paciente/perfil' : '/nutricionista/perfil'} className="dropdown-item">
                      <User size={18} />
                      <span>Meu Perfil</span>
                    </Link>
                    <Link to="/configuracoes" className="dropdown-item">
                      <User size={18} />
                      <span>Configurações</span>
                    </Link>
                    <button onClick={handleLogout} className="dropdown-item">
                      <LogOut size={18} />
                      <span>Sair</span>
                    </button>
                  </div>
                )}
              </div>
            </>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <nav className="mobile-nav">
          {!isAuthenticated ? (
            <>
              <a href="/#sobre" className="mobile-nav-link" onClick={(e) => {
                setMobileMenuOpen(false);
                if (window.location.pathname === '/') {
                  e.preventDefault();
                  document.getElementById('sobre')?.scrollIntoView({ behavior: 'smooth' });
                }
              }}>Sobre</a>
              <a href="/#videos" className="mobile-nav-link" onClick={(e) => {
                setMobileMenuOpen(false);
                if (window.location.pathname === '/') {
                  e.preventDefault();
                  document.getElementById('videos')?.scrollIntoView({ behavior: 'smooth' });
                }
              }}>Vídeos</a>
              <a href="/#receitas" className="mobile-nav-link" onClick={(e) => {
                setMobileMenuOpen(false);
                if (window.location.pathname === '/') {
                  e.preventDefault();
                  document.getElementById('receitas')?.scrollIntoView({ behavior: 'smooth' });
                }
              }}>Receitas</a>
              <a href="/#contato" className="mobile-nav-link" onClick={(e) => {
                setMobileMenuOpen(false);
                if (window.location.pathname === '/') {
                  e.preventDefault();
                  document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
                }
              }}>Contato</a>
              <Link to="/login" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Entrar</Link>
              <a href="/#como-funciona" className="btn btn-primary btn-sm" onClick={(e) => {
                setMobileMenuOpen(false);
                if (window.location.pathname === '/') {
                  e.preventDefault();
                  document.getElementById('como-funciona')?.scrollIntoView({ behavior: 'smooth' });
                }
              }}>Começar Agora</a>
            </>
          ) : (
            <>
              <Link to={getDashboardPath()} className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Dashboard</Link>
              <Link to="/notificacoes" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Notificações</Link>
              <Link to={user?.role === 'patient' ? '/paciente/perfil' : '/nutricionista/perfil'} className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Meu Perfil</Link>
              <Link to="/configuracoes" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Configurações</Link>
              <button onClick={() => { handleLogout(); setMobileMenuOpen(false); }} className="mobile-nav-link">Sair</button>
            </>
          )}
        </nav>
      )}
    </header>
  )
}

export default Header
