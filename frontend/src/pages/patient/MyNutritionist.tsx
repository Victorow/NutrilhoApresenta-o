import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageCircle, Phone, Calendar, Award, Star, MapPin, Clock, ArrowLeft } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { PatientRepository, NutritionistRepository, UserRepository, ConsultationRepository, NotificationRepository, PatientRequestRepository } from '../../database';
import Button from '../../components/Button';
import { useToast } from '../../hooks/useToast';
import './MyNutritionist.css';

export default function MyNutritionist() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showToast } = useToast();
  const [nutritionist, setNutritionist] = useState<any>(null);
  const [consultations, setConsultations] = useState<any[]>([]);
  const [hasNutritionist, setHasNutritionist] = useState<boolean>(false);
  const [availableNutritionists, setAvailableNutritionists] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [requestingId, setRequestingId] = useState<string | null>(null);

  useEffect(() => {
    if (user?.id) {
      loadNutritionistData();
    }
  }, [user]);

  const loadNutritionistData = () => {
    if (!user?.id) return;

    try {
      setLoading(true);
      const patientData = PatientRepository.findByUserId(user.id);
      
      if (!patientData?.nutritionist_id) {
        // Carregar lista de nutricionistas disponíveis
        setHasNutritionist(false);
        loadAvailableNutritionists();
        setLoading(false);
        return;
      }

      setHasNutritionist(true);
      const nutritionistData = NutritionistRepository.findById(patientData.nutritionist_id);
      if (!nutritionistData) return;
      const userData = UserRepository.findById(nutritionistData.user_id);

      if (userData && nutritionistData) {
        setNutritionist({
          id: nutritionistData.id,
          name: userData.name,
          crn: nutritionistData.crn || '--',
          specialties: nutritionistData.specialty ? [nutritionistData.specialty] : [],
          location: '--',
          experience: nutritionistData.years_experience ? `${nutritionistData.years_experience} anos` : '--',
          rating: 4.9,
          reviews: 127,
          bio: nutritionistData.bio || 'Nutricionista especializado',
          consultation_price: nutritionistData.consultation_price
        });
      }

      const consultationsData = ConsultationRepository.findByPatientId(patientData.id);
      const formattedConsultations = consultationsData
        .sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .map((c: any) => ({
          id: c.id,
          date: c.date,
          time: c.time || '00:00',
          status: c.status === 'SCHEDULED' ? 'Agendada' : c.status === 'COMPLETED' ? 'Realizada' : 'Cancelada',
          type: c.type || 'Consulta'
        }));
      setConsultations(formattedConsultations);
      setLoading(false);

    } catch (error) {
      showToast('Erro ao carregar nutricionista', 'error');
      setLoading(false);
    }
  };

  const loadAvailableNutritionists = () => {
    try {
      const allNutritionists = NutritionistRepository.findAll();
      const formatted = allNutritionists
        .filter((n: any) => n.accepts_new_patients)
        .map((n: any) => {
          const userData = UserRepository.findById(n.user_id);
          return {
            id: n.id,
            name: userData?.name || 'Nutricionista',
            crn: n.crn || '--',
            specialty: n.specialty || 'Nutrição',
            bio: n.bio || 'Nutricionista especializado',
            experience: n.years_experience ? `${n.years_experience} anos` : '--',
            price: n.consultation_price || 0,
            accepts_new: n.accepts_new_patients
          };
        });
      setAvailableNutritionists(formatted);
    } catch (error) {
      showToast('Erro ao carregar nutricionistas', 'error');
    }
  };

  const handleRequestNutritionist = async (nutritionistId: string) => {
    if (!user?.id) {
      showToast('Erro: usuário não identificado', 'error');
      return;
    }

    if (requestingId) {
      return; // Evitar múltiplos cliques
    }

    setRequestingId(nutritionistId);

    try {
      const patientData = PatientRepository.findByUserId(user.id);
      if (!patientData) {
        showToast('Erro: dados do paciente não encontrados', 'error');
        setRequestingId(null);
        return;
      }

      // Verificar se já existe uma solicitação pendente
      const existingRequests = PatientRequestRepository.findByPatientId(patientData.id);
      const hasPending = existingRequests.some(r => 
        r.nutritionist_id === nutritionistId && r.status === 'PENDING'
      );

      if (hasPending) {
        showToast('Você já tem uma solicitação pendente para este nutricionista', 'warning');
        setRequestingId(null);
        return;
      }

      const nutritionistData = NutritionistRepository.findById(nutritionistId);
      if (!nutritionistData) {
        showToast('Erro: nutricionista não encontrado', 'error');
        setRequestingId(null);
        return;
      }

      const nutritionistUser = UserRepository.findById(nutritionistData.user_id);
      if (!nutritionistUser) {
        showToast('Erro: dados do nutricionista não encontrados', 'error');
        setRequestingId(null);
        return;
      }

      // Criar solicitação
      const requestId = PatientRequestRepository.create({
        patient_id: patientData.id,
        nutritionist_id: nutritionistId,
        status: 'PENDING',
        message: `${user.name} deseja iniciar acompanhamento nutricional.`
      });

      if (!requestId) {
        showToast('Erro ao criar solicitação', 'error');
        setRequestingId(null);
        return;
      }

      // Criar notificação para o nutricionista
      NotificationRepository.create({
        user_id: nutritionistData.user_id,
        title: 'Nova Solicitação de Paciente',
        message: `${user.name} deseja que você seja seu nutricionista.`,
        type: 'PATIENT_REQUEST',
        link: '/nutricionista/solicitacoes',
        is_read: 0
      });

      showToast(`Solicitação enviada para ${nutritionistUser.name}! Aguarde a aprovação.`, 'success');
      
      // Recarregar dados para refletir mudanças
      setTimeout(() => {
        setRequestingId(null);
        loadNutritionistData();
      }, 500);
      
    } catch (error) {
      showToast('Erro ao enviar solicitação. Tente novamente.', 'error');
      setRequestingId(null);
    }
  };

  if (loading) {
    return <div className="my-nutritionist-page"><div className="container"><p>Carregando...</p></div></div>;
  }

  // Se não tem nutricionista, mostrar lista
  if (!hasNutritionist) {
    return (
      <div className="my-nutritionist-page">
        <div className="container">
          <div className="page-header">
            <h1>Escolha seu Nutricionista</h1>
            <Button variant="outline" onClick={() => navigate(-1)} icon={<ArrowLeft size={18} />}>
              Voltar
            </Button>
          </div>

          <div className="no-nutritionist-banner card">
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>👨‍⚕️</div>
            <h2>Você ainda não tem um nutricionista</h2>
            <p>Escolha um nutricionista da lista abaixo e envie uma solicitação para iniciar seu acompanhamento.</p>
          </div>

          <div className="nutritionists-grid">
            {availableNutritionists.map((nutri) => (
              <div key={nutri.id} className="nutritionist-card card">
                <div className="nutritionist-avatar-large">
                  {nutri.name.substring(0, 2).toUpperCase()}
                </div>
                <h3>{nutri.name}</h3>
                <p className="crn-badge">{nutri.crn}</p>
                <div className="nutritionist-details">
                  <div className="detail-item">
                    <Award size={16} />
                    <span>{nutri.specialty}</span>
                  </div>
                  <div className="detail-item">
                    <Clock size={16} />
                    <span>{nutri.experience}</span>
                  </div>
                  {nutri.price > 0 && (
                    <div className="detail-item">
                      <span>💰</span>
                      <span>R$ {nutri.price.toFixed(2)}</span>
                    </div>
                  )}
                </div>
                <p className="bio-preview">{nutri.bio.substring(0, 100)}...</p>
                <Button 
                  variant="primary" 
                  fullWidth
                  onClick={() => handleRequestNutritionist(nutri.id)}
                  disabled={requestingId === nutri.id}
                >
                  {requestingId === nutri.id ? 'Enviando...' : 'Solicitar Acompanhamento'}
                </Button>
              </div>
            ))}
          </div>

          {availableNutritionists.length === 0 && (
            <div className="card" style={{ padding: '40px', textAlign: 'center' }}>
              <p>Nenhum nutricionista disponível no momento.</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="my-nutritionist-page">
      <div className="container">
        <div className="page-header">
          <h1>Meu Nutricionista</h1>
          <Button variant="outline" onClick={() => navigate(-1)} icon={<ArrowLeft size={18} />}>
            Voltar
          </Button>
        </div>
        <div className="nutritionist-header card">
          <div className="nutritionist-profile">
            <div className="nutritionist-avatar">AC</div>
            <div className="nutritionist-info">
              <h1>{nutritionist.name}</h1>
              <p className="crn-badge">{nutritionist.crn}</p>
              <div className="nutritionist-meta">
                <div className="meta-item">
                  <MapPin size={16} />
                  <span>{nutritionist.location}</span>
                </div>
                <div className="meta-item">
                  <Award size={16} />
                  <span>{nutritionist.experience}</span>
                </div>
                <div className="meta-item rating">
                  <Star size={16} fill="currentColor" />
                  <span>{nutritionist.rating} ({nutritionist.reviews} avaliações)</span>
                </div>
              </div>
            </div>
          </div>
          <div className="header-actions">
            <Button variant="primary" icon={<MessageCircle size={18} />}>
              Enviar Mensagem
            </Button>
            <Button variant="outline" icon={<Phone size={18} />}>
              Ligar
            </Button>
          </div>
        </div>

        <div className="content-grid">
          <div className="left-column">
            <div className="about-card card">
              <h2>Sobre</h2>
              <p>{nutritionist.bio}</p>
            </div>

            <div className="specialties-card card">
              <h2>Especialidades</h2>
              <div className="specialties-list">
                {nutritionist.specialties.map((spec: string, index: number) => (
                  <div key={index} className="specialty-badge">
                    {spec}
                  </div>
                ))}
              </div>
            </div>

            <div className="stats-card card">
              <h2>Estatísticas do Acompanhamento</h2>
              <div className="stats-grid">
                <div className="stat-item">
                  <span className="stat-number">4</span>
                  <span className="stat-label">Consultas Realizadas</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">3</span>
                  <span className="stat-label">Planos Criados</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">8</span>
                  <span className="stat-label">Semanas Juntos</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">-4.5kg</span>
                  <span className="stat-label">Progresso</span>
                </div>
              </div>
            </div>
          </div>

          <div className="right-column">
            <div className="consultations-card card">
              <div className="card-header">
                <div>
                  <h2>Histórico de Consultas</h2>
                  <p className="card-subtitle">Suas consultas com a nutricionista</p>
                </div>
                <Button variant="primary" icon={<Calendar size={18} />}>
                  Agendar
                </Button>
              </div>

              <div className="consultations-list">
                {consultations.map(consultation => (
                  <div key={consultation.id} className="consultation-item">
                    <div className="consultation-icon">
                      <Calendar size={20} />
                    </div>
                    <div className="consultation-info">
                      <h3>{consultation.type}</h3>
                      <div className="consultation-meta">
                        <span className="consultation-date">
                          {new Date(consultation.date).toLocaleDateString('pt-BR', {
                            day: '2-digit',
                            month: 'long',
                            year: 'numeric'
                          })}
                        </span>
                        <span className="consultation-time">
                          <Clock size={14} />
                          {consultation.time}
                        </span>
                      </div>
                    </div>
                    <span className={`status-badge ${consultation.status.toLowerCase()}`}>
                      {consultation.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="next-consultation-card card">
              <h3>Próxima Consulta</h3>
              <div className="next-consultation-info">
                <div className="date-circle">
                  <span className="day">25</span>
                  <span className="month">NOV</span>
                </div>
                <div className="consultation-details">
                  <h4>Consulta de Acompanhamento</h4>
                  <p><Clock size={16} /> 14:00 - 15:00</p>
                  <p>Videoconferência</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
