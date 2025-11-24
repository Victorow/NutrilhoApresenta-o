import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { User, Mail, Lock, FileText, MapPin, Upload } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import Header from '../../components/Header'
import Input from '../../components/Input'
import Button from '../../components/Button'
import '../public/Auth.css'

export default function RegisterNutritionist() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    crn: '',
    crnState: '',
    specialization: '',
    acceptTerms: false
  })
  const [crnDocument, setCrnDocument] = useState<File | null>(null)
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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setCrnDocument(e.target.files[0])
    }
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

    if (!crnDocument) {
      setError('É necessário fazer upload do comprovante do CRN')
      return
    }

    setIsLoading(true)
    try {
      await register({
        ...formData,
        role: 'nutritionist'
      })
      navigate('/status-aprovacao')
    } catch (err) {
      setError('Erro ao criar conta. Tente novamente.')
    } finally {
      setIsLoading(false)
    }
  }

  const estados = [
    'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 
    'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 
    'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'
  ]

  return (
    <div className="auth-page">
      <Header />
      
      <div className="auth-container">
        <div className="auth-content">
          <div className="auth-form-section">
            <div className="auth-header">
              <h1>Cadastro de Nutricionista</h1>
              <p>Junte-se a nós como voluntário</p>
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
                label="Email Profissional"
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
                <span>Dados Profissionais</span>
              </div>

              <div className="form-row">
                <Input
                  type="text"
                  name="crn"
                  label="CRN (Conselho Regional de Nutricionistas)"
                  placeholder="12345"
                  value={formData.crn}
                  onChange={handleChange}
                  icon={<FileText size={20} />}
                  required
                  fullWidth
                />

                <div className="input-wrapper input-wrapper-full-width">
                  <label className="input-label">Estado do CRN</label>
                  <div className="input-container">
                    <span className="input-icon">
                      <MapPin size={20} />
                    </span>
                    <select
                      name="crnState"
                      value={formData.crnState}
                      onChange={handleChange}
                      required
                      className="input input-with-icon"
                    >
                      <option value="">Selecione</option>
                      {estados.map(estado => (
                        <option key={estado} value={estado}>{estado}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <Input
                type="text"
                name="specialization"
                label="Área de Especialização (Opcional)"
                placeholder="Ex: Nutrição Esportiva, Pediatria..."
                value={formData.specialization}
                onChange={handleChange}
                fullWidth
              />

              <div className="file-upload">
                <label className="input-label">Comprovante do CRN *</label>
                <input
                  type="file"
                  id="crn-file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleFileChange}
                  required
                />
                <label htmlFor="crn-file" className="file-upload-button">
                  <Upload size={20} />
                  {crnDocument ? crnDocument.name : 'Fazer upload do documento'}
                </label>
                {crnDocument && (
                  <span className="file-name">
                    ✓ {crnDocument.name}
                  </span>
                )}
              </div>

              <div className="alert alert-info">
                ⓘ Seu cadastro passará por validação. Você receberá um email em até 48h.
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
              <h2>Faça a diferença!</h2>
              <p>
                Como nutricionista voluntário, você terá:
              </p>
              <div className="auth-features">
                <div className="feature-item">
                  <div className="feature-icon">💚</div>
                  <span>Impacto social positivo</span>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">🎯</div>
                  <span>Ferramentas profissionais</span>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">👥</div>
                  <span>Gestão de pacientes</span>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">📊</div>
                  <span>Relatórios detalhados</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
