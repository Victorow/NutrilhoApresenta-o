import { useState } from 'react';
import { Mail, CheckCircle, AlertCircle, ArrowLeft } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import Button from '../../components/Button';
import '../../styles/Auth.css';
import './EmailVerification.css';

export default function EmailVerification() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || 'seu-email@exemplo.com';
  const [resending, setResending] = useState(false);
  const [resent, setResent] = useState(false);

  const handleResend = async () => {
    setResending(true);
    // Simula chamada API
    await new Promise(resolve => setTimeout(resolve, 2000));
    setResending(false);
    setResent(true);
    setTimeout(() => setResent(false), 5000);
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-left">
          <div className="auth-brand">
            <div className="logo">
              <div className="logo-icon">🥗</div>
              <span>NUTRILHO</span>
            </div>
          </div>
          
          <div className="auth-illustration">
            <div className="illustration-bg"></div>
            <h2>Verifique seu Email</h2>
            <p>Estamos quase lá! Só falta um passo para começar sua jornada.</p>
            <div className="illustration-features">
              <div className="feature-item">
                <span className="feature-icon">✉️</span>
                <span>Email de confirmação enviado</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">🔒</span>
                <span>Conta segura e protegida</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">⚡</span>
                <span>Ativação instantânea</span>
              </div>
            </div>
          </div>
        </div>

        <div className="auth-right">
          <button className="back-button" onClick={() => navigate(-1)}>
            <ArrowLeft size={20} />
            Voltar
          </button>

          <div className="auth-form-wrapper">
            <div className="verification-content">
              <div className="verification-icon">
                <Mail size={64} />
              </div>

              <h1>Confirme seu Email</h1>
              
              <p className="verification-text">
                Enviamos um link de confirmação para:
              </p>

              <div className="email-display">
                <Mail size={18} />
                <span>{email}</span>
              </div>

              {resent && (
                <div className="alert alert-success">
                  <CheckCircle size={20} />
                  <span>Email reenviado com sucesso!</span>
                </div>
              )}

              <div className="info-box">
                <AlertCircle size={20} />
                <div>
                  <p><strong>Não recebeu o email?</strong></p>
                  <ul>
                    <li>Verifique sua caixa de spam</li>
                    <li>Aguarde alguns minutos</li>
                    <li>Clique em "Reenviar Email" abaixo</li>
                  </ul>
                </div>
              </div>

              <div className="verification-actions">
                <Button 
                  variant="primary" 
                  onClick={handleResend}
                  disabled={resending}
                  icon={<Mail size={18} />}
                >
                  {resending ? 'Reenviando...' : 'Reenviar Email'}
                </Button>
                
                <Button 
                  variant="outline" 
                  onClick={() => navigate('/login')}
                >
                  Voltar para Login
                </Button>
              </div>

              <div className="verification-help">
                <p>
                  Precisa de ajuda? 
                  <a href="mailto:suporte@nutrilho.com"> Entre em contato</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
