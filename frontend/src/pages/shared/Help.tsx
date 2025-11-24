import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ChevronDown, MessageCircle, Mail, Phone, Book, ArrowLeft } from 'lucide-react';
import Button from '../../components/Button';
import './Help.css';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export default function Help() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const faqs: FAQItem[] = [
    {
      id: '1',
      category: 'Conta',
      question: 'Como faço para criar uma conta?',
      answer: 'Para criar uma conta, clique em "Cadastrar" no menu superior e escolha entre Paciente ou Nutricionista. Preencha seus dados e pronto!'
    },
    {
      id: '2',
      category: 'Conta',
      question: 'Esqueci minha senha, o que fazer?',
      answer: 'Na tela de login, clique em "Esqueceu sua senha?" e siga as instruções. Você receberá um e-mail com o link para redefinir sua senha.'
    },
    {
      id: '3',
      category: 'Plano Alimentar',
      question: 'Como visualizar meu plano alimentar?',
      answer: 'Acesse "Plano Alimentar" no menu lateral. Você verá um calendário semanal onde pode navegar entre os dias e expandir cada refeição para ver os detalhes nutricionais.'
    },
    {
      id: '4',
      category: 'Plano Alimentar',
      question: 'Posso fazer alterações no meu plano alimentar?',
      answer: 'Apenas seu nutricionista pode alterar o plano alimentar. Se precisar de ajustes, entre em contato através do chat.'
    },
    {
      id: '5',
      category: 'Progresso',
      question: 'Com que frequência devo registrar meu peso?',
      answer: 'Recomendamos registrar seu peso uma vez por semana, sempre no mesmo dia e horário, preferencialmente pela manhã em jejum.'
    },
    {
      id: '6',
      category: 'Progresso',
      question: 'As medidas corporais são obrigatórias?',
      answer: 'Não, apenas o peso é obrigatório. As medidas de cintura, quadril e braço são opcionais, mas ajudam a acompanhar melhor sua evolução.'
    },
    {
      id: '7',
      category: 'Consultas',
      question: 'Como funciona o agendamento de consultas?',
      answer: 'Seu nutricionista agenda as consultas diretamente no sistema. Você receberá uma notificação e verá o agendamento no seu dashboard.'
    },
    {
      id: '8',
      category: 'Consultas',
      question: 'Posso remarcar uma consulta?',
      answer: 'Sim, entre em contato com seu nutricionista através do chat para solicitar a remarcação com pelo menos 24h de antecedência.'
    },
    {
      id: '9',
      category: 'Chat',
      question: 'O chat é em tempo real?',
      answer: 'Sim! Quando seu nutricionista estiver online, as mensagens são entregues instantaneamente. Caso contrário, ele receberá uma notificação.'
    },
    {
      id: '10',
      category: 'Privacidade',
      question: 'Meus dados estão seguros?',
      answer: 'Sim! Utilizamos criptografia de ponta a ponta e seguimos todas as diretrizes da LGPD. Seus dados nunca são compartilhados sem sua autorização.'
    }
  ];

  const categories = ['all', ...Array.from(new Set(faqs.map(f => f.category)))];

  const filteredFaqs = faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleFaq = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="help-page">
      <div className="container">
        <div className="page-header">
          <h1>Central de Ajuda</h1>
          <Button variant="outline" onClick={() => navigate(-1)} icon={<ArrowLeft size={18} />}>
            Voltar
          </Button>
        </div>
        <div className="help-hero">
          <h1>Como podemos ajudar você hoje?</h1>
          
          <div className="search-box">
            <Search size={20} />
            <input
              type="text"
              placeholder="Buscar por pergunta..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="help-content">
          <div className="help-sidebar">
            <h3>Categorias</h3>
            <div className="category-list">
              {categories.map(cat => (
                <button
                  key={cat}
                  className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat === 'all' ? 'Todas' : cat}
                </button>
              ))}
            </div>

            <div className="contact-card card">
              <h3>Precisa de mais ajuda?</h3>
              <p>Nossa equipe está pronta para ajudar você</p>
              <div className="contact-options">
                <Button variant="outline" icon={<MessageCircle size={18} />} fullWidth>
                  Chat ao Vivo
                </Button>
                <Button variant="outline" icon={<Mail size={18} />} fullWidth>
                  Enviar E-mail
                </Button>
                <Button variant="outline" icon={<Phone size={18} />} fullWidth>
                  Ligar
                </Button>
              </div>
            </div>
          </div>

          <div className="faq-section">
            <div className="faq-header">
              <Book size={24} />
              <h2>Perguntas Frequentes</h2>
            </div>

            {filteredFaqs.length === 0 ? (
              <div className="no-results card">
                <p>Nenhuma pergunta encontrada. Tente outro termo de busca.</p>
              </div>
            ) : (
              <div className="faq-list">
                {filteredFaqs.map(faq => (
                  <div
                    key={faq.id}
                    className={`faq-item card ${expandedId === faq.id ? 'expanded' : ''}`}
                  >
                    <button
                      className="faq-question"
                      onClick={() => toggleFaq(faq.id)}
                    >
                      <span className="category-badge">{faq.category}</span>
                      <span className="question-text">{faq.question}</span>
                      <ChevronDown 
                        className={`chevron ${expandedId === faq.id ? 'rotated' : ''}`}
                        size={20}
                      />
                    </button>
                    {expandedId === faq.id && (
                      <div className="faq-answer">
                        <p>{faq.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="help-footer card">
          <h3>Não encontrou o que procurava?</h3>
          <p>Envie sua dúvida e nossa equipe responderá em até 24 horas</p>
          <Button variant="primary">Enviar Pergunta</Button>
        </div>
      </div>
    </div>
  );
}
