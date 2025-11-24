import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, UserCheck, ArrowLeft, Home, Users } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { PatientRepository, UserRepository, NutritionistRepository } from '../../database';
import Button from '../../components/Button';
import EmptyState from '../../components/EmptyState';
import './SelectPatient.css';

interface Patient {
  id: string;
  name: string;
  email: string;
  age: number;
  status: 'active' | 'inactive';
  lastConsultation: string;
  avatar: string;
}

export default function SelectPatient() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<string | null>(null);
  const [patients, setPatients] = useState<Patient[]>([]);

  useEffect(() => {
    loadPatients();
  }, [user]);

  const loadPatients = () => {
    if (!user?.id) return;

    try {
      // Buscar nutricionista primeiro
      const nutritionist = NutritionistRepository.findByUserId(user.id);
      if (!nutritionist) {
        console.error('Nutricionista não encontrado');
        return;
      }
      
      const patientsData = PatientRepository.findByNutritionistId(nutritionist.id);
      const patientsWithUsers = patientsData
        .map((p: any) => {
          const userData = UserRepository.findById(p.user_id);
          if (!userData) return null;

          const age = p.age || (userData.birth_date
            ? new Date().getFullYear() - new Date(userData.birth_date).getFullYear()
            : 0);

          const initials = userData.name.split(' ').map((n: string) => n[0]).join('').slice(0, 2).toUpperCase();

          return {
            id: p.id,
            name: userData.name,
            email: userData.email,
            age,
            status: 'active' as const,
            lastConsultation: '--',
            avatar: initials
          };
        })
        .filter(Boolean);

      setPatients(patientsWithUsers.filter(Boolean) as Patient[]);
    } catch (error) {
      console.error('Erro ao carregar pacientes:', error);
    }
  };

  // Dados mockados de pacientes (fallback)
  const mockPatients: Patient[] = [
    {
      id: '1',
      name: 'Maria Silva',
      email: 'maria@email.com',
      age: 32,
      status: 'active',
      lastConsultation: '15/11/2025',
      avatar: 'MS'
    },
    {
      id: '2',
      name: 'João Santos',
      email: 'joao@email.com',
      age: 28,
      status: 'active',
      lastConsultation: '18/11/2025',
      avatar: 'JS'
    },
    {
      id: '3',
      name: 'Ana Costa',
      email: 'ana@email.com',
      age: 45,
      status: 'active',
      lastConsultation: '20/11/2025',
      avatar: 'AC'
    },
    {
      id: '4',
      name: 'Pedro Oliveira',
      email: 'pedro@email.com',
      age: 35,
      status: 'active',
      lastConsultation: '10/11/2025',
      avatar: 'PO'
    },
    {
      id: '5',
      name: 'Carla Mendes',
      email: 'carla@email.com',
      age: 29,
      status: 'active',
      lastConsultation: '22/11/2025',
      avatar: 'CM'
    },
    {
      id: '6',
      name: 'Lucas Ferreira',
      email: 'lucas@email.com',
      age: 41,
      status: 'inactive',
      lastConsultation: '05/10/2025',
      avatar: 'LF'
    }
  ];

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelectPatient = (patientId: string) => {
    setSelectedPatient(patientId);
  };

  const handleContinue = () => {
    if (selectedPatient) {
      navigate(`/nutricionista/planos/novo/${selectedPatient}`);
    }
  };

  return (
    <div className="select-patient-page">
      <div className="container">
        <div className="page-header">
          <div>
            <h1>Selecionar Paciente</h1>
            <p className="page-subtitle">Escolha o paciente para criar um novo plano alimentar</p>
          </div>
          <div className="header-actions">
            <Button variant="outline" onClick={() => navigate(-1)} icon={<ArrowLeft size={18} />}>
              Voltar
            </Button>
            <Button variant="outline" onClick={() => navigate('/home')} icon={<Home size={18} />}>
              Home
            </Button>
          </div>
        </div>

        <div className="search-section">
          <div className="search-input-wrapper">
            <Search size={20} className="search-icon" />
            <input
              type="text"
              className="search-input"
              placeholder="Buscar paciente por nome ou email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="search-stats">
            <Users size={18} />
            <span>{filteredPatients.length} paciente(s) encontrado(s)</span>
          </div>
        </div>

        <div className="patients-grid">
          {filteredPatients.map(patient => (
            <div
              key={patient.id}
              className={`patient-card ${selectedPatient === patient.id ? 'selected' : ''}`}
              onClick={() => handleSelectPatient(patient.id)}
            >
              <div className="patient-card-header">
                <div className="patient-avatar">
                  {patient.avatar}
                </div>
                <div className="patient-status">
                  <span className={`status-badge ${patient.status}`}>
                    {patient.status === 'active' ? 'Ativo' : 'Inativo'}
                  </span>
                </div>
              </div>

              <div className="patient-info">
                <h3>{patient.name}</h3>
                <p className="patient-email">{patient.email}</p>
                <div className="patient-meta">
                  <span className="patient-age">{patient.age} anos</span>
                  <span className="patient-separator">•</span>
                  <span className="last-consultation">Última consulta: {patient.lastConsultation}</span>
                </div>
              </div>

              {selectedPatient === patient.id && (
                <div className="selected-indicator">
                  <UserCheck size={24} />
                </div>
              )}
            </div>
          ))}
        </div>

        {filteredPatients.length === 0 && patients.length === 0 && (
          <EmptyState
            icon={<Users size={60} />}
            title="Nenhum paciente cadastrado"
            description="Você precisa cadastrar pacientes antes de criar planos alimentares."
            action={{
              label: "Ir para Gerenciar Pacientes",
              onClick: () => navigate('/nutricionista/pacientes')
            }}
          />
        )}

        {filteredPatients.length === 0 && patients.length > 0 && (
          <EmptyState
            icon={<Search size={60} />}
            title="Nenhum paciente encontrado"
            description="Tente ajustar sua busca para encontrar o paciente desejado."
          />
        )}

        {selectedPatient && (
          <div className="continue-section">
            <Button
              variant="primary"
              onClick={handleContinue}
              icon={<UserCheck size={18} />}
            >
              Continuar para Criar Plano
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
