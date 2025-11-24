import { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Calendar, Phone, Mail, MapPin, Target, Activity, TrendingDown, FileText, MessageCircle, Edit } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useNavigate, useParams } from 'react-router-dom';
// import { useAuth } from '../../contexts/AuthContext'; // Não usado neste componente
import { PatientRepository, UserRepository, ProgressRecordRepository, ConsultationRepository, MealPlanRepository } from '../../database';
import Button from '../../components/Button';
import './PatientManagement.css';

export default function PatientManagement() {
  const navigate = useNavigate();
  const params = useParams();
  // A rota usa :id, não :patientId, então precisamos pegar 'id'
  const patientId = params.id;
  // const { user } = useAuth(); // Não usado neste componente
  const [activeTab, setActiveTab] = useState<'overview' | 'progress' | 'plans' | 'consultations'>('overview');
  const [patient, setPatient] = useState<any>(null);
  const [weightData, setWeightData] = useState<any[]>([]);
  const [consultations, setConsultations] = useState<any[]>([]);
  const [mealPlans, setMealPlans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const isLoadingRef = useRef(false);
  const lastPatientIdRef = useRef<string | undefined>(undefined);

  // Debug: Log dos parâmetros recebidos
  console.log('PatientManagement: Parâmetros recebidos:', params);
  console.log('PatientManagement: id extraído:', params.id);
  console.log('PatientManagement: patientId:', patientId);
  console.log('PatientManagement: URL atual:', window.location.pathname);

  const loadPatientData = () => {
    if (!patientId) {
      console.warn('PatientManagement: patientId não fornecido');
      setLoading(false);
      isLoadingRef.current = false;
      return;
    }

    // Prevenir múltiplas chamadas simultâneas
    if (isLoadingRef.current) {
      console.warn('PatientManagement: Já está carregando, ignorando nova chamada');
      return;
    }
    
    try {
      isLoadingRef.current = true;
      setLoading(true);
      console.log('PatientManagement: Carregando dados do paciente:', patientId);
      
      // Carregar dados do paciente
      const patientData = PatientRepository.findById(patientId);
      if (!patientData) {
        console.error('PatientManagement: Paciente não encontrado:', patientId);
        isLoadingRef.current = false;
        setLoading(false);
        alert('Paciente não encontrado');
        navigate('/nutricionista/pacientes');
        return;
      }

      console.log('PatientManagement: Dados do paciente encontrados:', patientData);
      const userData = UserRepository.findById(patientData.user_id);
      if (!userData) {
        console.error('PatientManagement: Dados do usuário não encontrados para o paciente:', patientId);
        isLoadingRef.current = false;
        setLoading(false);
        return;
      }

      console.log('PatientManagement: Dados do usuário encontrados:', userData);

      const age = patientData.age || (userData.birth_date
        ? new Date().getFullYear() - new Date(userData.birth_date).getFullYear()
        : 0);

      const initials = userData.name.split(' ').map((n: string) => n[0]).join('').slice(0, 2).toUpperCase();

      // Processar data de criação
      let startDate = new Date().toISOString().split('T')[0];
      if (patientData.created_at) {
        try {
          const createdDate = new Date(patientData.created_at);
          if (!isNaN(createdDate.getTime())) {
            startDate = createdDate.toISOString().split('T')[0];
          }
        } catch (e) {
          console.warn('Erro ao processar data de criação:', e);
        }
      }

      // Buscar última consulta
      const consultationData = ConsultationRepository.findByPatientId(patientId);
      const sortedConsultations = consultationData
        .filter((c: any) => c.date)
        .sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime());
      
      const lastConsultation = sortedConsultations.length > 0 
        ? new Date(sortedConsultations[0].date).toLocaleDateString('pt-BR')
        : 'Nunca';

      // Buscar próxima consulta
      const upcomingConsultations = consultationData
        .filter((c: any) => {
          if (!c.date || c.status === 'CANCELLED') return false;
          const consultDate = new Date(c.date);
          consultDate.setHours(0, 0, 0, 0);
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          return consultDate >= today && c.status === 'SCHEDULED';
        })
        .sort((a: any, b: any) => new Date(a.date).getTime() - new Date(b.date).getTime());
      
      const nextConsultation = upcomingConsultations.length > 0
        ? new Date(upcomingConsultations[0].date).toLocaleDateString('pt-BR')
        : 'Não agendada';

      // Carregar registros de progresso ANTES de calcular pesos
      const progressRecords = ProgressRecordRepository.findByPatientId(patientId)
        .filter((r: any) => r.weight !== null && r.weight !== undefined)
        .sort((a: any, b: any) => new Date(a.date).getTime() - new Date(b.date).getTime());
      
      // Calcular peso inicial (primeiro registro ou current_weight do paciente)
      const initialWeight = progressRecords.length > 0 
        ? progressRecords[0].weight 
        : (patientData.current_weight || patientData.target_weight || 70);
      
      // Calcular peso atual (último registro ou current_weight do paciente)
      const currentWeightValue = progressRecords.length > 0
        ? progressRecords[progressRecords.length - 1].weight
        : (patientData.current_weight || 70);

      const formattedWeightData = progressRecords.map((record: any, index: number) => ({
        week: `Sem ${index + 1}`,
        weight: record.weight
      }));
      setWeightData(formattedWeightData.length > 0 ? formattedWeightData : [{ week: 'Sem 1', weight: patientData.current_weight || 70 }]);

      setPatient({
        name: userData.name,
        avatar: initials,
        email: userData.email,
        phone: userData.phone || '(--) --------- ',
        age,
        location: userData.city && userData.state ? `${userData.city}, ${userData.state}` : 'Não informado',
        goal: patientData.goal || 'Não definido',
        initialWeight: initialWeight,
        currentWeight: currentWeightValue,
        targetWeight: patientData.target_weight || currentWeightValue || 65,
        height: patientData.height || 170,
        startDate: startDate,
        lastConsultation: lastConsultation,
        nextConsultation: nextConsultation
      });

      // Formatar consultas
      let formattedConsultations: any[] = [];
      try {
        formattedConsultations = sortedConsultations.map((c: any) => {
          try {
            return {
              date: new Date(c.date).toLocaleDateString('pt-BR'),
              type: c.type || 'Consulta',
              notes: c.notes || 'Sem observações'
            };
          } catch (e) {
            console.warn('Erro ao formatar consulta:', e);
            return {
              date: 'Data inválida',
              type: c.type || 'Consulta',
              notes: c.notes || 'Sem observações'
            };
          }
        });
      } catch (e) {
        console.warn('Erro ao processar consultas:', e);
        formattedConsultations = [];
      }
      setConsultations(formattedConsultations);

      // Carregar planos alimentares
      let formattedPlans: any[] = [];
      try {
        const plans = MealPlanRepository.findByPatientId(patientId);
        formattedPlans = plans.map((p: any) => {
          try {
            return {
              name: p.name || 'Plano sem nome',
              calories: `${p.target_calories || 0} kcal`,
              period: p.start_date 
                ? `${new Date(p.start_date).toLocaleDateString('pt-BR')} - ${p.end_date ? new Date(p.end_date).toLocaleDateString('pt-BR') : 'Atual'}`
                : 'Período não definido',
              status: p.status === 'ACTIVE' ? 'Ativo' : 'Concluído'
            };
          } catch (e) {
            console.warn('Erro ao formatar plano:', e);
            return {
              name: p.name || 'Plano sem nome',
              calories: '0 kcal',
              period: 'Período não definido',
              status: 'Desconhecido'
            };
          }
        });
      } catch (e) {
        console.warn('Erro ao processar planos:', e);
        formattedPlans = [];
      }
      setMealPlans(formattedPlans);

      console.log('PatientManagement: Dados carregados com sucesso');
      isLoadingRef.current = false;
      setLoading(false);
    } catch (error: any) {
      console.error('PatientManagement: Erro ao carregar dados do paciente:', error);
      console.error('PatientManagement: Stack:', error?.stack);
      console.error('PatientManagement: Message:', error?.message);
      isLoadingRef.current = false;
      setLoading(false);
      const errorMessage = error instanceof Error ? error.message : String(error);
      alert('Erro ao carregar dados do paciente: ' + errorMessage);
    }
  };

  useEffect(() => {
    // Resetar estados quando patientId mudar
    if (patientId !== lastPatientIdRef.current) {
      setPatient(null);
      setWeightData([]);
      setConsultations([]);
      setMealPlans([]);
      setLoading(true);
      isLoadingRef.current = false;
      lastPatientIdRef.current = patientId;
    }

    if (patientId && !isLoadingRef.current) {
      loadPatientData();
    } else if (!patientId) {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [patientId]);

  if (loading || !patient) {
    return (
      <div className="patient-management-page">
        <div className="container" style={{ padding: '40px', textAlign: 'center' }}>
          <p>Carregando dados do paciente...</p>
          <div style={{ fontSize: '14px', color: '#64748B', marginTop: '10px', textAlign: 'left', maxWidth: '600px', margin: '10px auto' }}>
            <p><strong>Debug Info:</strong></p>
            <p>URL: {window.location.pathname}</p>
            <p>Params: {JSON.stringify(params, null, 2)}</p>
            <p>patientId: {patientId || 'NÃO DEFINIDO'}</p>
            <p>Loading: {loading ? 'true' : 'false'}</p>
            <p>Patient: {patient ? 'Definido' : 'null'}</p>
            <p>isLoadingRef: {isLoadingRef.current ? 'true' : 'false'}</p>
          </div>
          {!patientId && (
            <div style={{ marginTop: '20px', padding: '20px', background: '#FEF3C7', borderRadius: '8px' }}>
              <p style={{ color: '#92400E' }}>⚠️ Erro: ID do paciente não foi encontrado na URL.</p>
              <p style={{ color: '#92400E', fontSize: '12px' }}>Verifique se a rota está correta: /nutricionista/pacientes/:id</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  const imc = patient.height && patient.height > 0 
    ? (patient.currentWeight / Math.pow(patient.height / 100, 2)).toFixed(1)
    : '0';
  
  // Calcular peso perdido (se objetivo é perder peso) ou ganho (se objetivo é ganhar peso)
  const weightLost = patient.initialWeight - patient.currentWeight; // Positivo = perdeu peso, Negativo = ganhou peso
  const weightToGo = Math.abs(patient.currentWeight - patient.targetWeight);
  const weightDiff = Math.abs(patient.initialWeight - patient.targetWeight);
  
  // Calcular progresso: quanto do caminho total já foi percorrido
  let progressPercent = '0';
  if (weightDiff > 0) {
    // Se o objetivo é perder peso (initial > target)
    if (patient.initialWeight > patient.targetWeight) {
      progressPercent = weightLost > 0 
        ? Math.min(100, Math.max(0, ((weightLost / weightDiff) * 100))).toFixed(0)
        : '0';
    } 
    // Se o objetivo é ganhar peso (initial < target)
    else if (patient.initialWeight < patient.targetWeight) {
      const weightGained = patient.currentWeight - patient.initialWeight;
      progressPercent = weightGained > 0
        ? Math.min(100, Math.max(0, ((weightGained / weightDiff) * 100))).toFixed(0)
        : '0';
    }
  }

  return (
    <div className="patient-management-page">
      <div className="container">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft size={20} />
          Voltar
        </button>

        <div className="patient-header">
          <div className="patient-header-info">
            <div className="patient-avatar-large">{patient.avatar}</div>
            <div>
              <h1>{patient.name}</h1>
              <div className="patient-meta">
                <span><Mail size={16} /> {patient.email}</span>
                <span><Phone size={16} /> {patient.phone}</span>
                <span><MapPin size={16} /> {patient.location}</span>
              </div>
            </div>
          </div>
          <div className="patient-header-actions">
            <Button variant="outline" icon={<MessageCircle size={18} />}>
              Enviar Mensagem
            </Button>
            <Button variant="primary" icon={<Edit size={18} />}>
              Editar Plano
            </Button>
          </div>
        </div>

        <div className="tabs">
          <button 
            className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            Visão Geral
          </button>
          <button 
            className={`tab ${activeTab === 'progress' ? 'active' : ''}`}
            onClick={() => setActiveTab('progress')}
          >
            Progresso
          </button>
          <button 
            className={`tab ${activeTab === 'plans' ? 'active' : ''}`}
            onClick={() => setActiveTab('plans')}
          >
            Planos Alimentares
          </button>
          <button 
            className={`tab ${activeTab === 'consultations' ? 'active' : ''}`}
            onClick={() => setActiveTab('consultations')}
          >
            Consultas
          </button>
        </div>

        {activeTab === 'overview' && (
          <div className="tab-content">
            <div className="stats-row">
              <div className="stat-card card">
                <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #8B5CF6, #6BB6D6)' }}>
                  <Activity size={24} />
                </div>
                <div>
                  <p className="stat-label">Peso Atual</p>
                  <p className="stat-value">{patient.currentWeight} kg</p>
                </div>
              </div>

              <div className="stat-card card">
                <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #7ED957, #6BB6D6)' }}>
                  <TrendingDown size={24} />
                </div>
                <div>
                  <p className="stat-label">Peso Perdido</p>
                  <p className="stat-value">-{weightLost.toFixed(1)} kg</p>
                </div>
              </div>

              <div className="stat-card card">
                <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #6BB6D6, #8B5CF6)' }}>
                  <Target size={24} />
                </div>
                <div>
                  <p className="stat-label">Meta Restante</p>
                  <p className="stat-value">{weightToGo.toFixed(1)} kg</p>
                </div>
              </div>

              <div className="stat-card card">
                <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #FFB84D, #FF8A4D)' }}>
                  <Activity size={24} />
                </div>
                <div>
                  <p className="stat-label">Progresso</p>
                  <p className="stat-value">{progressPercent}%</p>
                </div>
              </div>
            </div>

            <div className="info-section card">
              <h2>Informações do Paciente</h2>
              <div className="info-grid">
                <div className="info-item">
                  <span className="info-label">Idade</span>
                  <span className="info-value">{patient.age} anos</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Altura</span>
                  <span className="info-value">{patient.height} cm</span>
                </div>
                <div className="info-item">
                  <span className="info-label">IMC</span>
                  <span className="info-value">{imc}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Objetivo</span>
                  <span className="info-value">{patient.goal}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Início do Acompanhamento</span>
                  <span className="info-value">{new Date(patient.startDate).toLocaleDateString('pt-BR')}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Última Consulta</span>
                  <span className="info-value">{patient.lastConsultation !== 'Nunca' ? patient.lastConsultation : 'Nunca'}</span>
                </div>
              </div>
            </div>

            {patient.nextConsultation !== 'Não agendada' && (
              <div className="next-consultation card">
                <Calendar size={24} />
                <div>
                  <h3>Próxima Consulta</h3>
                  <p>{patient.nextConsultation} às 14:00</p>
                </div>
                <Button variant="outline">Reagendar</Button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'progress' && (
          <div className="tab-content">
            <div className="chart-card card">
              <h2>Evolução de Peso</h2>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={weightData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="week" />
                  <YAxis domain={[65, 80]} />
                  <Tooltip />
                  <Line type="monotone" dataKey="weight" stroke="#8B5CF6" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="progress-summary card">
              <h2>Resumo do Progresso</h2>
              <div className="progress-bars">
                <div className="progress-item">
                  <div className="progress-header">
                    <span>Progresso da Meta</span>
                    <span className="progress-percent">{progressPercent}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${progressPercent}%`, background: 'linear-gradient(90deg, #7ED957, #6BB6D6)' }} />
                  </div>
                </div>
                <div className="progress-item">
                  <div className="progress-header">
                    <span>Adesão ao Plano</span>
                    <span className="progress-percent">87%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: '87%', background: 'linear-gradient(90deg, #8B5CF6, #6BB6D6)' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'plans' && (
          <div className="tab-content">
            <div className="plans-list">
              {mealPlans.map((plan, idx) => (
                <div key={idx} className="plan-card card">
                  <div className="plan-header">
                    <div>
                      <h3>{plan.name}</h3>
                      <p className="plan-period">{plan.period}</p>
                    </div>
                    <span className={`plan-status ${plan.status === 'Ativo' ? 'active' : 'completed'}`}>
                      {plan.status}
                    </span>
                  </div>
                  <p className="plan-calories">{plan.calories}</p>
                  <Button variant="outline" icon={<FileText size={16} />}>
                    Ver Detalhes
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'consultations' && (
          <div className="tab-content">
            <div className="consultations-list">
              {consultations.map((consultation, idx) => (
                <div key={idx} className="consultation-card card">
                  <div className="consultation-date">
                    <Calendar size={20} />
                    <span>{consultation.date}</span>
                  </div>
                  <h3>{consultation.type}</h3>
                  <p>{consultation.notes}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
