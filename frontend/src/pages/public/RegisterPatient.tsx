import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { User, Mail, Lock, Calendar, Scale, Ruler } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import Header from '../../components/Header'
import Input from '../../components/Input'
import Button from '../../components/Button'
import '../public/Auth.css'

export default function RegisterPatient() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    birthDate: '',
    weight: '',
    height: '',
    goal: 'perda-peso',
    acceptTerms: false
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (formData.password !== formData.confirmPassword) {
      setError('As senhas não coincidem')
      return
    }

    if (!formData.acceptTerms) {
      setError('Você deve aceitar os termos de uso')
      return
    }

    setIsLoading(true)
    try {
      await register({
        ...formData,
        role: 'patient'
      })
      navigate('/onboarding')
    } catch (err) {
      setError('Erro ao criar conta. Tente novamente.')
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
              <h1>Cadastro de Paciente</h1>
              <p>Preencha seus dados para começar sua jornada</p>
            </div>

            {error && (
              <div className="alert alert-error">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="auth-form">
              <Input
                type="text"
                name="name"
                label="Nome Completo"
                placeholder="Seu nome completo"
                value={formData.name}
                onChange={handleChange}
                icon={<User size={20} />}
                required
                fullWidth
              />

              <Input
                type="email"
                name="email"
                label="Email"
                placeholder="seu@email.com"
                value={formData.email}
                onChange={handleChange}
                icon={<Mail size={20} />}
                required
                fullWidth
              />

              <div className="form-row">
                <Input
                  type="password"
                  name="password"
                  label="Senha"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  icon={<Lock size={20} />}
                  required
                  fullWidth
                />

                <Input
                  type="password"
                  name="confirmPassword"
                  label="Confirmar Senha"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  icon={<Lock size={20} />}
                  required
                  fullWidth
                />
              </div>

              <div className="form-divider">
                <span>Dados Pessoais</span>
              </div>

              <div className="form-row">
                <Input
                  type="date"
                  name="birthDate"
                  label="Data de Nascimento"
                  value={formData.birthDate}
                  onChange={handleChange}
                  icon={<Calendar size={20} />}
                  required
                  fullWidth
                />

                <Input
                  type="number"
                  name="weight"
                  label="Peso Atual (kg)"
                  placeholder="70"
                  value={formData.weight}
                  onChange={handleChange}
                  icon={<Scale size={20} />}
                  required
                  fullWidth
                  step="0.1"
                />
              </div>

              <Input
                type="number"
                name="height"
                label="Altura (cm)"
                placeholder="170"
                value={formData.height}
                onChange={handleChange}
                icon={<Ruler size={20} />}
                required
                fullWidth
              />

              <div className="form-group">
                <label className="input-label">Objetivo</label>
                <select
                  name="goal"
                  value={formData.goal}
                  onChange={handleChange}
                  required
                >
                  <option value="perda-peso">Perda de peso</option>
                  <option value="ganho-peso">Ganho de peso</option>
                  <option value="manutencao">Manutenção</option>
                  <option value="dcnt">Controle de DCNT</option>
                </select>
              </div>

              <div className="checkbox-wrapper">
                <input
                  type="checkbox"
                  id="terms"
                  name="acceptTerms"
                  checked={formData.acceptTerms}
                  onChange={handleChange}
                />
                <label htmlFor="terms">
                  Aceito os <a href="#">Termos de Uso</a> e a{' '}
                  <a href="#">Política de Privacidade (LGPD)</a>
                </label>
              </div>

              <Button
                type="submit"
                fullWidth
                size="lg"
                isLoading={isLoading}
              >
                Criar Conta
              </Button>
            </form>

            <p className="auth-footer">
              Já tem uma conta?{' '}
              <Link to="/login" className="auth-link">
                Faça login
              </Link>
            </p>
          </div>

          <div className="auth-image-section">
            <div className="auth-image-content">
              <h2>Bem-vindo ao Nutrilho!</h2>
              <p>
                Cadastre-se gratuitamente e tenha acesso a:
              </p>
              <div className="auth-features">
                <div className="feature-item">
                  <div className="feature-icon">🎯</div>
                  <span>Planos alimentares personalizados</span>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">📊</div>
                  <span>Acompanhamento de progresso</span>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">👨‍⚕️</div>
                  <span>Suporte de nutricionistas</span>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">🥗</div>
                  <span>Receitas saudáveis</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
