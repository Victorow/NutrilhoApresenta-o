import { useState } from 'react';
import { Camera, Mail, Phone, MapPin, Award, Calendar, Users, Star, Edit2, Save, X } from 'lucide-react';
import Button from '../../components/Button';
import Input from '../../components/Input';
import './Profile.css';

export default function NutritionistProfile() {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: 'Dra. Ana Carolina Silva',
    crn: 'CRN-3 12345/P',
    email: 'ana.silva@nutrilho.com',
    phone: '(11) 98765-4321',
    city: 'São Paulo',
    state: 'SP',
    specializations: ['Emagrecimento', 'Nutrição Esportiva', 'Vegetarianismo'],
    bio: 'Nutricionista formada pela USP com 8 anos de experiência. Especializada em emagrecimento saudável e nutrição esportiva. Atendo presencial e online.',
    experience: '8 anos',
    consultationPrice: 'R$ 180,00',
    availability: 'Seg-Sex: 8h-18h'
  });

  const stats = [
    { icon: Users, label: 'Pacientes Ativos', value: '47', color: '#8B5CF6' },
    { icon: Calendar, label: 'Consultas Realizadas', value: '326', color: '#6BB6D6' },
    { icon: Award, label: 'Taxa de Sucesso', value: '94%', color: '#7ED957' },
    { icon: Star, label: 'Avaliação', value: '4.9', color: '#FFB84D' }
  ];

  const handleSave = () => {
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  return (
    <div className="profile-page">
      <div className="container">
        <div className="profile-header">
          <h1>Meu Perfil Profissional</h1>
          {!isEditing && (
            <Button variant="primary" icon={<Edit2 size={18} />} onClick={() => setIsEditing(true)}>
              Editar Perfil
            </Button>
          )}
          {isEditing && (
            <div className="edit-actions">
              <Button variant="outline" icon={<X size={18} />} onClick={handleCancel}>
                Cancelar
              </Button>
              <Button variant="primary" icon={<Save size={18} />} onClick={handleSave}>
                Salvar
              </Button>
            </div>
          )}
        </div>

        <div className="profile-content">
          <div className="profile-card card">
            <div className="avatar-section">
              <div className="avatar-large">
                {formData.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
              </div>
              <button className="avatar-edit-btn">
                <Camera size={20} />
              </button>
            </div>

            {isEditing ? (
              <div className="form-section">
                <div className="form-grid-2">
                  <Input
                    label="Nome Completo"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                  <Input
                    label="CRN"
                    value={formData.crn}
                    onChange={(e) => setFormData({ ...formData, crn: e.target.value })}
                    disabled
                  />
                </div>
                <div className="form-grid-2">
                  <Input
                    label="Email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    icon={<Mail size={18} />}
                  />
                  <Input
                    label="Telefone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    icon={<Phone size={18} />}
                  />
                </div>
                <div className="form-grid-2">
                  <Input
                    label="Cidade"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    icon={<MapPin size={18} />}
                  />
                  <Input
                    label="Estado"
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  />
                </div>
                <div className="form-grid-2">
                  <Input
                    label="Valor da Consulta"
                    value={formData.consultationPrice}
                    onChange={(e) => setFormData({ ...formData, consultationPrice: e.target.value })}
                  />
                  <Input
                    label="Horário de Atendimento"
                    value={formData.availability}
                    onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Sobre Mim</label>
                  <textarea
                    value={formData.bio}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                    rows={4}
                  />
                </div>
              </div>
            ) : (
              <div className="profile-info-view">
                <h2>{formData.name}</h2>
                <div className="crn-badge">{formData.crn}</div>
                <div className="info-grid">
                  <div className="info-item">
                    <Mail size={18} />
                    <span>{formData.email}</span>
                  </div>
                  <div className="info-item">
                    <Phone size={18} />
                    <span>{formData.phone}</span>
                  </div>
                  <div className="info-item">
                    <MapPin size={18} />
                    <span>{formData.city}, {formData.state}</span>
                  </div>
                  <div className="info-item">
                    <Calendar size={18} />
                    <span>{formData.availability}</span>
                  </div>
                </div>
                <div className="bio-section">
                  <h3>Sobre</h3>
                  <p>{formData.bio}</p>
                </div>
                <div className="specializations">
                  <h3>Especializações</h3>
                  <div className="specialty-tags">
                    {formData.specializations.map((spec, idx) => (
                      <span key={idx} className="specialty-tag">{spec}</span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="stats-grid">
            {stats.map((stat, idx) => (
              <div key={idx} className="stat-card card">
                <div className="stat-icon" style={{ background: `linear-gradient(135deg, ${stat.color}, ${stat.color}dd)` }}>
                  <stat.icon size={24} />
                </div>
                <div>
                  <p className="stat-label">{stat.label}</p>
                  <p className="stat-value">{stat.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="consultation-info card">
            <h3>Informações de Consulta</h3>
            <div className="consultation-grid">
              <div className="consultation-item">
                <span className="consultation-label">Valor da Consulta</span>
                <span className="consultation-value">{formData.consultationPrice}</span>
              </div>
              <div className="consultation-item">
                <span className="consultation-label">Tempo de Experiência</span>
                <span className="consultation-value">{formData.experience}</span>
              </div>
              <div className="consultation-item">
                <span className="consultation-label">Modalidade</span>
                <span className="consultation-value">Presencial e Online</span>
              </div>
              <div className="consultation-item">
                <span className="consultation-label">Duração Média</span>
                <span className="consultation-value">60 minutos</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
