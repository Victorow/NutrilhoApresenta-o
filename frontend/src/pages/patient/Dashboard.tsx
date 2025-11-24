import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Calendar, TrendingUp, Apple, Coffee, Utensils, Moon, Scale, Plus, Ruler, ArrowLeft } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import Header from '../../components/Header'
import Button from '../../components/Button'
import { useAuth } from '../../contexts/AuthContext'
import './Dashboard.css'

export default function PatientDashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [weight, setWeight] = useState('')
  const [measurements, setMeasurements] = useState({
    waist: '',
    hip: '',
    arm: ''
  })

  const weightData = [
    { date: '01/11', weight: 75 },
    { date: '05/11', weight: 74.5 },
    { date: '10/11', weight: 74 },
    { date: '15/11', weight: 73.5 },
    { date: '20/11', weight: 73 },
    { date: '23/11', weight: 72.5 },
  ]

  const todayMeals = [
    {
      icon: Coffee,
      name: 'Café da Manhã',
      time: '07:00 - 09:00',
      items: ['Pão integral', 'Ovo mexido', 'Frutas'],
      calories: 350,
      completed: true
    },
    {
      icon: Apple,
      name: 'Lanche da Manhã',
      time: '10:00 - 11:00',
      items: ['Iogurte natural', 'Granola'],
      calories: 150,
      completed: true
    },
    {
      icon: Utensils,
      name: 'Almoço',
      time: '12:00 - 14:00',
      items: ['Arroz integral', 'Frango grelhado', 'Salada'],
      calories: 550,
      completed: false
    },
    {
      icon: Moon,
      name: 'Jantar',
      time: '19:00 - 21:00',
      items: ['Sopa de legumes', 'Pão integral'],
      calories: 400,
      completed: false
    },
  ]

  const handleWeightSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Novo peso:', weight)
    setWeight('')
  }

  const handleMeasurementsSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Novas medidas:', measurements)
    setMeasurements({ waist: '', hip: '', arm: '' })
  }

  return (
    <>
      <Header />
      <div className="dashboard-container">
        <div className="container">
          <div className="dashboard-header">
            <div>
              <h1>Olá, {user?.name?.split(' ')[0]}! 👋</h1>
              <p>Bem-vindo ao seu painel de acompanhamento</p>
            </div>
            <div className="dashboard-actions">
              <Button variant="outline" onClick={() => navigate(-1)} icon={<ArrowLeft size={18} />}>
                Voltar
              </Button>
              <div className="dashboard-date">
                <Calendar size={20} />
                <span>23 de novembro de 2025</span>
              </div>
            </div>
          </div>

          <div className="dashboard-grid">
            {/* Plano Alimentar de Hoje */}
            <div className="dashboard-card card-full">
              <div className="card-header">
                <h2>Meu Plano Alimentar de Hoje</h2>
                <Link to="/paciente/plano-alimentar">
                  <Button variant="ghost" size="sm">Ver Semana Completa</Button>
                </Link>
              </div>
              <div className="meals-grid">
                {todayMeals.map((meal, index) => {
                  const Icon = meal.icon
                  return (
                    <div key={index} className={`meal-card ${meal.completed ? 'completed' : ''}`}>
                      <div className="meal-header">
                        <div className="meal-icon">
                          <Icon size={24} />
                        </div>
                        <div>
                          <h4>{meal.name}</h4>
                          <span className="meal-time">{meal.time}</span>
                        </div>
                        {meal.completed && (
                          <span className="meal-check">✓</span>
                        )}
                      </div>
                      <ul className="meal-items">
                        {meal.items.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                      <div className="meal-calories">
                        <span>{meal.calories} kcal</span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Registro Rápido de Peso */}
            <div className="dashboard-card">
              <div className="card-header">
                <Scale size={20} />
                <h3>Registro Rápido de Peso</h3>
              </div>
              <form onSubmit={handleWeightSubmit} className="weight-form">
                <div className="weight-input-group">
                  <input
                    type="number"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    placeholder="72.5"
                    step="0.1"
                    required
                  />
                  <span>kg</span>
                </div>
                <Button type="submit" fullWidth icon={<Plus size={18} />}>
                  Registrar
                </Button>
              </form>
              <div className="weight-info">
                <div className="weight-stat">
                  <span className="label">Peso Atual</span>
                  <span className="value">72.5 kg</span>
                </div>
                <div className="weight-stat">
                  <span className="label">Meta</span>
                  <span className="value">70 kg</span>
                </div>
                <div className="weight-stat success">
                  <TrendingUp size={18} />
                  <span className="value">-2.5 kg</span>
                </div>
              </div>
            </div>

            {/* Registro Rápido de Medidas */}
            <div className="dashboard-card">
              <div className="card-header">
                <Ruler size={20} />
                <h3>Registro Rápido de Medidas</h3>
              </div>
              <form onSubmit={handleMeasurementsSubmit} className="measurements-form">
                <div className="measurements-inputs">
                  <div className="measurement-input-group">
                    <label>Cintura</label>
                    <div className="weight-input-group">
                      <input
                        type="number"
                        value={measurements.waist}
                        onChange={(e) => setMeasurements({...measurements, waist: e.target.value})}
                        placeholder="80"
                        step="0.1"
                      />
                      <span>cm</span>
                    </div>
                  </div>
                  <div className="measurement-input-group">
                    <label>Quadril</label>
                    <div className="weight-input-group">
                      <input
                        type="number"
                        value={measurements.hip}
                        onChange={(e) => setMeasurements({...measurements, hip: e.target.value})}
                        placeholder="95"
                        step="0.1"
                      />
                      <span>cm</span>
                    </div>
                  </div>
                  <div className="measurement-input-group">
                    <label>Braço</label>
                    <div className="weight-input-group">
                      <input
                        type="number"
                        value={measurements.arm}
                        onChange={(e) => setMeasurements({...measurements, arm: e.target.value})}
                        placeholder="30"
                        step="0.1"
                      />
                      <span>cm</span>
                    </div>
                  </div>
                </div>
                <Button type="submit" fullWidth icon={<Plus size={18} />}>
                  Registrar Medidas
                </Button>
              </form>
              <div className="weight-info">
                <div className="weight-stat">
                  <span className="label">Última Medição</span>
                  <span className="value">20/11</span>
                </div>
                <div className="weight-stat">
                  <span className="label">Cintura</span>
                  <span className="value">82 cm</span>
                </div>
                <div className="weight-stat">
                  <span className="label">Quadril</span>
                  <span className="value">97 cm</span>
                </div>
              </div>
            </div>

            {/* Próxima Consulta */}
            <div className="dashboard-card">
              <div className="card-header">
                <Calendar size={20} />
                <h3>Próxima Consulta</h3>
              </div>
              <div className="consultation-card">
                <div className="consultation-date">
                  <div className="date-circle">
                    <span className="day">28</span>
                    <span className="month">NOV</span>
                  </div>
                  <div className="date-info">
                    <h4>Consulta de Acompanhamento</h4>
                    <p>Terça-feira, 10:00</p>
                  </div>
                </div>
                <div className="nutritionist-info">
                  <img 
                    src="https://ui-avatars.com/api/?name=Dra+Maria&background=9B7EBD&color=fff"
                    alt="Nutricionista"
                  />
                  <div>
                    <strong>Dra. Maria Santos</strong>
                    <span>CRN: 12345/SP</span>
                  </div>
                </div>
                <Link to="/paciente/nutricionista">
                  <Button variant="outline" fullWidth>Ver Detalhes</Button>
                </Link>
              </div>
            </div>

            {/* Gráfico de Evolução */}
            <div className="dashboard-card card-full">
              <div className="card-header">
                <TrendingUp size={20} />
                <h3>Evolução do Peso</h3>
              </div>
              <div className="chart-container">
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={weightData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis 
                      dataKey="date" 
                      stroke="#64748B"
                      style={{ fontSize: '0.875rem' }}
                    />
                    <YAxis 
                      stroke="#64748B"
                      style={{ fontSize: '0.875rem' }}
                      domain={[70, 76]}
                    />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: 'white',
                        border: '1px solid #E2E8F0',
                        borderRadius: '8px'
                      }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="weight" 
                      stroke="#9B7EBD" 
                      strokeWidth={3}
                      dot={{ fill: '#9B7EBD', r: 5 }}
                      activeDot={{ r: 7 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <Link to="/paciente/progresso">
                <Button variant="outline" fullWidth>Ver Histórico Completo</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
