import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Download, TrendingUp, Users, Award, Activity, Home } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Button from '../../components/Button';
import './Reports.css';

export default function Reports() {
  const navigate = useNavigate();
  const [period, setPeriod] = useState<'week' | 'month' | 'year'>('month');

  const patientProgressData = [
    { month: 'Jan', patients: 12, success: 10 },
    { month: 'Fev', patients: 15, success: 13 },
    { month: 'Mar', patients: 18, success: 16 },
    { month: 'Abr', patients: 22, success: 19 },
    { month: 'Mai', patients: 25, success: 22 },
    { month: 'Jun', patients: 28, success: 24 }
  ];

  const consultationData = [
    { day: 'Seg', count: 8 },
    { day: 'Ter', count: 12 },
    { day: 'Qua', count: 10 },
    { day: 'Qui', count: 15 },
    { day: 'Sex', count: 14 },
    { day: 'Sáb', count: 6 }
  ];

  const goalDistribution = [
    { name: 'Perder Peso', value: 45, color: '#8B5CF6' },
    { name: 'Ganhar Massa', value: 25, color: '#7ED957' },
    { name: 'Manter Peso', value: 20, color: '#6BB6D6' },
    { name: 'Melhorar Saúde', value: 10, color: '#FFB84D' }
  ];

  const stats = [
    { icon: Users, label: 'Total de Pacientes', value: '47', change: '+12%', color: '#8B5CF6' },
    { icon: Activity, label: 'Consultas Realizadas', value: '156', change: '+8%', color: '#7ED957' },
    { icon: Award, label: 'Taxa de Sucesso', value: '87%', change: '+3%', color: '#6BB6D6' },
    { icon: TrendingUp, label: 'Receita Mensal', value: 'R$ 28.1k', change: '+15%', color: '#FFB84D' }
  ];

  return (
    <div className="reports-page">
      <div className="container">
        <div className="page-header">
          <div>
            <h1>Relatórios e Estatísticas</h1>
            <p className="page-subtitle">Análise detalhada do seu trabalho e resultados</p>
          </div>
          <div className="header-actions">
            <Button variant="outline" icon={<Home size={18} />} onClick={() => navigate('/home')}>
              Home
            </Button>
            <div className="period-selector">
              <button 
                className={period === 'week' ? 'active' : ''} 
                onClick={() => setPeriod('week')}
              >
                Semana
              </button>
              <button 
                className={period === 'month' ? 'active' : ''} 
                onClick={() => setPeriod('month')}
              >
                Mês
              </button>
              <button 
                className={period === 'year' ? 'active' : ''} 
                onClick={() => setPeriod('year')}
              >
                Ano
              </button>
            </div>
            <Button variant="primary" icon={<Download size={18} />}>
              Exportar PDF
            </Button>
          </div>
        </div>

        <div className="stats-grid">
          {stats.map((stat, idx) => (
            <div key={idx} className="stat-card card">
              <div className="stat-icon" style={{ background: `linear-gradient(135deg, ${stat.color}, ${stat.color}dd)` }}>
                <stat.icon size={24} />
              </div>
              <div className="stat-content">
                <p className="stat-label">{stat.label}</p>
                <p className="stat-value">{stat.value}</p>
                <span className="stat-change positive">{stat.change} este mês</span>
              </div>
            </div>
          ))}
        </div>

        <div className="charts-grid">
          <div className="chart-card card">
            <div className="chart-header">
              <h2>Evolução de Pacientes</h2>
              <span className="chart-subtitle">Novos pacientes vs. Sucessos</span>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={patientProgressData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="patients" stroke="#8B5CF6" strokeWidth={3} name="Novos Pacientes" />
                <Line type="monotone" dataKey="success" stroke="#7ED957" strokeWidth={3} name="Com Sucesso" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-card card">
            <div className="chart-header">
              <h2>Distribuição de Objetivos</h2>
              <span className="chart-subtitle">Metas dos pacientes ativos</span>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={goalDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {goalDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-card card full-width">
            <div className="chart-header">
              <h2>Consultas por Dia da Semana</h2>
              <span className="chart-subtitle">Volume de atendimentos</span>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={consultationData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="url(#colorBar)" radius={[8, 8, 0, 0]} />
                <defs>
                  <linearGradient id="colorBar" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8B5CF6" />
                    <stop offset="100%" stopColor="#6BB6D6" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="insights-section">
          <div className="insight-card card">
            <div className="insight-icon" style={{ background: 'linear-gradient(135deg, #7ED957, #6BB6D6)' }}>
              <TrendingUp size={24} />
            </div>
            <div>
              <h3>Melhor Dia de Atendimento</h3>
              <p>Quinta-feira tem a maior taxa de consultas realizadas com 15 atendimentos em média.</p>
            </div>
          </div>

          <div className="insight-card card">
            <div className="insight-icon" style={{ background: 'linear-gradient(135deg, #8B5CF6, #6BB6D6)' }}>
              <Award size={24} />
            </div>
            <div>
              <h3>Taxa de Sucesso Elevada</h3>
              <p>87% dos seus pacientes estão atingindo suas metas. Continue o ótimo trabalho!</p>
            </div>
          </div>

          <div className="insight-card card">
            <div className="insight-icon" style={{ background: 'linear-gradient(135deg, #FFB84D, #FF8A4D)' }}>
              <Users size={24} />
            </div>
            <div>
              <h3>Crescimento Constante</h3>
              <p>Você ganhou 12 novos pacientes este mês, um aumento de 34% comparado ao mês anterior.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
