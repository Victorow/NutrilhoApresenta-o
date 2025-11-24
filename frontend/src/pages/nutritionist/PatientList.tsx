import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Users, ArrowLeft, Home, Eye, Calendar, TrendingUp, Filter, Plus, X, Mail, Phone, Target, Weight, UserPlus } from 'lucide-react';
import Button from '../../components/Button';
import EmptyState from '../../components/EmptyState';
import { PatientRepository, UserRepository, NutritionistRepository, PatientRequestRepository } from '../../database';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../hooks/useToast';
import './PatientList.css';

interface Patient {
  id: string;
  name: string;
  email: string;
  avatar: string;
  age: number;
  status: 'active' | 'inactive';
  goal: string;
  currentWeight: number;
  targetWeight: number;
  lastConsultation: string;
  nextConsultation?: string;
  progress: number;
}

export default function PatientList() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showToast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [showModal, setShowModal] = useState(false);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [pendingRequestsCount, setPendingRequestsCount] = useState(0);
  const [newPatient, setNewPatient] = useState({
    name: '',
    email: '',
    phone: '',
    age: '',
    goal: 'Perder peso',
    currentWeight: '',
    targetWeight: '',
    observations: ''
  });

  // Carregar pacientes do banco
  useEffect(() => {
    if (user?.id) {
      loadPatients();
      loadPendingRequests();
    }
  }, [user]);

  const loadPatients = () => {
    try {
      // Primeiro buscar o nutricionista pelo user_id
      const nutritionist = NutritionistRepository.findByUserId(user!.id);
      if (!nutritionist) {
        console.error('Nutricionista não encontrado para o usuário:', user!.id);
        setPatients([]);
        return;
      }
      
      // Depois buscar os pacientes usando o nutritionist_id
      const dbPatients = PatientRepository.findByNutritionistId(nutritionist.id);
      console.log('Pacientes encontrados:', dbPatients.length, 'para nutricionista:', nutritionist.id);
      const mappedPatients: Patient[] = dbPatients.map(p => {
        const userData = UserRepository.findById(p.user_id);
        return {
          id: p.id,
          name: userData?.name || 'Sem nome',
          email: userData?.email || '',
          avatar: userData?.name.split(' ').map((n: string) => n[0]).join('').toUpperCase() || 'XX',
          age: p.age || 0,
          status: 'active' as const,
          goal: p.goal || 'Melhorar saúde',
          currentWeight: p.current_weight || 0,
          targetWeight: p.target_weight || 0,
          lastConsultation: new Date().toLocaleDateString('pt-BR'),
          progress: p.progress_percentage || 0
        };
      });
      setPatients(mappedPatients);
    } catch (error) {
      showToast('Erro ao carregar pacientes', 'error');
    }
  };

  const loadPendingRequests = () => {
    try {
      const nutritionist = NutritionistRepository.findByUserId(user!.id);
      if (nutritionist) {
        const requests = PatientRequestRepository.findByNutritionistId(nutritionist.id);
        const pendingCount = requests.filter(r => r.status === 'PENDING').length;
        setPendingRequestsCount(pendingCount);
      }
    } catch (error) {
      // Silenciar erro
    }
  };

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = 
      patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.goal.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = 
      statusFilter === 'all' || patient.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const activeCount = patients.filter(p => p.status === 'active').length;
  const inactiveCount = patients.filter(p => p.status === 'inactive').length;

  const handleSubmitPatient = (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // 1. Criar usuário
      const userId = UserRepository.create({
        name: newPatient.name,
        email: newPatient.email,
        password: '123456', // Senha padrão - paciente deve alterar
        role: 'PATIENT',
        status: 'APPROVED',
        phone: newPatient.phone,
        email_verified: 0
      });

      // 2. Criar perfil de paciente vinculado ao nutricionista
      PatientRepository.create({
        user_id: userId,
        nutritionist_id: user!.id,
        age: parseInt(newPatient.age) || 0,
        gender: 'OTHER',
        current_weight: parseFloat(newPatient.currentWeight) || 0,
        target_weight: parseFloat(newPatient.targetWeight) || 0,
        height: 0,
        goal: newPatient.goal,
        activity_level: 'MODERATE',
        progress_percentage: 0,
        observations: newPatient.observations
      });

      showToast('Paciente cadastrado com sucesso! Senha padrão: 123456', 'success');
      loadPatients(); // Recarregar lista
      setShowModal(false);
      setNewPatient({
        name: '',
        email: '',
        phone: '',
        age: '',
        goal: 'Perder peso',
        currentWeight: '',
        targetWeight: '',
        observations: ''
      });
    } catch (error) {
      showToast('Erro ao cadastrar paciente', 'error');
    }
  };

  return (
    <div className="patient-list-page">
      <div className="container">
        <div className="page-header">
          <div>
            <h1>Gerenciar Pacientes</h1>
            <p className="page-subtitle">Visualize e acompanhe todos os seus pacientes</p>
          </div>
          <div className="header-actions">
            <Button variant="primary" onClick={() => setShowModal(true)} icon={<Plus size={18} />}>
              Novo Paciente
            </Button>
            <Button 
              variant={pendingRequestsCount > 0 ? "secondary" : "outline"}
              onClick={() => navigate('/nutricionista/solicitacoes')} 
              icon={<UserPlus size={18} />}
            >
              Solicitações {pendingRequestsCount > 0 && `(${pendingRequestsCount})`}
            </Button>
            <Button variant="outline" onClick={() => navigate(-1)} icon={<ArrowLeft size={18} />}>
              Voltar
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="stats-cards">
          <div className="stat-card">
            <div className="stat-icon active">
              <Users size={24} />
            </div>
            <div className="stat-info">
              <span className="stat-label">Total de Pacientes</span>
              <span className="stat-value">{patients.length}</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon success">
              <TrendingUp size={24} />
            </div>
            <div className="stat-info">
              <span className="stat-label">Pacientes Ativos</span>
              <span className="stat-value">{activeCount}</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon warning">
              <Calendar size={24} />
            </div>
            <div className="stat-info">
              <span className="stat-label">Pacientes Inativos</span>
              <span className="stat-value">{inactiveCount}</span>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="search-filter-section">
          <div className="search-wrapper">
            <Search size={20} className="search-icon" />
            <input
              type="text"
              className="search-input"
              placeholder="Buscar por nome, email ou objetivo..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="filter-buttons">
            <button
              className={`filter-btn ${statusFilter === 'all' ? 'active' : ''}`}
              onClick={() => setStatusFilter('all')}
            >
              <Filter size={16} />
              Todos ({patients.length})
            </button>
            <button
              className={`filter-btn ${statusFilter === 'active' ? 'active' : ''}`}
              onClick={() => setStatusFilter('active')}
            >
              Ativos ({activeCount})
            </button>
            <button
              className={`filter-btn ${statusFilter === 'inactive' ? 'active' : ''}`}
              onClick={() => setStatusFilter('inactive')}
            >
              Inativos ({inactiveCount})
            </button>
          </div>
        </div>

        {/* Patients Table */}
        <div className="patients-table-container">
          <table className="patients-table">
            <thead>
              <tr>
                <th>Paciente</th>
                <th>Objetivo</th>
                <th>Peso Atual</th>
                <th>Meta</th>
                <th>Progresso</th>
                <th>Última Consulta</th>
                <th>Próxima Consulta</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.map(patient => (
                <tr key={patient.id} onClick={() => navigate(`/nutricionista/pacientes/${patient.id}`)}>
                  <td>
                    <div className="patient-cell">
                      <div className="patient-avatar">{patient.avatar}</div>
                      <div className="patient-info">
                        <span className="patient-name">{patient.name}</span>
                        <span className="patient-email">{patient.email}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="goal-badge">{patient.goal}</span>
                  </td>
                  <td>
                    <span className="weight-value">{patient.currentWeight} kg</span>
                  </td>
                  <td>
                    <span className="weight-value">{patient.targetWeight} kg</span>
                  </td>
                  <td>
                    <div className="progress-cell">
                      <div className="progress-bar">
                        <div 
                          className="progress-fill" 
                          style={{ width: `${patient.progress}%` }}
                        />
                      </div>
                      <span className="progress-text">{patient.progress}%</span>
                    </div>
                  </td>
                  <td>
                    <span className="date-value">{patient.lastConsultation}</span>
                  </td>
                  <td>
                    {patient.nextConsultation ? (
                      <span className="date-value next">{patient.nextConsultation}</span>
                    ) : (
                      <span className="no-date">-</span>
                    )}
                  </td>
                  <td>
                    <span className={`status-badge ${patient.status}`}>
                      {patient.status === 'active' ? 'Ativo' : 'Inativo'}
                    </span>
                  </td>
                  <td>
                    <Button 
                      variant="outline" 
                      icon={<Eye size={16} />}
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/nutricionista/pacientes/${patient.id}`);
                      }}
                    >
                      Ver Perfil
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredPatients.length === 0 && patients.length === 0 && (
          <EmptyState
            icon={<Users size={60} />}
            title="Nenhum paciente cadastrado"
            description="Comece adicionando seu primeiro paciente para acompanhar sua jornada nutricional."
            action={{
              label: "Cadastrar Primeiro Paciente",
              onClick: () => setShowModal(true)
            }}
          />
        )}

        {filteredPatients.length === 0 && patients.length > 0 && (
          <EmptyState
            icon={<Search size={60} />}
            title="Nenhum resultado encontrado"
            description="Tente ajustar sua busca ou filtros para encontrar os pacientes que procura."
          />
        )}
      </div>

      {/* Modal de Cadastro */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Cadastrar Novo Paciente</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmitPatient} className="patient-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Nome Completo *</label>
                  <input
                    type="text"
                    id="name"
                    value={newPatient.name}
                    onChange={(e) => setNewPatient({...newPatient, name: e.target.value})}
                    required
                    placeholder="Ex: Maria Silva"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="age">Idade *</label>
                  <input
                    type="number"
                    id="age"
                    value={newPatient.age}
                    onChange={(e) => setNewPatient({...newPatient, age: e.target.value})}
                    required
                    min="1"
                    max="120"
                    placeholder="Ex: 30"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">
                    <Mail size={16} /> E-mail *
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={newPatient.email}
                    onChange={(e) => setNewPatient({...newPatient, email: e.target.value})}
                    required
                    placeholder="exemplo@email.com"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">
                    <Phone size={16} /> Telefone *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={newPatient.phone}
                    onChange={(e) => setNewPatient({...newPatient, phone: e.target.value})}
                    required
                    placeholder="(00) 00000-0000"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="goal">
                  <Target size={16} /> Objetivo *
                </label>
                <select
                  id="goal"
                  value={newPatient.goal}
                  onChange={(e) => setNewPatient({...newPatient, goal: e.target.value})}
                  required
                >
                  <option value="Perder peso">Perder peso</option>
                  <option value="Ganhar peso">Ganhar peso</option>
                  <option value="Hipertrofia">Hipertrofia</option>
                  <option value="Definição">Definição</option>
                  <option value="Reeducação alimentar">Reeducação alimentar</option>
                  <option value="Saúde geral">Saúde geral</option>
                </select>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="currentWeight">
                    <Weight size={16} /> Peso Atual (kg) *
                  </label>
                  <input
                    type="number"
                    id="currentWeight"
                    value={newPatient.currentWeight}
                    onChange={(e) => setNewPatient({...newPatient, currentWeight: e.target.value})}
                    required
                    step="0.1"
                    min="1"
                    placeholder="Ex: 70.5"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="targetWeight">
                    <Target size={16} /> Peso Meta (kg) *
                  </label>
                  <input
                    type="number"
                    id="targetWeight"
                    value={newPatient.targetWeight}
                    onChange={(e) => setNewPatient({...newPatient, targetWeight: e.target.value})}
                    required
                    step="0.1"
                    min="1"
                    placeholder="Ex: 65.0"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="observations">Observações</label>
                <textarea
                  id="observations"
                  value={newPatient.observations}
                  onChange={(e) => setNewPatient({...newPatient, observations: e.target.value})}
                  rows={4}
                  placeholder="Adicione observações importantes sobre o paciente..."
                />
              </div>

              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={() => setShowModal(false)}>
                  Cancelar
                </button>
                <button type="submit" className="btn-submit">
                  <Plus size={18} />
                  Cadastrar Paciente
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
