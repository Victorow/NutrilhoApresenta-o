import { useState } from 'react';
import { Play, Clock, Eye, Search, Heart, ArrowLeft, ChefHat, Plus, Video as VideoIcon } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import Button from '../../components/Button';
import Input from '../../components/Input';
import EmptyState from '../../components/EmptyState';
import './Videos.css';

interface Video {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  views: string;
  category: string;
  instructor: string;
  description: string;
  youtubeUrl: string;
}

export default function Videos() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [newVideo, setNewVideo] = useState({
    title: '',
    url: '',
    duration: '',
    category: 'treino',
    instructor: '',
    description: ''
  });

  const categories = [
    { id: 'all', label: 'Todos', icon: '📺' },
    { id: 'treino', label: 'Treinos', icon: '💪' },
    { id: 'receitas', label: 'Receitas', icon: '🍳' },
    { id: 'dicas', label: 'Dicas', icon: '💡' },
    { id: 'motivacao', label: 'Motivação', icon: '🔥' }
  ];

  // Vídeos educativos sobre nutrição e saúde
  // IMPORTANTE: Para adicionar vídeos reais, substitua os youtubeUrl pelos IDs dos vídeos do YouTube
  // Exemplo: 'https://www.youtube.com/watch?v=VIDEO_ID_AQUI'
  const videos: Video[] = [
    {
      id: '1',
      title: 'Smoothie Verde Detox - Receita Completa',
      thumbnail: '🥤',
      duration: '8:45',
      views: '12.5k',
      category: 'receitas',
      instructor: 'Dra. Ana Carolina',
      description: 'Aprenda a fazer um delicioso smoothie verde rico em nutrientes e antioxidantes',
      youtubeUrl: 'https://www.youtube.com/watch?v=9xQ9JxLKLlw' // Vídeo educativo sobre smoothie verde detox
    },
    {
      id: '2',
      title: 'Treino HIIT para Iniciantes - 15 minutos',
      thumbnail: '🏃',
      duration: '15:30',
      views: '8.2k',
      category: 'treino',
      instructor: 'Prof. Carlos Silva',
      description: 'Treino intenso de alta intensidade para queimar calorias em casa',
      youtubeUrl: 'https://www.youtube.com/watch?v=ml6cT4AZdqI' // Vídeo educativo sobre HIIT para iniciantes
    },
    {
      id: '3',
      title: 'Como Ler Rótulos Nutricionais',
      thumbnail: '🏷️',
      duration: '12:15',
      views: '15.8k',
      category: 'dicas',
      instructor: 'Dra. Marina Santos',
      description: 'Entenda como interpretar as informações dos rótulos dos alimentos',
      youtubeUrl: 'https://www.youtube.com/watch?v=pMApLpwB8pQ' // Vídeo educativo sobre leitura de rótulos
    },
    {
      id: '4',
      title: 'Marmita Fit - 5 Receitas Práticas',
      thumbnail: '🍱',
      duration: '22:40',
      views: '25.3k',
      category: 'receitas',
      instructor: 'Chef João Mendes',
      description: 'Prepare suas marmitas da semana de forma rápida e saudável',
      youtubeUrl: 'https://www.youtube.com/watch?v=J7QnL0L0p0g' // Vídeo educativo sobre marmita fit
    },
    {
      id: '5',
      title: 'Motivação - Transforme sua Vida',
      thumbnail: '⚡',
      duration: '10:20',
      views: '18.7k',
      category: 'motivacao',
      instructor: 'Coach Patricia Lima',
      description: 'Dicas para manter o foco e alcançar seus objetivos de saúde',
      youtubeUrl: 'https://www.youtube.com/watch?v=vTIIMJ9tUc8' // Vídeo motivacional sobre saúde
    },
    {
      id: '6',
      title: 'Alongamento Completo - Manhã Perfeita',
      thumbnail: '🧘',
      duration: '18:00',
      views: '9.4k',
      category: 'treino',
      instructor: 'Prof. Fernanda Costa',
      description: 'Rotina de alongamento para começar o dia com energia',
      youtubeUrl: 'https://www.youtube.com/watch?v=g_tea8ZNk5A' // Vídeo educativo sobre alongamento
    },
    {
      id: '7',
      title: 'Café da Manhã Proteico - 3 Opções',
      thumbnail: '🍳',
      duration: '14:25',
      views: '20.1k',
      category: 'receitas',
      instructor: 'Dra. Ana Carolina',
      description: 'Opções ricas em proteína para seu café da manhã saudável',
      youtubeUrl: 'https://www.youtube.com/watch?v=iLk2qmv3KGg' // Vídeo educativo sobre café da manhã proteico
    },
    {
      id: '8',
      title: 'Dicas para Emagrecer com Saúde',
      thumbnail: '📊',
      duration: '16:50',
      views: '30.2k',
      category: 'dicas',
      instructor: 'Dra. Juliana Rocha',
      description: 'Estratégias comprovadas para perda de peso saudável e sustentável',
      youtubeUrl: 'https://www.youtube.com/watch?v=U4FpCd0E80Y' // Vídeo educativo sobre emagrecimento saudável
    }
  ];

  const filteredVideos = videos.filter(video => {
    const matchesSearch = video.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         video.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || video.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleFavorite = (e: React.MouseEvent, videoId: string) => {
    e.stopPropagation();
    setFavorites(prev => 
      prev.includes(videoId) 
        ? prev.filter(id => id !== videoId)
        : [...prev, videoId]
    );
  };

  const handleVideoClick = (youtubeUrl: string) => {
    window.open(youtubeUrl, '_blank', 'noopener,noreferrer');
  };

  const handleSubmitVideo = (e: React.FormEvent) => {
    e.preventDefault();
    // Aqui você pode adicionar a lógica para salvar o vídeo (API call, etc)
    console.log('Novo vídeo:', newVideo);
    alert('Vídeo cadastrado com sucesso!');
    setShowModal(false);
    setNewVideo({
      title: '',
      url: '',
      duration: '',
      category: 'treino',
      instructor: '',
      description: ''
    });
  };

  return (
    <div className="videos-page">
      <div className="container">
        <div className="page-header">
          <div>
            <h1>Vídeos Educativos</h1>
            <p className="page-subtitle">Aprenda com conteúdos exclusivos dos nossos especialistas</p>
          </div>
          <div className="page-header-actions">
            <Button variant="outline" onClick={() => navigate(-1)} icon={<ArrowLeft size={18} />}>
              Voltar
            </Button>
            <Button variant="primary" icon={<Plus size={18} />} onClick={() => setShowModal(true)}>
              Cadastrar Vídeo
            </Button>
            <Link to="/recipes">
              <Button variant="secondary" icon={<ChefHat size={18} />}>
                Ver Receitas
              </Button>
            </Link>
          </div>
        </div>

        <div className="search-filter-section">
          <Input
            placeholder="Buscar vídeos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            icon={<Search size={18} />}
          />
          
          <div className="category-filters">
            {categories.map(cat => (
              <button
                key={cat.id}
                className={`category-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                <span className="category-icon">{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="videos-grid">
          {filteredVideos.map(video => (
            <div 
              key={video.id} 
              className="video-card"
              onClick={() => handleVideoClick(video.youtubeUrl)}
              style={{ cursor: 'pointer' }}
            >
              <div className="video-thumbnail">
                <div className="thumbnail-emoji">{video.thumbnail}</div>
                <div className="video-duration">
                  <Clock size={14} />
                  {video.duration}
                </div>
                <button 
                  className={`favorite-btn ${favorites.includes(video.id) ? 'active' : ''}`}
                  onClick={(e) => toggleFavorite(e, video.id)}
                >
                  <Heart size={20} fill={favorites.includes(video.id) ? '#FF6B6B' : 'none'} />
                </button>
                <div className="play-btn">
                  <Play size={32} />
                </div>
              </div>
              
              <div className="video-content">
                <span className="video-category">{categories.find(c => c.id === video.category)?.label}</span>
                <h3>{video.title}</h3>
                <p className="video-description">{video.description}</p>
                
                <div className="video-meta">
                  <span className="video-instructor">{video.instructor}</span>
                  <span className="video-views">
                    <Eye size={14} />
                    {video.views} visualizações
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredVideos.length === 0 && videos.length === 0 && (
          <EmptyState
            icon={<VideoIcon size={60} />}
            title="Nenhum vídeo disponível"
            description="Ainda não há vídeos cadastrados. Seja o primeiro a adicionar conteúdo!"
            action={{
              label: "Cadastrar Primeiro Vídeo",
              onClick: () => setShowModal(true)
            }}
          />
        )}

        {filteredVideos.length === 0 && videos.length > 0 && (
          <EmptyState
            icon={<Search size={60} />}
            title="Nenhum vídeo encontrado"
            description="Tente ajustar sua busca ou filtros para encontrar o conteúdo desejado."
          />
        )}
      </div>

      {/* Modal de Cadastro de Vídeo */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Cadastrar Novo Vídeo</h2>
              <button className="close-btn" onClick={() => setShowModal(false)}>✕</button>
            </div>
            
            <form onSubmit={handleSubmitVideo} className="modal-form">
              <div className="form-group">
                <label>Título do Vídeo *</label>
                <input
                  type="text"
                  value={newVideo.title}
                  onChange={(e) => setNewVideo({...newVideo, title: e.target.value})}
                  placeholder="Ex: Smoothie Verde Detox - Receita Completa"
                  required
                />
              </div>

              <div className="form-group">
                <label>URL do Vídeo (YouTube, Vimeo, etc) *</label>
                <input
                  type="url"
                  value={newVideo.url}
                  onChange={(e) => setNewVideo({...newVideo, url: e.target.value})}
                  placeholder="https://youtube.com/..."
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Duração *</label>
                  <input
                    type="text"
                    value={newVideo.duration}
                    onChange={(e) => setNewVideo({...newVideo, duration: e.target.value})}
                    placeholder="Ex: 10:30"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Categoria *</label>
                  <select
                    value={newVideo.category}
                    onChange={(e) => setNewVideo({...newVideo, category: e.target.value})}
                    required
                  >
                    <option value="treino">Treinos</option>
                    <option value="receitas">Receitas</option>
                    <option value="dicas">Dicas</option>
                    <option value="motivacao">Motivação</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Instrutor *</label>
                <input
                  type="text"
                  value={newVideo.instructor}
                  onChange={(e) => setNewVideo({...newVideo, instructor: e.target.value})}
                  placeholder="Nome do instrutor/nutricionista"
                  required
                />
              </div>

              <div className="form-group">
                <label>Descrição *</label>
                <textarea
                  value={newVideo.description}
                  onChange={(e) => setNewVideo({...newVideo, description: e.target.value})}
                  placeholder="Descreva o conteúdo do vídeo..."
                  rows={4}
                  required
                />
              </div>

              <div className="modal-actions">
                <Button type="button" variant="outline" onClick={() => setShowModal(false)}>
                  Cancelar
                </Button>
                <Button type="submit" variant="primary">
                  Cadastrar Vídeo
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
