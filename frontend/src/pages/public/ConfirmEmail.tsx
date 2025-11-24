import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle, XCircle, Loader, Mail } from 'lucide-react';
import Button from '../../components/Button';
import '../../styles/Auth.css';
import './ConfirmEmail.css';

export default function ConfirmEmail() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [countdown, setCountdown] = useState(5);
  const token = searchParams.get('token');

  useEffect(() => {
    // Simula verificação do token
    const verifyEmail = async () => {
      try {
        // Aqui seria a chamada para API
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        if (token) {
          setStatus('success');
          
          // Countdown para redirecionamento
          const timer = setInterval(() => {
            setCountdown(prev => {
              if (prev <= 1) {
                clearInterval(timer);
                navigate('/login');
                return 0;
              }
              return prev - 1;
            });
          }, 1000);
        } else {
          setStatus('error');
        }
      } catch (error) {
        setStatus('error');
      }
    };

    verifyEmail();
  }, [token, navigate]);

  const handleResendEmail = () => {
    alert('Email de confirmação reenviado!');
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
            <h2>Bem-vindo ao Nutrilho!</h2>
            <p>Estamos quase lá. Confirme seu email para começar sua jornada saudável.</p>
          </div>
        </div>

        <div className="auth-right">
          <div className="auth-form-wrapper">
            <div className="confirm-email-content">
              {status === 'loading' && (
                <div className="confirm-status">
                  <div className="status-icon loading">
                    <Loader size={64} className="spinner" />
                  </div>
                  <h2>Verificando seu email...</h2>
                  <p>Aguarde enquanto confirmamos sua conta</p>
                </div>
              )}

              {status === 'success' && (
                <div className="confirm-status">
                  <div className="status-icon success">
                    <CheckCircle size={64} />
                  </div>
                  <h2>Email Confirmado!</h2>
                  <p>Sua conta foi ativada com sucesso</p>
                  
                  <div className="countdown-box">
                    <p>Redirecionando para login em <strong>{countdown}s</strong></p>
                  </div>

                  <Button 
                    variant="primary" 
                    onClick={() => navigate('/login')}
                  >
                    Ir para Login Agora
                  </Button>
                </div>
              )}

              {status === 'error' && (
                <div className="confirm-status">
                  <div className="status-icon error">
                    <XCircle size={64} />
                  </div>
                  <h2>Erro na Confirmação</h2>
                  <p>Não foi possível confirmar seu email. O link pode estar expirado ou inválido.</p>
                  
                  <div className="error-actions">
                    <Button 
                      variant="primary" 
                      icon={<Mail size={18} />}
                      onClick={handleResendEmail}
                    >
                      Reenviar Email de Confirmação
                    </Button>
                    
                    <Button 
                      variant="outline" 
                      onClick={() => navigate('/login')}
                    >
                      Voltar para Login
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
