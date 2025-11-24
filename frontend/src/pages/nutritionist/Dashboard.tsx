import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Users, TrendingUp, AlertCircle, Eye, Search, Plus, ArrowLeft } from 'lucide-react'
import Header from '../../components/Header'
import Button from '../../components/Button'
import EmptyState from '../../components/EmptyState'
import './NutritionistDashboard.css'

interface Patient {
  id: string
  name: string
  avatar: string
  goal: string
  lastConsultation: string
  status: 'ok' | 'novo' | 'alerta'
  statusText: string
}

export default function NutritionistDashboard() {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')

  const patients: Patient[] = [
    {
      id: '1',
      name: 'Maria Silva',
      avatar: 'M',
      goal: 'Perda de peso',
      lastConsultation: '14/11/2025',
      status: 'novo',
      statusText: '➜ Novo peso registrado'
    },
    {
      id: '2',
      name: 'João Santos',
      avatar: 'J',
      goal: 'Ganho de massa muscular',
      lastConsultation: '19/10/2025',
      status: 'alerta',
      statusText: '⚠ Sem acompanhamento há 31 dias'
    },
    {
      id: '3',
      name: 'Ana Oliveira',
      avatar: 'A',
      goal: 'Manutenção',
      lastConsultation: '17/11/2025',
      status: 'novo',
      statusText: '➜ Novo peso registrado'
    },
    {
      id: '4',
      name: 'Pedro Costa',
      avatar: 'P',
      goal: 'Reeducação alimentar',
      lastConsultation: '09/11/2025',
      status: 'ok',
      statusText: 'Em dia'
    },
    {
      id: '5',
      name: 'Carla Ferreira',
      avatar: 'C',
      goal: 'Perda de peso',
      lastConsultation: '14/09/2025',
      status: 'alerta',
      statusText: '⚠ Sem acompanhamento há 66 dias'
    },
    {
      id: '6',
      name: 'Lucas Almeida',
      avatar: 'L',
      goal: 'Ganho de massa muscular',
      lastConsultation: '15/11/2025',
      status: 'novo',
      statusText: '➜ Novo peso registrado'
    },
  ]

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const stats = {
    total: patients.length,
    novosRegistros: patients.filter(p => p.status === 'novo').length,
    requeremAtencao: patients.filter(p => p.status === 'alerta').length
  }

  return (
    <>
      <Header />
      <div className="dashboard-container nutritionist-dashboard">
        <div className="container">
          <div className="dashboard-header">
            <div>
              <h1>Painel do Profissional</h1>
              <p>Gerencie seus pacientes e acompanhe o progresso de cada um.</p>
            </div>
            <div className="dashboard-actions">
              <Button variant="outline" onClick={() => navigate(-1)} icon={<ArrowLeft size={18} />}>
                Voltar
              </Button>
              <Link to="/nutricionista/criar-plano">
                <Button icon={<Plus size={18} />}>Criar Plano Alimentar</Button>
              </Link>
            </div>
          </div>

          {/* Tabs */}
          <div className="dashboard-tabs">
            <button className="tab active">Meus Pacientes</button>
            <Link to="/nutricionista/criar-plano">
              <button className="tab">Criar Plano Alimentar</button>
            </Link>
          </div>

          {/* Stats Cards */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon" style={{ background: '#EDE9FE' }}>
                <Users size={24} color="#9B7EBD" />
              </div>
              <div className="stat-content">
                <span className="stat-label">Total de Pacientes</span>
                <span className="stat-value">{stats.total}</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon" style={{ background: '#D1FAE5' }}>
                <TrendingUp size={24} color="#7DD4BC" />
              </div>
              <div className="stat-content">
                <span className="stat-label">Novos Pesos</span>
                <span className="stat-value">{stats.novosRegistros}</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon" style={{ background: '#FFE4E6' }}>
                <AlertCircle size={24} color="#FF9B9B" />
              </div>
              <div className="stat-content">
                <span className="stat-label">Requerem Atenção</span>
                <span className="stat-value">{stats.requeremAtencao}</span>
              </div>
            </div>
          </div>

          {/* Patients Table */}
          <div className="patients-section">
            <div className="section-header">
              <h2>Meus Pacientes</h2>
              <div className="search-box">
                <Search size={20} />
                <input
                  type="text"
                  placeholder="Buscar paciente..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div className="patients-table-container">
              <table className="patients-table">
                <thead>
                  <tr>
                    <th>Nome</th>
                    <th>Objetivo</th>
                    <th>Última Consulta</th>
                    <th>Status</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPatients.map((patient) => (
                    <tr key={patient.id}>
                      <td>
                        <div className="patient-info">
                          <div className="patient-avatar" style={{
                            background: patient.status === 'alerta' ? '#FF9B9B' :
                              patient.status === 'novo' ? '#7DD4BC' : '#9B7EBD'
                          }}>
                            {patient.avatar}
                          </div>
                          <span>{patient.name}</span>
                        </div>
                      </td>
                      <td>{patient.goal}</td>
                      <td>
                        <span className="date-text">📅 {patient.lastConsultation}</span>
                      </td>
                      <td>
                        <span className={`status-badge status-${patient.status}`}>
                          {patient.statusText}
                        </span>
                      </td>
                      <td>
                        <Link to={`/nutricionista/pacientes/${patient.id}`}>
                          <Button variant="ghost" size="sm" icon={<Eye size={16} />}>
                            Ver Detalhes
                          </Button>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredPatients.length === 0 && patients.length === 0 && (
                <EmptyState
                  icon={<Users size={60} />}
                  title="Nenhum paciente cadastrado"
                  description="Comece adicionando pacientes para acompanhar sua jornada nutricional."
                  action={{
                    label: "Gerenciar Pacientes",
                    onClick: () => navigate('/nutricionista/pacientes')
                  }}
                />
              )}

              {filteredPatients.length === 0 && patients.length > 0 && (
                <EmptyState
                  icon={<Search size={60} />}
                  title="Nenhum paciente encontrado"
                  description="Tente ajustar sua busca para encontrar o paciente que procura."
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
