import { Link } from 'react-router-dom'
import { ArrowRight, Heart, Users, TrendingUp, CheckCircle, Play, Mail, Phone, MapPin } from 'lucide-react'
import Header from '../../components/Header'
import Button from '../../components/Button'
import './LandingPage.css'

const LandingPage = () => {
  return (
    <div className="landing-page">
      <Header transparent />
      
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <div className="hero-badge">
                <Heart size={16} />
                <span>Alimentação Saudável</span>
              </div>
              <h1>
                Descubra o Poder da <span className="gradient-text">Nutrição</span>
              </h1>
              <p className="hero-description">
                Transforme sua relação com a comida através de atividades interativas, 
                vídeos educativos e receitas deliciosas que nutrem corpo e mente.
              </p>
              <div className="hero-buttons">
                <a href="#como-funciona" onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('como-funciona')?.scrollIntoView({ behavior: 'smooth' });
                }}>
                  <Button size="lg" icon={<ArrowRight />}>
                    Começar Agora
                  </Button>
                </a>
                <a href="#videos" onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('videos')?.scrollIntoView({ behavior: 'smooth' });
                }}>
                  <Button size="lg" variant="outline" icon={<Play />}>
                    Assistir Vídeos
                  </Button>
                </a>
              </div>
              <div className="hero-stats">
                <div className="stat-item">
                  <Users size={24} />
                  <div>
                    <strong>500+</strong>
                    <span>Pacientes Ativos</span>
                  </div>
                </div>
                <div className="stat-item">
                  <Heart size={24} />
                  <div>
                    <strong>1000+</strong>
                    <span>Vidas Transformadas</span>
                  </div>
                </div>
                <div className="stat-item">
                  <TrendingUp size={24} />
                  <div>
                    <strong>95%</strong>
                    <span>Satisfação</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="hero-image">
              <div className="hero-card card-1">
                <div className="card-icon">🥗</div>
                <h4>Receitas Saudáveis</h4>
                <p>Descubra receitas deliciosas e nutritivas</p>
                <div className="card-badge badge-success">Fácil</div>
              </div>
              <div className="hero-card card-2">
                <div className="card-icon">📊</div>
                <h4>Acompanhamento</h4>
                <p>Monitore seu progresso em tempo real</p>
                <div className="card-badge badge-primary">4.8 ⭐</div>
              </div>
              <div className="hero-card card-3">
                <div className="card-icon">👨‍⚕️</div>
                <h4>Nutricionistas</h4>
                <p>Profissionais qualificados te apoiando</p>
                <div className="card-badge badge-info">100+ CRN</div>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-wave">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 0L60 10C120 20 240 40 360 46.7C480 53 600 47 720 43.3C840 40 960 40 1080 46.7C1200 53 1320 67 1380 73.3L1440 80V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Sobre Section */}
      <section id="sobre" className="about-section">
        <div className="container">
          <div className="section-header">
            <h2>Sobre o Projeto</h2>
            <p>Uma iniciativa social para democratizar o acesso à nutrição de qualidade</p>
          </div>
          <div className="about-grid">
            <div className="about-card">
              <div className="about-icon">🎯</div>
              <h3>Nossa Missão</h3>
              <p>
                Tornar a nutrição acessível para todos, independente da condição social, 
                promovendo saúde e bem-estar através da educação alimentar.
              </p>
            </div>
            <div className="about-card">
              <div className="about-icon">💚</div>
              <h3>Impacto Social</h3>
              <p>
                Conectamos nutricionistas voluntários a pessoas que precisam de 
                acompanhamento nutricional mas não têm recursos financeiros.
              </p>
            </div>
            <div className="about-card">
              <div className="about-icon">🌱</div>
              <h3>Educação</h3>
              <p>
                Fornecemos conteúdo educativo de qualidade para transformar a 
                relação das pessoas com a alimentação de forma sustentável.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Como Funciona Section */}
      <section id="como-funciona" className="how-it-works-section">
        <div className="container">
          <div className="section-header">
            <h2>Como Funciona</h2>
            <p>Em apenas 3 passos você começa sua jornada para uma vida mais saudável</p>
          </div>
          
          <div className="role-selector">
            <button className="role-tab active">Sou Paciente</button>
            <button className="role-tab">Sou Nutricionista</button>
          </div>

          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">1</div>
              <h3>Crie sua Conta</h3>
              <p>
                Cadastre-se gratuitamente informando seus dados básicos e 
                objetivos nutricionais.
              </p>
              <CheckCircle className="step-check" />
            </div>
            <div className="step-card">
              <div className="step-number">2</div>
              <h3>Conecte-se</h3>
              <p>
                Seja vinculado a um nutricionista voluntário disponível na 
                sua região.
              </p>
              <CheckCircle className="step-check" />
            </div>
            <div className="step-card">
              <div className="step-number">3</div>
              <h3>Transforme-se</h3>
              <p>
                Receba seu plano alimentar personalizado e acompanhe sua 
                evolução em tempo real.
              </p>
              <CheckCircle className="step-check" />
            </div>
          </div>

          <div className="cta-box">
            <h3>Pronto para começar?</h3>
            <div className="cta-buttons">
              <Link to="/cadastro/paciente">
                <Button size="lg">Começar como Paciente</Button>
              </Link>
              <Link to="/cadastro/nutricionista">
                <Button size="lg" variant="outline">Cadastrar como Nutricionista</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Videos Section */}
      <section id="videos" className="videos-section">
        <div className="container">
          <div className="section-header">
            <div className="section-badge">
              <span className="badge-icon">🎥</span>
              <span>Vídeos Educativos</span>
            </div>
            <h2>Conteúdo Educativo</h2>
            <p>Aprenda sobre nutrição através de vídeos educativos e tutoriais práticos.</p>
          </div>

          <div className="videos-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginTop: '40px' }}>
            <div className="video-card" style={{ background: 'white', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
              <div className="video-placeholder" style={{ width: '100%', height: '200px', background: 'linear-gradient(135deg, #8B5CF6, #6BB6D6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Play size={48} color="white" />
              </div>
              <div style={{ padding: '16px' }}>
                <h4>Introdução à Nutrição</h4>
                <p style={{ color: '#64748B', fontSize: '14px', marginTop: '8px' }}>Aprenda os fundamentos da nutrição saudável</p>
              </div>
            </div>
            
            <div className="video-card" style={{ background: 'white', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
              <div className="video-placeholder" style={{ width: '100%', height: '200px', background: 'linear-gradient(135deg, #7ED957, #6BB6D6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Play size={48} color="white" />
              </div>
              <div style={{ padding: '16px' }}>
                <h4>Planejamento de Refeições</h4>
                <p style={{ color: '#64748B', fontSize: '14px', marginTop: '8px' }}>Como organizar suas refeições semanais</p>
              </div>
            </div>

            <div className="video-card" style={{ background: 'white', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
              <div className="video-placeholder" style={{ width: '100%', height: '200px', background: 'linear-gradient(135deg, #FFB84D, #8B5CF6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Play size={48} color="white" />
              </div>
              <div style={{ padding: '16px' }}>
                <h4>Alimentação Saudável</h4>
                <p style={{ color: '#64748B', fontSize: '14px', marginTop: '8px' }}>Dicas práticas para uma alimentação equilibrada</p>
              </div>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <Link to="/videos">
              <Button variant="outline" icon={<Play />}>
                Ver Todos os Vídeos
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Recipes Section */}
      <section id="receitas" className="recipes-section">
        <div className="container">
          <div className="section-header">
            <div className="section-badge">
              <span className="badge-icon">👨‍🍳</span>
              <span>Receitas Saudáveis</span>
            </div>
            <h2>Sabor & Nutrição</h2>
            <p>Descubra receitas deliciosas e nutritivas que transformam ingredientes simples.</p>
          </div>

          <div className="recipes-grid">
            <div className="recipe-card">
              <div className="recipe-image">
                <div className="recipe-placeholder">
                  <div className="recipe-icon">🥗</div>
                </div>
                <div className="recipe-badge badge-success">Fácil</div>
              </div>
              <div className="recipe-content">
                <h4>Bowl de Quinoa</h4>
                <div className="recipe-meta">
                  <span>⏱️ 20 min</span>
                  <span>👥 2 pessoas</span>
                  <span className="recipe-rating">⭐ 4.8</span>
                </div>
              </div>
            </div>
            
            <div className="recipe-card">
              <div className="recipe-image">
                <div className="recipe-placeholder">
                  <div className="recipe-icon">🥑</div>
                </div>
                <div className="recipe-badge badge-success">Fácil</div>
              </div>
              <div className="recipe-content">
                <h4>Salada de Abacate</h4>
                <div className="recipe-meta">
                  <span>⏱️ 15 min</span>
                  <span>👥 2 pessoas</span>
                  <span className="recipe-rating">⭐ 4.9</span>
                </div>
              </div>
            </div>

            <div className="recipe-card">
              <div className="recipe-image">
                <div className="recipe-placeholder">
                  <div className="recipe-icon">🍲</div>
                </div>
                <div className="recipe-badge badge-warning">Médio</div>
              </div>
              <div className="recipe-content">
                <h4>Sopa Detox</h4>
                <div className="recipe-meta">
                  <span>⏱️ 30 min</span>
                  <span>👥 4 pessoas</span>
                  <span className="recipe-rating">⭐ 4.7</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="contact-section">
        <div className="container">
          <div className="section-header">
            <h2>Entre em Contato</h2>
            <p>Estamos aqui para ajudar você em sua jornada nutricional</p>
          </div>
          
          <div className="contact-grid">
            <div className="contact-info">
              <h3>Fale Conosco</h3>
              <p>
                Tem alguma dúvida ou sugestão? Nossa equipe está pronta 
                para te atender.
              </p>
              
              <div className="contact-items">
                <div className="contact-item">
                  <Mail />
                  <div>
                    <strong>Email</strong>
                    <p>contato@nutrilho.com.br</p>
                  </div>
                </div>
                <div className="contact-item">
                  <Phone />
                  <div>
                    <strong>Telefone</strong>
                    <p>(11) 9999-9999</p>
                  </div>
                </div>
                <div className="contact-item">
                  <MapPin />
                  <div>
                    <strong>Endereço</strong>
                    <p>São Paulo, SP - Brasil</p>
                  </div>
                </div>
              </div>
            </div>

            <form className="contact-form">
              <div className="form-group">
                <input type="text" placeholder="Seu nome" required />
              </div>
              <div className="form-group">
                <input type="email" placeholder="Seu email" required />
              </div>
              <div className="form-group">
                <textarea placeholder="Sua mensagem" rows={5} required></textarea>
              </div>
              <Button type="submit" fullWidth>Enviar Mensagem</Button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h4>NUTRILHO</h4>
              <p>Democratizando o acesso à nutrição de qualidade</p>
            </div>
            <div className="footer-section">
              <h5>Links Rápidos</h5>
              <a href="#sobre">Sobre</a>
              <a href="#como-funciona">Como Funciona</a>
              <a href="#contato">Contato</a>
              <Link to="/ajuda">Ajuda</Link>
            </div>
            <div className="footer-section">
              <h5>Acesso</h5>
              <Link to="/login">Entrar</Link>
              <Link to="/cadastro/paciente">Cadastro Paciente</Link>
              <Link to="/cadastro/nutricionista">Cadastro Nutricionista</Link>
            </div>
            <div className="footer-section">
              <h5>Legal</h5>
              <a href="#">Termos de Uso</a>
              <a href="#">Política de Privacidade</a>
              <a href="#">LGPD</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 Nutrilho. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
