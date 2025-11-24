import { useState } from 'react';
import { ArrowLeft, Calendar, Phone, Mail, MapPin, Target, Activity, TrendingDown, FileText, MessageCircle, Edit } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/Button';
import './PatientManagement.css';

export default function PatientManagement() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'overview' | 'progress' | 'plans' | 'consultations'>('overview');

  const patient = {
    name: 'Maria Oliveira',
    avatar: 'MO',
    email: 'maria.oliveira@email.com',
    phone: '(11) 98765-4321',
    age: 32,
    location: 'São Paulo, SP',
    goal: 'Perder peso',
    initialWeight: 78.5,
    currentWeight: 73.2,
    targetWeight: 68.0,
    height: 165,
    startDate: '2024-08-15',
    lastConsultation: '2024-11-20',
    nextConsultation: '2024-12-04'
  };

  const weightData = [
    { week: 'Sem 1', weight: 78.5 },
    { week: 'Sem 2', weight: 77.8 },
    { week: 'Sem 3', weight: 77.2 },
    { week: 'Sem 4', weight: 76.5 },
    { week: 'Sem 6', weight: 75.8 },
    { week: 'Sem 8', weight: 75.0 },
    { week: 'Sem 10', weight: 74.2 },
    { week: 'Sem 12', weight: 73.2 }
  ];

  const consultations = [
    { date: '2024-11-20', type: 'Consulta de Retorno', notes: 'Paciente seguindo bem o plano. Peso estável.' },
    { date: '2024-10-20', type: 'Ajuste de Plano', notes: 'Aumentada ingestão de proteínas. Novo treino.' },
    { date: '2024-09-15', type: 'Consulta de Retorno', notes: 'Excelente evolução. Mantém motivação alta.' },
    { date: '2024-08-15', type: 'Primeira Consulta', notes: 'Avaliação inicial completa. Exames solicitados.' }
  ];

  const mealPlans = [
    { name: 'Plano Inicial - Emagrecimento', calories: '1600 kcal', period: '15/08 - 15/09', status: 'Concluído' },
    { name: 'Plano Ajustado - Fase 2', calories: '1700 kcal', period: '16/09 - 20/10', status: 'Concluído' },
    { name: 'Plano Atual - Manutenção', calories: '1800 kcal', period: '21/10 - Atual', status: 'Ativo' }
  ];

  const imc = (patient.currentWeight / Math.pow(patient.height / 100, 2)).toFixed(1);
  const weightLost = patient.initialWeight - patient.currentWeight;
  const weightToGo = patient.currentWeight - patient.targetWeight;
  const progressPercent = ((weightLost / (patient.initialWeight - patient.targetWeight)) * 100).toFixed(0);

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
                  <span className="info-value">{new Date(patient.lastConsultation).toLocaleDateString('pt-BR')}</span>
                </div>
              </div>
            </div>

            <div className="next-consultation card">
              <Calendar size={24} />
              <div>
                <h3>Próxima Consulta</h3>
                <p>{new Date(patient.nextConsultation).toLocaleDateString('pt-BR', { 
                  day: '2-digit', 
                  month: 'long', 
                  year: 'numeric' 
                })} às 14:00</p>
              </div>
              <Button variant="outline">Reagendar</Button>
            </div>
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
                    <span>{new Date(consultation.date).toLocaleDateString('pt-BR')}</span>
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
