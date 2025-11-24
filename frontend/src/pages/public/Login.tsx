import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import Header from '../../components/Header'
import Input from '../../components/Input'
import Button from '../../components/Button'
import './Auth.css'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      await login(email, password)
      navigate('/home')
    } catch (err) {
      setError('Email ou senha incorretos')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <Header />
      
      <div className="auth-container">
        <div className="auth-content">
          <div className="auth-form-section">
            <div className="auth-header">
              <h1>Bem-vindo de volta!</h1>
              <p>Entre com sua conta para continuar</p>
            </div>

            {error && (
              <div className="alert alert-error">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="auth-form">
              <Input
                type="email"
                label="Email"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                icon={<Mail size={20} />}
                required
                fullWidth
              />

              <div className="password-input-wrapper">
                <Input
                  type={showPassword ? 'text' : 'password'}
                  label="Senha"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  icon={<Lock size={20} />}
                  required
                  fullWidth
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              <Link to="/recuperar-senha" className="forgot-password">
                Esqueceu sua senha?
              </Link>

              <Button
                type="submit"
                fullWidth
                size="lg"
                isLoading={isLoading}
              >
                Entrar
              </Button>
            </form>

            <div className="auth-divider">
              <span>ou</span>
            </div>

            <p className="auth-footer">
              Não tem uma conta?{' '}
              <Link to="/cadastro/paciente" className="auth-link">
                Cadastre-se como Paciente
              </Link>
              {' '}ou{' '}
              <Link to="/cadastro/nutricionista" className="auth-link">
                Nutricionista
              </Link>
            </p>
          </div>

          <div className="auth-image-section">
            <div className="auth-image-content">
              <h2>Transforme sua vida através da nutrição</h2>
              <p>
                Acesse receitas saudáveis, acompanhe sua evolução e tenha 
                suporte profissional na palma da sua mão.
              </p>
              <div className="auth-features">
                <div className="feature-item">
                  <div className="feature-icon">✨</div>
                  <span>Planos personalizados</span>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">📊</div>
                  <span>Acompanhamento em tempo real</span>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">💚</div>
                  <span>Suporte profissional</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
