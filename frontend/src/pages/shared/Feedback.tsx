import { useState } from 'react';
import { Star, Send, ThumbsUp, MessageCircle } from 'lucide-react';
import Button from '../../components/Button';
import './Feedback.css';

export default function Feedback() {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [category, setCategory] = useState('geral');
  const [submitted, setSubmitted] = useState(false);

  const categories = [
    { id: 'geral', label: 'Geral', icon: '💬' },
    { id: 'atendimento', label: 'Atendimento', icon: '👥' },
    { id: 'plataforma', label: 'Plataforma', icon: '💻' },
    { id: 'sugestao', label: 'Sugestão', icon: '💡' }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aqui iria a lógica de envio
    setSubmitted(true);
    setTimeout(() => {
      setRating(0);
      setFeedback('');
      setCategory('geral');
      setSubmitted(false);
    }, 3000);
  };

  if (submitted) {
    return (
      <div className="feedback-page">
        <div className="container">
          <div className="success-message card">
            <div className="success-icon">
              <ThumbsUp size={64} />
            </div>
            <h2>Obrigado pelo seu Feedback!</h2>
            <p>Sua opinião é muito importante para nós. Estamos sempre trabalhando para melhorar sua experiência.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="feedback-page">
      <div className="container">
        <div className="page-header">
          <MessageCircle size={48} />
          <h1>Envie seu Feedback</h1>
          <p className="page-subtitle">Sua opinião nos ajuda a melhorar constantemente</p>
        </div>

        <form onSubmit={handleSubmit} className="feedback-form card">
          <div className="form-section">
            <h3>Como você avaliaria sua experiência?</h3>
            <div className="rating-selector">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  className="star-btn"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoveredRating(star)}
                  onMouseLeave={() => setHoveredRating(0)}
                >
                  <Star
                    size={40}
                    fill={(hoveredRating || rating) >= star ? '#FFB84D' : 'none'}
                    color={(hoveredRating || rating) >= star ? '#FFB84D' : '#ddd'}
                  />
                </button>
              ))}
            </div>
            <div className="rating-labels">
              <span>Muito Ruim</span>
              <span>Excelente</span>
            </div>
          </div>

          <div className="form-section">
            <h3>Categoria do Feedback</h3>
            <div className="category-grid">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`category-btn ${category === cat.id ? 'active' : ''}`}
                  onClick={() => setCategory(cat.id)}
                >
                  <span className="category-icon">{cat.icon}</span>
                  <span>{cat.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="form-section">
            <h3>Conte-nos mais sobre sua experiência</h3>
            <textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="Compartilhe suas sugestões, elogios ou críticas..."
              rows={6}
              required
            />
          </div>

          <Button 
            variant="primary" 
            icon={<Send size={18} />}
            type="submit"
            disabled={rating === 0}
          >
            Enviar Feedback
          </Button>
        </form>

        <div className="feedback-info">
          <div className="info-card card">
            <h3>Por que seu feedback é importante?</h3>
            <ul>
              <li>✓ Ajuda a melhorar nossa plataforma</li>
              <li>✓ Permite que entendamos suas necessidades</li>
              <li>✓ Contribui para uma experiência melhor para todos</li>
              <li>✓ Nos motiva a continuar inovando</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
