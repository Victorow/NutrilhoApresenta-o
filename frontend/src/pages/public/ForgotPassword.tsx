import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react'
import Header from '../../components/Header'
import Input from '../../components/Input'
import Button from '../../components/Button'
import './Auth.css'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [emailSent, setEmailSent] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      // Simulação de envio - substituir por API real
      await new Promise(resolve => setTimeout(resolve, 1500))
      setEmailSent(true)
    } catch (err) {
      setError('Erro ao enviar email. Tente novamente.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <Header />
      
      <div className="auth-container">
        <div className="auth-content single-column">
          <div className="auth-form-section">
            <Link to="/login" className="back-link">
              <ArrowLeft size={20} />
              <span>Voltar para Login</span>
            </Link>

            <div className="auth-header">
              <h1>Recuperar Senha</h1>
              <p>
                {emailSent 
                  ? 'Confira seu email para continuar' 
                  : 'Digite seu email cadastrado para receber o link de recuperação'
                }
              </p>
            </div>

            {emailSent ? (
              <div className="success-message">
                <div className="success-icon">
                  <CheckCircle size={64} />
                </div>
                <h3>Email enviado com sucesso!</h3>
                <p>
                  Enviamos um link de recuperação para <strong>{email}</strong>.
                  Verifique sua caixa de entrada e também a pasta de spam.
                </p>
                <div className="success-actions">
                  <Link to="/login">
                    <Button fullWidth>Voltar para Login</Button>
                  </Link>
                  <button 
                    className="resend-button"
                    onClick={() => setEmailSent(false)}
                  >
                    Não recebeu? Enviar novamente
                  </button>
                </div>
              </div>
            ) : (
              <>
                {error && (
                  <div className="alert alert-error">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="auth-form">
                  <Input
                    type="email"
                    label="Email Cadastrado"
                    placeholder="seu@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    icon={<Mail size={20} />}
                    required
                    fullWidth
                  />

                  <Button
                    type="submit"
                    fullWidth
                    size="lg"
                    isLoading={isLoading}
                  >
                    Enviar Link de Recuperação
                  </Button>
                </form>

                <div className="help-text">
                  <p>
                    Lembrou sua senha?{' '}
                    <Link to="/login" className="auth-link">
                      Faça login
                    </Link>
                  </p>
                  <p>
                    Não tem uma conta?{' '}
                    <Link to="/cadastro/paciente" className="auth-link">
                      Cadastre-se
                    </Link>
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
