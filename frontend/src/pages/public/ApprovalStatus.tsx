import { Clock, CheckCircle, XCircle, Mail } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/Button';
import './ApprovalStatus.css';

export default function ApprovalStatus() {
  const navigate = useNavigate();
  // Em produção, viria do backend
  const status = 'pending' as 'pending' | 'approved' | 'rejected';

  const statusConfig = {
    pending: {
      icon: Clock,
      color: '#FFB84D',
      title: 'Cadastro em Análise',
      message: 'Seu cadastro está sendo analisado por nossa equipe. Este processo pode levar até 48 horas.',
      details: [
        'Verificação de documentos',
        'Validação de CRN',
        'Análise de perfil profissional'
      ]
    },
    approved: {
      icon: CheckCircle,
      color: '#7ED957',
      title: 'Cadastro Aprovado!',
      message: 'Parabéns! Seu cadastro foi aprovado. Você já pode começar a usar a plataforma.',
      details: [
        'Acesso completo liberado',
        'Comece adicionando seus pacientes',
        'Explore todas as funcionalidades'
      ]
    },
    rejected: {
      icon: XCircle,
      color: '#FF6B6B',
      title: 'Cadastro Recusado',
      message: 'Infelizmente não foi possível aprovar seu cadastro. Entre em contato para mais informações.',
      details: [
        'Documentos inválidos ou incompletos',
        'CRN não localizado',
        'Informações inconsistentes'
      ]
    }
  };

  const config = statusConfig[status];
  const IconComponent = config.icon;

  return (
    <div className="approval-status-page">
      <div className="container">
        <div className="status-card card">
          <div className="status-icon" style={{ background: `linear-gradient(135deg, ${config.color}, ${config.color}dd)` }}>
            <IconComponent size={64} />
          </div>
          
          <h1>{config.title}</h1>
          <p className="status-message">{config.message}</p>

          <div className="status-details">
            <h3>Detalhes:</h3>
            <ul>
              {config.details.map((detail, idx) => (
                <li key={idx}>{detail}</li>
              ))}
            </ul>
          </div>

          {status === 'pending' && (
            <div className="info-box">
              <Mail size={24} />
              <div>
                <strong>Fique atento ao seu e-mail!</strong>
                <p>Você será notificado assim que a análise for concluída.</p>
              </div>
            </div>
          )}

          <div className="action-buttons">
            {status === 'approved' && (
              <Button variant="primary" onClick={() => navigate('/login')}>
                Fazer Login
              </Button>
            )}
            {status === 'rejected' && (
              <>
                <Button variant="primary" onClick={() => navigate('/register-nutritionist')}>
                  Refazer Cadastro
                </Button>
                <Button variant="outline" onClick={() => window.location.href = 'mailto:suporte@nutrilho.com'}>
                  Contatar Suporte
                </Button>
              </>
            )}
            {status === 'pending' && (
              <Button variant="outline" onClick={() => navigate('/')}>
                Voltar ao Início
              </Button>
            )}
          </div>
        </div>

        <div className="timeline">
          <h2>Processo de Aprovação</h2>
          <div className="timeline-items">
            <div className={`timeline-item ${status !== 'pending' ? 'completed' : 'active'}`}>
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h3>Cadastro Enviado</h3>
                <p>Informações recebidas com sucesso</p>
              </div>
            </div>
            <div className={`timeline-item ${status === 'approved' ? 'completed' : status === 'pending' ? 'active' : 'rejected'}`}>
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h3>Em Análise</h3>
                <p>Verificação de documentos e informações</p>
              </div>
            </div>
            <div className={`timeline-item ${status === 'approved' ? 'completed' : ''}`}>
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h3>Resultado</h3>
                <p>Aprovação ou solicitação de ajustes</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
