import { useNavigate } from 'react-router-dom';
import { MessageCircle, Phone, Calendar, Award, Star, MapPin, Clock, ArrowLeft } from 'lucide-react';
import Button from '../../components/Button';
import './MyNutritionist.css';

export default function MyNutritionist() {
  const navigate = useNavigate();
  const nutritionist = {
    name: 'Dra. Ana Carolina Silva',
    crn: 'CRN-3 12345/P',
    specialties: ['Emagrecimento', 'Nutrição Esportiva', 'Vegetarianismo'],
    location: 'São Paulo, SP',
    experience: '8 anos de experiência',
    rating: 4.9,
    reviews: 127,
    bio: 'Nutricionista especializada em emagrecimento saudável e nutrição esportiva. Formada pela USP com pós-graduação em Nutrição Clínica Funcional. Acredito em uma abordagem personalizada e sustentável para cada paciente.',
  };

  const consultations = [
    { id: '1', date: '2024-11-25', time: '14:00', status: 'Agendada', type: 'Acompanhamento' },
    { id: '2', date: '2024-11-18', time: '14:00', status: 'Realizada', type: 'Acompanhamento' },
    { id: '3', date: '2024-11-11', time: '14:00', status: 'Realizada', type: 'Acompanhamento' },
    { id: '4', date: '2024-11-04', time: '15:00', status: 'Realizada', type: 'Primeira Consulta' },
  ];

  return (
    <div className="my-nutritionist-page">
      <div className="container">
        <div className="page-header">
          <h1>Meu Nutricionista</h1>
          <Button variant="outline" onClick={() => navigate(-1)} icon={<ArrowLeft size={18} />}>
            Voltar
          </Button>
        </div>
        <div className="nutritionist-header card">
          <div className="nutritionist-profile">
            <div className="nutritionist-avatar">AC</div>
            <div className="nutritionist-info">
              <h1>{nutritionist.name}</h1>
              <p className="crn-badge">{nutritionist.crn}</p>
              <div className="nutritionist-meta">
                <div className="meta-item">
                  <MapPin size={16} />
                  <span>{nutritionist.location}</span>
                </div>
                <div className="meta-item">
                  <Award size={16} />
                  <span>{nutritionist.experience}</span>
                </div>
                <div className="meta-item rating">
                  <Star size={16} fill="currentColor" />
                  <span>{nutritionist.rating} ({nutritionist.reviews} avaliações)</span>
                </div>
              </div>
            </div>
          </div>
          <div className="header-actions">
            <Button variant="primary" icon={<MessageCircle size={18} />}>
              Enviar Mensagem
            </Button>
            <Button variant="outline" icon={<Phone size={18} />}>
              Ligar
            </Button>
          </div>
        </div>

        <div className="content-grid">
          <div className="left-column">
            <div className="about-card card">
              <h2>Sobre</h2>
              <p>{nutritionist.bio}</p>
            </div>

            <div className="specialties-card card">
              <h2>Especialidades</h2>
              <div className="specialties-list">
                {nutritionist.specialties.map((spec, index) => (
                  <div key={index} className="specialty-badge">
                    {spec}
                  </div>
                ))}
              </div>
            </div>

            <div className="stats-card card">
              <h2>Estatísticas do Acompanhamento</h2>
              <div className="stats-grid">
                <div className="stat-item">
                  <span className="stat-number">4</span>
                  <span className="stat-label">Consultas Realizadas</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">3</span>
                  <span className="stat-label">Planos Criados</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">8</span>
                  <span className="stat-label">Semanas Juntos</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">-4.5kg</span>
                  <span className="stat-label">Progresso</span>
                </div>
              </div>
            </div>
          </div>

          <div className="right-column">
            <div className="consultations-card card">
              <div className="card-header">
                <div>
                  <h2>Histórico de Consultas</h2>
                  <p className="card-subtitle">Suas consultas com a nutricionista</p>
                </div>
                <Button variant="primary" icon={<Calendar size={18} />}>
                  Agendar
                </Button>
              </div>

              <div className="consultations-list">
                {consultations.map(consultation => (
                  <div key={consultation.id} className="consultation-item">
                    <div className="consultation-icon">
                      <Calendar size={20} />
                    </div>
                    <div className="consultation-info">
                      <h3>{consultation.type}</h3>
                      <div className="consultation-meta">
                        <span className="consultation-date">
                          {new Date(consultation.date).toLocaleDateString('pt-BR', {
                            day: '2-digit',
                            month: 'long',
                            year: 'numeric'
                          })}
                        </span>
                        <span className="consultation-time">
                          <Clock size={14} />
                          {consultation.time}
                        </span>
                      </div>
                    </div>
                    <span className={`status-badge ${consultation.status.toLowerCase()}`}>
                      {consultation.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="next-consultation-card card">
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
              <Button variant="outline" fullWidth>
                Ver Detalhes
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
