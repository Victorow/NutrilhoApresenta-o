import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Users, TrendingUp, AlertCircle, Eye, Search, Plus, ArrowLeft } from 'lucide-react'
import Header from '../../components/Header'
import Button from '../../components/Button'
import EmptyState from '../../components/EmptyState'
import { useAuth } from '../../contexts/AuthContext'
import { PatientRepository, UserRepository, MealPlanRepository, ConsultationRepository, NutritionistRepository } from '../../database'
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
  const { user } = useAuth()
  const [searchTerm, setSearchTerm] = useState('')
  const [patients, setPatients] = useState<Patient[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user?.id) {
      loadDashboardData()
    }
  }, [user])

  const loadDashboardData = () => {
    try {
      setLoading(true)
      // Primeiro buscar o nutricionista pelo user_id
      const nutritionist = NutritionistRepository.findByUserId(user!.id)
      console.log('Buscando nutricionista para user_id:', user!.id)
      console.log('Nutricionista encontrado:', nutritionist)
      
      if (!nutritionist) {
        console.error('❌ Nutricionista não encontrado para o usuário:', user!.id)
        console.log('Todos os nutricionistas:', NutritionistRepository.findAll())
        setPatients([])
        setLoading(false)
        return
      }
      
      // Depois buscar os pacientes usando o nutritionist_id
      console.log('Buscando pacientes para nutritionist_id:', nutritionist.id)
      const dbPatients = PatientRepository.findByNutritionistId(nutritionist.id)
      console.log('✅ Pacientes encontrados:', dbPatients.length, 'para nutricionista:', nutritionist.id)
      
      // Verificar todos os pacientes no banco para debug
      const allPatients = PatientRepository.findAll()
      console.log('Total de pacientes no banco:', allPatients.length)
      console.log('Pacientes com nutritionist_id:', allPatients.filter(p => p.nutritionist_id))
      
      const mappedPatients: Patient[] = dbPatients.map(p => {
        const userData = UserRepository.findById(p.user_id)
        const consultations = ConsultationRepository.findByPatientId(p.id)
        const lastConsult = consultations[0]
        const daysSinceConsult = lastConsult 
          ? Math.floor((Date.now() - new Date(lastConsult.date).getTime()) / (1000 * 60 * 60 * 24))
          : 999
        
        return {
          id: p.id,
          name: userData?.name || 'Sem nome',
          avatar: userData?.name?.charAt(0).toUpperCase() || 'P',
          goal: p.goal || 'Sem objetivo',
          lastConsultation: lastConsult ? new Date(lastConsult.date).toLocaleDateString('pt-BR') : 'Nunca',
          status: daysSinceConsult > 30 ? 'alerta' : daysSinceConsult < 7 ? 'novo' : 'ok',
          statusText: daysSinceConsult > 30 
            ? `⚠ Sem acompanhamento há ${daysSinceConsult} dias`
            : daysSinceConsult < 7 
            ? '➜ Novo peso registrado'
            : 'Em dia'
        }
      })
      setPatients(mappedPatients)
      setLoading(false)
    } catch (error) {
      // Erro ao carregar dashboard - silenciar
      setLoading(false)
    }
  }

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
