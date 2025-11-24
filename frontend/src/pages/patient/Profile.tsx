import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Phone, Calendar, MapPin, Target, Camera, ArrowLeft } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { PatientRepository, UserRepository } from '../../database';
import Button from '../../components/Button';
import Input from '../../components/Input';
import { useToast } from '../../hooks/useToast';
import './Profile.css';

export default function PatientProfile() {
  const navigate = useNavigate();
  const { user, updateProfile } = useAuth();
  const { showToast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    phone: '',
    birthdate: '',
    city: '',
    state: '',
    weight: '',
    height: '',
    goal: '',
  });

  useEffect(() => {
    loadProfile();
  }, [user]);

  const loadProfile = async () => {
    if (!user?.id) return;

    try {
      const userData = UserRepository.findById(user.id);
      const patientData = PatientRepository.findByUserId(user.id);

      if (userData && patientData) {
        setProfile({
          name: userData.name,
          email: userData.email,
          phone: userData.phone || '',
          birthdate: userData.birth_date || '',
          city: userData.city || '',
          state: userData.state || '',
          weight: String(patientData.current_weight || ''),
          height: String(patientData.height || ''),
          goal: patientData.goal || '',
        });
      }
    } catch (error) {
      showToast('Erro ao carregar perfil', 'error');
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user?.id) return;

    try {
      const patientData = PatientRepository.findByUserId(user.id);
      if (!patientData) {
        showToast('Paciente não encontrado', 'error');
        return;
      }

      UserRepository.update(user.id, {
        name: profile.name,
        phone: profile.phone,
        birth_date: profile.birthdate,
        city: profile.city,
        state: profile.state
      });

      PatientRepository.update(patientData.id, {
        current_weight: parseFloat(profile.weight) || undefined,
        height: parseFloat(profile.height) || undefined,
        goal: profile.goal
      });

      updateProfile({
        name: profile.name,
        phone: profile.phone,
        birth_date: profile.birthdate,
        city: profile.city,
        state: profile.state
      });
      showToast('Perfil atualizado com sucesso!', 'success');
      setIsEditing(false);
      loadProfile();
    } catch (error) {
      showToast('Erro ao salvar perfil', 'error');
    }
  };

  const calculateAge = (birthdate: string) => {
    const today = new Date();
    const birth = new Date(birthdate);
    let age = today.getFullYear() - birth.getFullYear();
    const month = today.getMonth() - birth.getMonth();
    if (month < 0 || (month === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  };

  const calculateIMC = () => {
    const weight = parseFloat(profile.weight);
    const height = parseFloat(profile.height) / 100;
    const imc = weight / (height * height);
    return imc.toFixed(1);
  };

  const getIMCCategory = (imc: number) => {
    if (imc < 18.5) return { text: 'Abaixo do peso', color: '#6BB6D6' };
    if (imc < 25) return { text: 'Peso normal', color: '#7ED957' };
    if (imc < 30) return { text: 'Sobrepeso', color: '#FFB84D' };
    return { text: 'Obesidade', color: '#FF9B9B' };
  };

  const imc = parseFloat(calculateIMC());
  const imcCategory = getIMCCategory(imc);

  return (
    <div className="profile-page">
      <div className="container">
        <div className="page-header">
          <h1>Meu Perfil</h1>
          <Button variant="outline" onClick={() => navigate(-1)} icon={<ArrowLeft size={18} />}>
            Voltar
          </Button>
        </div>
        <div className="profile-header">
          <div className="profile-avatar-section">
            <div className="profile-avatar-large">
              {profile.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
            </div>
            <button className="avatar-upload-btn">
              <Camera size={20} />
              Alterar Foto
            </button>
          </div>
          <div className="profile-header-info">
            <h1>{profile.name}</h1>
            <p className="profile-subtitle">{calculateAge(profile.birthdate)} anos • {profile.city}, {profile.state}</p>
            <div className="profile-stats">
              <div className="profile-stat">
                <span className="stat-value">{profile.weight} kg</span>
                <span className="stat-label">Peso Atual</span>
              </div>
              <div className="profile-stat">
                <span className="stat-value">{profile.height} cm</span>
                <span className="stat-label">Altura</span>
              </div>
              <div className="profile-stat">
                <span className="stat-value" style={{ color: imcCategory.color }}>{imc}</span>
                <span className="stat-label">IMC - {imcCategory.text}</span>
              </div>
            </div>
          </div>
          {!isEditing && (
            <Button variant="primary" onClick={() => setIsEditing(true)}>
              Editar Perfil
            </Button>
          )}
        </div>

        {isEditing ? (
          <form onSubmit={handleSave} className="profile-form card">
            <h2>Editar Informações Pessoais</h2>
            
            <div className="form-section">
              <h3>Dados Pessoais</h3>
              <div className="form-grid">
                <Input
                  label="Nome Completo"
                  value={profile.name}
                  onChange={(e) => setProfile({...profile, name: e.target.value})}
                  icon={<User size={20} />}
                  required
                />
                <Input
                  label="E-mail"
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({...profile, email: e.target.value})}
                  icon={<Mail size={20} />}
                  required
                />
                <Input
                  label="Telefone"
                  type="tel"
                  value={profile.phone}
                  onChange={(e) => setProfile({...profile, phone: e.target.value})}
                  icon={<Phone size={20} />}
                />
                <Input
                  label="Data de Nascimento"
                  type="date"
                  value={profile.birthdate}
                  onChange={(e) => setProfile({...profile, birthdate: e.target.value})}
                  icon={<Calendar size={20} />}
                  required
                />
              </div>
            </div>

            <div className="form-section">
              <h3>Localização</h3>
              <div className="form-grid">
                <Input
                  label="Cidade"
                  value={profile.city}
                  onChange={(e) => setProfile({...profile, city: e.target.value})}
                  icon={<MapPin size={20} />}
                />
                <Input
                  label="Estado"
                  value={profile.state}
                  onChange={(e) => setProfile({...profile, state: e.target.value})}
                  icon={<MapPin size={20} />}
                />
              </div>
            </div>

            <div className="form-section">
              <h3>Informações de Saúde</h3>
              <div className="form-grid">
                <Input
                  label="Peso Atual (kg)"
                  type="number"
                  step="0.1"
                  value={profile.weight}
                  onChange={(e) => setProfile({...profile, weight: e.target.value})}
                  required
                />
                <Input
                  label="Altura (cm)"
                  type="number"
                  value={profile.height}
                  onChange={(e) => setProfile({...profile, height: e.target.value})}
                  required
                />
                <div className="input-group">
                  <label>Objetivo</label>
                  <select 
                    value={profile.goal}
                    onChange={(e) => setProfile({...profile, goal: e.target.value})}
                    className="profile-select"
                  >
                    <option value="Perder peso">Perder peso</option>
                    <option value="Ganhar massa muscular">Ganhar massa muscular</option>
                    <option value="Manter peso">Manter peso</option>
                    <option value="Melhorar saúde">Melhorar saúde</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="form-actions">
              <Button type="button" variant="outline" onClick={() => setIsEditing(false)}>
                Cancelar
              </Button>
              <Button type="submit" variant="primary">
                Salvar Alterações
              </Button>
            </div>
          </form>
        ) : (
          <div className="profile-info-grid">
            <div className="info-card card">
              <div className="info-header">
                <User size={24} />
                <h3>Informações Pessoais</h3>
              </div>
              <div className="info-list">
                <div className="info-item">
                  <Mail size={18} />
                  <div>
                    <span className="info-label">E-mail</span>
                    <span className="info-value">{profile.email}</span>
                  </div>
                </div>
                <div className="info-item">
                  <Phone size={18} />
                  <div>
                    <span className="info-label">Telefone</span>
                    <span className="info-value">{profile.phone}</span>
                  </div>
                </div>
                <div className="info-item">
                  <Calendar size={18} />
                  <div>
                    <span className="info-label">Data de Nascimento</span>
                    <span className="info-value">
                      {new Date(profile.birthdate).toLocaleDateString('pt-BR')}
                    </span>
                  </div>
                </div>
                <div className="info-item">
                  <MapPin size={18} />
                  <div>
                    <span className="info-label">Localização</span>
                    <span className="info-value">{profile.city}, {profile.state}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="info-card card">
              <div className="info-header">
                <Target size={24} />
                <h3>Objetivo e Metas</h3>
              </div>
              <div className="info-list">
                <div className="info-item">
                  <div className="goal-badge">{profile.goal}</div>
                </div>
                <div className="progress-info">
                  <p>Você está no caminho certo! Continue seguindo seu plano alimentar personalizado.</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
