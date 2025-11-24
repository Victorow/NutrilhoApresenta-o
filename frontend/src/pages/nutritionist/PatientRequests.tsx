import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, XCircle, User, Calendar, Mail, Phone, ArrowLeft, Weight, Target, TrendingUp } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { 
  NutritionistRepository, 
  PatientRequestRepository, 
  PatientRepository, 
  UserRepository,
  NotificationRepository 
} from '../../database';
import Button from '../../components/Button';
import EmptyState from '../../components/EmptyState';
import { useToast } from '../../hooks/useToast';
import './PatientRequests.css';

interface RequestWithDetails {
  id: string;
  patient_id: string;
  patient_name: string;
  patient_email: string;
  patient_phone?: string;
  patient_age?: number;
  patient_goal?: string;
  patient_gender?: string;
  patient_current_weight?: number;
  patient_target_weight?: number;
  patient_height?: number;
  patient_activity_level?: string;
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED';
  message?: string;
  created_at: string;
}

export default function PatientRequests() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showToast } = useToast();
  const [requests, setRequests] = useState<RequestWithDetails[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'pending' | 'accepted' | 'rejected'>('pending');
  const [confirmAction, setConfirmAction] = useState<{action: () => void, message: string} | null>(null);

  useEffect(() => {
    if (user?.id) {
      loadRequests();
    }
  }, [user]);

  const loadRequests = () => {
    if (!user?.id) return;

    try {
      setLoading(true);
      const nutritionist = NutritionistRepository.findByUserId(user.id);
      
      if (!nutritionist) {
        setLoading(false);
        return;
      }

      const allRequests = PatientRequestRepository.findByNutritionistId(nutritionist.id);
      
      const requestsWithDetails: RequestWithDetails[] = allRequests.map(req => {
        const patient = PatientRepository.findById(req.patient_id);
        const patientUser = patient ? UserRepository.findById(patient.user_id) : null;
        
        return {
          id: req.id,
          patient_id: req.patient_id,
          patient_name: patientUser?.name || 'Paciente',
          patient_email: patientUser?.email || '',
          patient_phone: patientUser?.phone,
          patient_age: patient?.age,
          patient_goal: patient?.goal,
          patient_gender: patient?.gender,
          patient_current_weight: patient?.current_weight,
          patient_target_weight: patient?.target_weight,
          patient_height: patient?.height,
          patient_activity_level: patient?.activity_level,
          status: req.status,
          message: req.message,
          created_at: req.created_at
        };
      });

      setRequests(requestsWithDetails);
      setLoading(false);
    } catch (error) {
      console.error('Erro ao carregar solicitações:', error);
      setLoading(false);
    }
  };

  const handleAccept = (requestId: string, patientName: string) => {
    setConfirmAction({
      action: () => executeAccept(requestId, patientName),
      message: `Deseja aceitar ${patientName} como seu paciente?`
    });
  };

  const executeAccept = (requestId: string, patientName: string) => {
    try {
      const success = PatientRequestRepository.acceptRequest(requestId);
      
      if (success) {
        // Buscar o request para pegar o patient_id e criar notificação
        const request = PatientRequestRepository.findById(requestId);
        if (request) {
          const patient = PatientRepository.findById(request.patient_id);
          if (patient) {
            NotificationRepository.create({
              user_id: patient.user_id,
              title: 'Solicitação Aceita! 🎉',
              message: `${user?.name} aceitou ser seu nutricionista. Agora você pode acessar seu plano alimentar!`,
              type: 'REQUEST_ACCEPTED',
              link: '/paciente/nutricionista',
              is_read: 0
            });
          }
        }

        showToast(`✅ ${patientName} foi aceito com sucesso! Redirecionando...`, 'success');
        setConfirmAction(null);
        
        // Redirecionar para lista de pacientes
        setTimeout(() => {
          navigate('/nutricionista/pacientes');
        }, 1500);
      } else {
        showToast('Erro ao aceitar solicitação', 'error');
        setConfirmAction(null);
      }
    } catch (error) {
      showToast('Erro ao aceitar solicitação', 'error');
      setConfirmAction(null);
    }
  };

  const handleReject = (requestId: string, patientName: string) => {
    setConfirmAction({
      action: () => executeReject(requestId),
      message: `Deseja rejeitar a solicitação de ${patientName}?`
    });
  };

  const executeReject = (requestId: string) => {
    try {
      const success = PatientRequestRepository.rejectRequest(requestId);
      
      if (success) {
        // Criar notificação para o paciente
        const request = PatientRequestRepository.findById(requestId);
        if (request) {
          const patient = PatientRepository.findById(request.patient_id);
          if (patient) {
            NotificationRepository.create({
              user_id: patient.user_id,
              title: 'Solicitação Não Aceita',
              message: `${user?.name} não pode aceitar sua solicitação no momento. Você pode tentar outro nutricionista.`,
              type: 'REQUEST_REJECTED',
              link: '/paciente/nutricionista',
              is_read: 0
            });
          }
        }

        showToast('Solicitação rejeitada', 'success');
        setConfirmAction(null);
        loadRequests();
      } else {
        showToast('Erro ao rejeitar solicitação', 'error');
        setConfirmAction(null);
      }
    } catch (error) {
      showToast('Erro ao rejeitar solicitação', 'error');
      setConfirmAction(null);
    }
  };

  const filteredRequests = requests.filter(req => {
    if (filter === 'all') return true;
    return req.status.toLowerCase() === filter;
  });

  if (loading) {
    return (
      <div className="patient-requests-page">
        <div className="container">
          <p>Carregando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="patient-requests-page">
      <div className="container">
        <div className="page-header">
          <div>
            <h1>Solicitações de Pacientes</h1>
            <p className="page-subtitle">Gerencie as solicitações de acompanhamento</p>
          </div>
          <Button variant="outline" onClick={() => navigate(-1)} icon={<ArrowLeft size={18} />}>
            Voltar
          </Button>
        </div>

        <div className="filters-bar card">
          <button 
            className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
            onClick={() => setFilter('pending')}
          >
            Pendentes ({requests.filter(r => r.status === 'PENDING').length})
          </button>
          <button 
            className={`filter-btn ${filter === 'accepted' ? 'active' : ''}`}
            onClick={() => setFilter('accepted')}
          >
            Aceitas ({requests.filter(r => r.status === 'ACCEPTED').length})
          </button>
          <button 
            className={`filter-btn ${filter === 'rejected' ? 'active' : ''}`}
            onClick={() => setFilter('rejected')}
          >
            Rejeitadas ({requests.filter(r => r.status === 'REJECTED').length})
          </button>
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            Todas ({requests.length})
          </button>
        </div>

        {filteredRequests.length === 0 ? (
          <EmptyState
            icon={<User size={60} />}
            title={filter === 'pending' ? 'Nenhuma solicitação pendente' : 'Nenhuma solicitação'}
            description={
              filter === 'pending' 
                ? 'Você não tem solicitações pendentes no momento.'
                : 'Não há solicitações com este status.'
            }
          />
        ) : (
          <div className="requests-list">
            {filteredRequests.map(request => (
              <div key={request.id} className={`request-card card ${request.status.toLowerCase()}`}>
                <div className="request-header">
                  <div className="patient-info">
                    <div className="patient-avatar">
                      {request.patient_name.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h3>{request.patient_name}</h3>
                      <span className={`status-badge ${request.status.toLowerCase()}`}>
                        {request.status === 'PENDING' && 'Pendente'}
                        {request.status === 'ACCEPTED' && 'Aceita'}
                        {request.status === 'REJECTED' && 'Rejeitada'}
                      </span>
                    </div>
                  </div>
                  <div className="request-date">
                    <Calendar size={16} />
                    <span>
                      {new Date(request.created_at).toLocaleDateString('pt-BR', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric'
                      })}
                    </span>
                  </div>
                </div>

                <div className="request-details">
                  <div className="details-grid">
                    <div className="detail-row">
                      <Mail size={16} />
                      <span>{request.patient_email}</span>
                    </div>
                    {request.patient_phone && (
                      <div className="detail-row">
                        <Phone size={16} />
                        <span>{request.patient_phone}</span>
                      </div>
                    )}
                    {request.patient_age && (
                      <div className="detail-row">
                        <User size={16} />
                        <span>{request.patient_age} anos</span>
                      </div>
                    )}
                    {request.patient_gender && (
                      <div className="detail-row">
                        <User size={16} />
                        <span>
                          {request.patient_gender === 'MALE' ? 'Masculino' : 
                           request.patient_gender === 'FEMALE' ? 'Feminino' : 'Outro'}
                        </span>
                      </div>
                    )}
                    {request.patient_current_weight && (
                      <div className="detail-row">
                        <Weight size={16} />
                        <span>Peso: {request.patient_current_weight} kg</span>
                      </div>
                    )}
                    {request.patient_target_weight && (
                      <div className="detail-row">
                        <Target size={16} />
                        <span>Meta: {request.patient_target_weight} kg</span>
                      </div>
                    )}
                    {request.patient_height && request.patient_height > 0 && (
                      <div className="detail-row">
                        <TrendingUp size={16} />
                        <span>Altura: {request.patient_height} cm</span>
                      </div>
                    )}
                    {request.patient_activity_level && (
                      <div className="detail-row">
                        <Calendar size={16} />
                        <span>
                          Atividade: {
                            request.patient_activity_level === 'SEDENTARY' ? 'Sedentário' :
                            request.patient_activity_level === 'LIGHT' ? 'Leve' :
                            request.patient_activity_level === 'MODERATE' ? 'Moderado' :
                            request.patient_activity_level === 'INTENSE' ? 'Intenso' :
                            request.patient_activity_level === 'VERY_INTENSE' ? 'Muito Intenso' :
                            request.patient_activity_level
                          }
                        </span>
                      </div>
                    )}
                  </div>
                  
                  {request.patient_goal && (
                    <div className="goal-section">
                      <strong>Objetivo:</strong>
                      <p>{request.patient_goal}</p>
                    </div>
                  )}
                  {request.message && (
                    <div className="message-section">
                      <strong>Mensagem:</strong>
                      <p>{request.message}</p>
                    </div>
                  )}
                </div>

                {request.status === 'PENDING' && (
                  <div className="request-actions">
                    <Button
                      variant="success"
                      icon={<CheckCircle size={18} />}
                      onClick={() => handleAccept(request.id, request.patient_name)}
                    >
                      Aceitar
                    </Button>
                    <Button
                      variant="danger"
                      icon={<XCircle size={18} />}
                      onClick={() => handleReject(request.id, request.patient_name)}
                    >
                      Rejeitar
                    </Button>
                  </div>
                )}

                {request.status === 'ACCEPTED' && (
                  <div className="accepted-message">
                    <CheckCircle size={18} />
                    <span>Você aceitou este paciente</span>
                  </div>
                )}

                {request.status === 'REJECTED' && (
                  <div className="rejected-message">
                    <XCircle size={18} />
                    <span>Você rejeitou esta solicitação</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {confirmAction && (
          <div className="confirm-modal-overlay">
            <div className="confirm-modal">
              <p>{confirmAction.message}</p>
              <div className="confirm-buttons">
                <Button onClick={() => confirmAction.action()}>Confirmar</Button>
                <Button variant="outline" onClick={() => setConfirmAction(null)}>Cancelar</Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
