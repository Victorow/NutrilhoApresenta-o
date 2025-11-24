import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Scale, Ruler, TrendingUp, Calendar, Plus, History, ArrowLeft, Trash2 } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import EmptyState from '../../components/EmptyState';
import Button from '../../components/Button';
import Input from '../../components/Input';
import { useAuth } from '../../contexts/AuthContext';
import { PatientRepository, ProgressRecordRepository } from '../../database';
import { useToast } from '../../hooks/useToast';
import './ProgressTracking.css';

interface ProgressRecord {
  id: string;
  date: string;
  weight: number;
  waist?: number;
  hip?: number;
  arm?: number;
  notes?: string;
}

export default function ProgressTracking() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showToast } = useToast();
  const [showForm, setShowForm] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<{id: string} | null>(null);
  const [formData, setFormData] = useState({
    weight: '',
    waist: '',
    hip: '',
    arm: '',
    notes: '',
  });
  const [records, setRecords] = useState<ProgressRecord[]>([]);
  const [_loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.id) {
      loadRecords()
    }
  }, [user])

  const loadRecords = () => {
    try {
      setLoading(true)
      const patient = PatientRepository.findByUserId(user!.id)
      if (patient) {
        const dbRecords = ProgressRecordRepository.findByPatientId(patient.id)
        const mappedRecords: ProgressRecord[] = dbRecords.map(r => ({
          id: r.id,
          date: r.date,
          weight: r.weight || 0,
          waist: r.waist || undefined,
          hip: r.hip || undefined,
          arm: r.arm || undefined,
          notes: r.notes || undefined
        }))
        setRecords(mappedRecords)
      }
      setLoading(false)
    } catch (error) {
      showToast('Erro ao carregar registros', 'error')
      setLoading(false)
    }
  }

  const chartData = records.map(r => ({
    date: new Date(r.date).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' }),
    peso: r.weight,
  }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const patient = PatientRepository.findByUserId(user!.id);
      if (patient) {
        const weightValue = formData.weight ? parseFloat(formData.weight) : undefined;
        const waistValue = formData.waist ? parseFloat(formData.waist) : undefined;
        const hipValue = formData.hip ? parseFloat(formData.hip) : undefined;
        const armValue = formData.arm ? parseFloat(formData.arm) : undefined;
        
        ProgressRecordRepository.create({
          patient_id: patient.id,
          date: new Date().toISOString().split('T')[0],
          weight: weightValue,
          waist: waistValue,
          hip: hipValue,
          arm: armValue,
          notes: formData.notes || undefined
        });
        loadRecords();
        setShowForm(false);
        setFormData({ weight: '', waist: '', hip: '', arm: '', notes: '' });
        showToast('Registro salvo com sucesso!', 'success');
      }
    } catch (error) {
      showToast('Erro ao salvar registro', 'error');
    }
  };

  const handleDelete = (id: string) => {
    setConfirmDelete({ id });
  };

  const executeDelete = (id: string) => {
    try {
      ProgressRecordRepository.delete(id);
      loadRecords();
      showToast('Registro deletado com sucesso', 'success');
      setConfirmDelete(null);
    } catch (error) {
      showToast('Erro ao deletar registro', 'error');
      setConfirmDelete(null);
    }
  };

  const latestRecord = records[records.length - 1];
  const firstRecord = records[0];
  const weightDiff = latestRecord && firstRecord ? latestRecord.weight - firstRecord.weight : 0;

  return (
    <div className="progress-page">
      <div className="container">
        <div className="page-header">
          <div>
            <h1>Registro de Progresso</h1>
            <p className="page-subtitle">Acompanhe sua evolução e conquiste seus objetivos</p>
          </div>
          <div className="page-header-actions">
            <Button variant="outline" onClick={() => navigate(-1)} icon={<ArrowLeft size={18} />}>
              Voltar
            </Button>
            <Button variant="primary" icon={<Plus size={20} />} onClick={() => setShowForm(!showForm)}>
              Novo Registro
            </Button>
          </div>
        </div>

        {showForm && (
          <div className="card form-card">
            <h2>Novo Registro de Progresso</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <Input
                  label="Peso (kg) *"
                  type="number"
                  step="0.1"
                  value={formData.weight}
                  onChange={(e) => setFormData({...formData, weight: e.target.value})}
                  icon={<Scale size={20} />}
                  required
                />
                <Input
                  label="Cintura (cm)"
                  type="number"
                  step="0.1"
                  value={formData.waist}
                  onChange={(e) => setFormData({...formData, waist: e.target.value})}
                  icon={<Ruler size={20} />}
                />
                <Input
                  label="Quadril (cm)"
                  type="number"
                  step="0.1"
                  value={formData.hip}
                  onChange={(e) => setFormData({...formData, hip: e.target.value})}
                  icon={<Ruler size={20} />}
                />
                <Input
                  label="Braço (cm)"
                  type="number"
                  step="0.1"
                  value={formData.arm}
                  onChange={(e) => setFormData({...formData, arm: e.target.value})}
                  icon={<Ruler size={20} />}
                />
              </div>
              <div className="form-group">
                <label>Observações</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({...formData, notes: e.target.value})}
                  placeholder="Como você está se sentindo? Alguma mudança notável?"
                  rows={3}
                />
              </div>
              <div className="form-actions">
                <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                  Cancelar
                </Button>
                <Button type="submit" variant="primary">
                  Salvar Registro
                </Button>
              </div>
            </form>
          </div>
        )}

        {records.length > 0 && (
          <>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon weight">
                  <Scale size={24} />
                </div>
                <div className="stat-info">
                  <span className="stat-label">Peso Atual</span>
                  <span className="stat-value">{latestRecord?.weight || 0} kg</span>
                  <span className={`stat-change ${weightDiff < 0 ? 'positive' : 'negative'}`}>
                    {weightDiff > 0 ? '+' : ''}{weightDiff.toFixed(1)} kg
                  </span>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon waist">
                  <Ruler size={24} />
                </div>
                <div className="stat-info">
                  <span className="stat-label">Cintura</span>
                  <span className="stat-value">{latestRecord?.waist || '-'} cm</span>
                  {latestRecord?.waist && firstRecord?.waist && (
                    <span className="stat-change positive">
                      -{(firstRecord.waist - latestRecord.waist).toFixed(1)} cm
                    </span>
                  )}
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon hip">
                  <Ruler size={24} />
                </div>
                <div className="stat-info">
                  <span className="stat-label">Quadril</span>
                  <span className="stat-value">{latestRecord?.hip || '-'} cm</span>
                  {latestRecord?.hip && firstRecord?.hip && (
                    <span className="stat-change positive">
                      -{(firstRecord.hip - latestRecord.hip).toFixed(1)} cm
                    </span>
                  )}
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon progress">
                  <TrendingUp size={24} />
                </div>
                <div className="stat-info">
                  <span className="stat-label">Progresso</span>
                  <span className="stat-value">{Math.abs(weightDiff).toFixed(1)} kg</span>
                  <span className="stat-change positive">Em {records.length} semanas</span>
                </div>
              </div>
            </div>

            <div className="card chart-card">
          <div className="chart-header">
            <div>
              <h2>Evolução do Peso</h2>
              <p>Últimas {records.length} semanas</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="date" stroke="#64748B" />
              <YAxis stroke="#64748B" domain={['dataMin - 1', 'dataMax + 1']} />
              <Tooltip />
              <Line 
                type="monotone" 
                dataKey="peso" 
                stroke="#8B5CF6" 
                strokeWidth={3}
                dot={{ fill: '#8B5CF6', r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
            </div>
          </>
        )}

        <div className="card history-card">
          <div className="history-header">
            <div className="history-title">
              <History size={24} />
              <h2>Histórico de Registros</h2>
            </div>
          </div>

          <div className="history-table">
            <table>
              <thead>
                <tr>
                  <th><Calendar size={16} /> Data</th>
                  <th>Peso (kg)</th>
                  <th>Cintura (cm)</th>
                  <th>Quadril (cm)</th>
                  <th>Braço (cm)</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {records.slice().reverse().map(record => (
                  <tr key={record.id}>
                    <td className="date-cell">
                      {new Date(record.date).toLocaleDateString('pt-BR')}
                    </td>
                    <td><strong>{record.weight}</strong></td>
                    <td>{record.waist || '-'}</td>
                    <td>{record.hip || '-'}</td>
                    <td>{record.arm || '-'}</td>
                    <td>
                      <button 
                        onClick={() => handleDelete(record.id)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#ff4444',
                          cursor: 'pointer',
                          padding: '5px'
                        }}
                        title="Deletar registro"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {records.length === 0 && (
              <EmptyState
                icon={<History size={60} />}
                title="Nenhum registro encontrado"
                description="Comece a registrar suas medidas para acompanhar seu progresso ao longo do tempo."
                action={{
                  label: "Registrar Primeira Medida",
                  onClick: () => document.querySelector<HTMLInputElement>('input[type="date"]')?.focus()
                }}
              />
            )}
          </div>
        </div>
      </div>

      {confirmDelete && (
        <div className="confirm-modal-overlay">
          <div className="confirm-modal">
            <p>Deseja deletar este registro?</p>
            <div className="confirm-buttons">
              <Button onClick={() => executeDelete(confirmDelete.id)}>Confirmar</Button>
              <Button variant="outline" onClick={() => setConfirmDelete(null)}>Cancelar</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
