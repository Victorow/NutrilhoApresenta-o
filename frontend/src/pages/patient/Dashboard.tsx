import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Calendar, TrendingUp, Apple, Coffee, Utensils, Moon, Scale, Plus, Ruler, ArrowLeft, Clock } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import Header from '../../components/Header'
import Button from '../../components/Button'
import { useAuth } from '../../contexts/AuthContext'
import { PatientRepository, ProgressRecordRepository, MealPlanRepository, MealRepository, MealFoodRepository } from '../../database'
import { useToast } from '../../hooks/useToast'
import './Dashboard.css'

export default function PatientDashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [weight, setWeight] = useState('')
  const [measurements, setMeasurements] = useState({
    waist: '',
    hip: '',
    arm: ''
  })
  const [weightData, setWeightData] = useState<any[]>([])
  const [todayMeals, setTodayMeals] = useState<any[]>([])
  const [_loading, setLoading] = useState(true)
  const [currentWeight, setCurrentWeight] = useState<number | null>(null)
  const [targetWeight, setTargetWeight] = useState<number | null>(null)
  const [_weightDiff, setWeightDiff] = useState<number>(0) // Peso perdido (não usado atualmente mas mantido para uso futuro)
  const [lastMeasurement, setLastMeasurement] = useState<any>(null)

  useEffect(() => {
    if (user?.id) {
      loadDashboardData()
    }
  }, [user])

  const getMealIcon = (mealType: string) => {
    const icons: Record<string, any> = {
      'BREAKFAST': Coffee,
      'MORNING_SNACK': Apple,
      'LUNCH': Utensils,
      'AFTERNOON_SNACK': Apple,
      'DINNER': Moon,
      'SUPPER': Moon
    }
    return icons[mealType] || Utensils
  }

  const loadDashboardData = () => {
    try {
      setLoading(true)
      const patient = PatientRepository.findByUserId(user!.id)
      if (patient) {
        // Definir peso alvo e atual
        setTargetWeight(patient.target_weight || null)
        setCurrentWeight(patient.current_weight || null)
        
        // Carregar dados de progresso
        const records = ProgressRecordRepository.findByPatientId(patient.id)
          .filter(r => r.weight !== null && r.weight !== undefined)
          .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
        
        const chartData = records.slice(-10).map(r => ({
          date: new Date(r.date).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' }),
          weight: r.weight || 0
        }))
        setWeightData(chartData)

        // Calcular diferença de peso (peso perdido = peso inicial - peso atual)
        if (records.length > 0) {
          const firstWeight = records[0].weight
          const latestWeight = records[records.length - 1].weight
          if (latestWeight && firstWeight) {
            // Peso perdido: se o primeiro peso > último, significa que perdeu peso (valor positivo)
            // Se primeiro peso < último, significa que ganhou peso (valor negativo)
            setWeightDiff(firstWeight - latestWeight)
            setCurrentWeight(latestWeight)
          }
        } else if (patient.current_weight) {
          // Se não há registros, usar o current_weight como peso atual
          setCurrentWeight(patient.current_weight)
          setWeightDiff(0)
        }

        // Carregar plano alimentar ativo
        const mealPlans = MealPlanRepository.findByPatientId(patient.id)
        const activePlan = mealPlans.find(p => p.status === 'ACTIVE')
        
        if (activePlan) {
          const meals = MealRepository.findByMealPlanId(activePlan.id)
          const today = new Date().getDay() // 0 = domingo, 1 = segunda, etc
          const todaysMeals = meals
            .filter(m => m.day_of_week === null || m.day_of_week === today)
            .map(meal => {
              const foods = MealFoodRepository.findByMealId(meal.id)
              return {
                icon: getMealIcon(meal.meal_type || 'MEAL'),
                name: meal.name || 'Refeição',
                time: meal.time || '',
                items: foods.map((f: any) => f.food_name || 'Alimento').slice(0, 3),
                calories: meal.total_calories || 0,
                completed: false
              }
            })
          setTodayMeals(todaysMeals)
        } else {
          setTodayMeals([])
        }

        // Carregar última medição com medidas corporais
        const recordsWithMeasures = records.filter(r => r.waist || r.hip || r.arm)
        if (recordsWithMeasures.length > 0) {
          const latest = recordsWithMeasures[recordsWithMeasures.length - 1]
          setLastMeasurement(latest)
        }

      }
      setLoading(false)
    } catch (error) {
      showToast('Erro ao carregar dashboard', 'error')
      setLoading(false)
    }
  }

  const handleWeightSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const patient = PatientRepository.findByUserId(user!.id)
      if (patient) {
        ProgressRecordRepository.create({
          patient_id: patient.id,
          date: new Date().toISOString().split('T')[0],
          weight: parseFloat(weight)
        });
        showToast('Peso registrado com sucesso!', 'success');
        loadDashboardData();
        setWeight('');
      }
    } catch (error) {
      showToast('Erro ao salvar peso', 'error')
    }
  }

  const handleMeasurementsSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const patient = PatientRepository.findByUserId(user!.id)
      if (patient) {
        const waistValue = measurements.waist ? parseFloat(measurements.waist) : undefined;
        const hipValue = measurements.hip ? parseFloat(measurements.hip) : undefined;
        const armValue = measurements.arm ? parseFloat(measurements.arm) : undefined;
        
        ProgressRecordRepository.create({
          patient_id: patient.id,
          date: new Date().toISOString().split('T')[0],
          waist: waistValue,
          hip: hipValue,
          arm: armValue
        });
        showToast('Medidas registradas com sucesso!', 'success');
        setMeasurements({ waist: '', hip: '', arm: '' });
      }
    } catch (error) {
      showToast('Erro ao salvar medidas', 'error')
    }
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
                <span>{new Date().toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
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
                        {meal.items.map((item: string, i: number) => (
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
                  <span className="value">{currentWeight ? `${currentWeight.toFixed(1)} kg` : '--'}</span>
                </div>
                <div className="weight-stat">
                  <span className="label">Meta</span>
                  <span className="value">{targetWeight ? `${targetWeight.toFixed(1)} kg` : '--'}</span>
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
                  <span className="value">
                    {lastMeasurement?.date 
                      ? new Date(lastMeasurement.date).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })
                      : '--'}
                  </span>
                </div>
                <div className="weight-stat">
                  <span className="label">Cintura</span>
                  <span className="value">{lastMeasurement?.waist ? `${lastMeasurement.waist} cm` : '--'}</span>
                </div>
                <div className="weight-stat">
                  <span className="label">Quadril</span>
                  <span className="value">{lastMeasurement?.hip ? `${lastMeasurement.hip} cm` : '--'}</span>
                </div>
              </div>
            </div>

            {/* Próxima Consulta */}
            <div className="dashboard-card next-consultation-card">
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
              <Link to="/paciente/nutricionista">
                <Button variant="outline" fullWidth>Ver Detalhes</Button>
              </Link>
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
