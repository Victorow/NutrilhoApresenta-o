import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Users, ArrowLeft, Home, Eye, Calendar, TrendingUp, Filter, Plus, X, Mail, Phone, Target, Weight } from 'lucide-react';
import Button from '../../components/Button';
import EmptyState from '../../components/EmptyState';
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
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [showModal, setShowModal] = useState(false);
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

  const patients: Patient[] = [
    {
      id: '1',
      name: 'Maria Oliveira',
      email: 'maria.oliveira@email.com',
      avatar: 'MO',
      age: 32,
      status: 'active',
      goal: 'Perder peso',
      currentWeight: 73.2,
      targetWeight: 68.0,
      lastConsultation: '20/11/2025',
      nextConsultation: '04/12/2025',
      progress: 65
    },
    {
      id: '2',
      name: 'João Silva',
      email: 'joao.silva@email.com',
      avatar: 'JS',
      age: 28,
      status: 'active',
      goal: 'Ganhar massa muscular',
      currentWeight: 75.5,
      targetWeight: 82.0,
      lastConsultation: '18/11/2025',
      nextConsultation: '02/12/2025',
      progress: 45
    },
    {
      id: '3',
      name: 'Ana Costa',
      email: 'ana.costa@email.com',
      avatar: 'AC',
      age: 45,
      status: 'active',
      goal: 'Controle de diabetes',
      currentWeight: 68.0,
      targetWeight: 65.0,
      lastConsultation: '22/11/2025',
      nextConsultation: '06/12/2025',
      progress: 80
    },
    {
      id: '4',
      name: 'Pedro Mendes',
      email: 'pedro.mendes@email.com',
      avatar: 'PM',
      age: 35,
      status: 'active',
      goal: 'Perder peso',
      currentWeight: 92.8,
      targetWeight: 85.0,
      lastConsultation: '15/11/2025',
      nextConsultation: '29/11/2025',
      progress: 35
    },
    {
      id: '5',
      name: 'Carla Souza',
      email: 'carla.souza@email.com',
      avatar: 'CS',
      age: 29,
      status: 'active',
      goal: 'Reeducação alimentar',
      currentWeight: 62.5,
      targetWeight: 60.0,
      lastConsultation: '21/11/2025',
      nextConsultation: '05/12/2025',
      progress: 55
    },
    {
      id: '6',
      name: 'Lucas Ferreira',
      email: 'lucas.ferreira@email.com',
      avatar: 'LF',
      age: 41,
      status: 'inactive',
      goal: 'Perder peso',
      currentWeight: 88.0,
      targetWeight: 78.0,
      lastConsultation: '05/10/2025',
      progress: 20
    },
    {
      id: '7',
      name: 'Juliana Santos',
      email: 'juliana.santos@email.com',
      avatar: 'JS',
      age: 26,
      status: 'active',
      goal: 'Ganhar peso',
      currentWeight: 52.0,
      targetWeight: 58.0,
      lastConsultation: '19/11/2025',
      nextConsultation: '03/12/2025',
      progress: 40
    },
    {
      id: '8',
      name: 'Roberto Lima',
      email: 'roberto.lima@email.com',
      avatar: 'RL',
      age: 38,
      status: 'active',
      goal: 'Hipertrofia',
      currentWeight: 78.5,
      targetWeight: 85.0,
      lastConsultation: '17/11/2025',
      nextConsultation: '01/12/2025',
      progress: 50
    }
  ];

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
    console.log('Novo paciente:', newPatient);
    alert('Paciente cadastrado com sucesso!');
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
            <Button variant="outline" onClick={() => navigate(-1)} icon={<ArrowLeft size={18} />}>
              Voltar
            </Button>
            <Button variant="outline" onClick={() => navigate('/home')} icon={<Home size={18} />}>
              Home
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
