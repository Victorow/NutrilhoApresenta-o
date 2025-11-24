import { useState } from 'react';
import { ChevronRight, ChevronLeft, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/Button';
import './Onboarding.css';

export default function Onboarding() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      title: 'Bem-vindo ao Nutrilho! 🎉',
      description: 'A plataforma completa para nutricionistas e pacientes trabalharem juntos em busca de resultados reais.',
      image: '🍎',
      features: [
        'Planos alimentares personalizados',
        'Acompanhamento em tempo real',
        'Chat integrado com seu nutricionista'
      ]
    },
    {
      title: 'Acompanhe seu Progresso 📊',
      description: 'Registre suas medidas, peso e veja sua evolução através de gráficos interativos.',
      image: '📈',
      features: [
        'Gráficos de evolução',
        'Histórico completo',
        'Metas personalizadas'
      ]
    },
    {
      title: 'Comunicação Direta 💬',
      description: 'Tire dúvidas, compartilhe exames e receba orientações diretamente do seu nutricionista.',
      image: '💬',
      features: [
        'Chat em tempo real',
        'Envio de fotos e documentos',
        'Notificações instantâneas'
      ]
    },
    {
      title: 'Tudo em um Só Lugar 🎯',
      description: 'Acesse seus planos, consultas, exames e muito mais de forma organizada e prática.',
      image: '✨',
      features: [
        'Calendário de refeições',
        'Lembretes automáticos',
        'Acesso multiplataforma'
      ]
    }
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      navigate('/register-patient');
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = () => {
    navigate('/register-patient');
  };

  return (
    <div className="onboarding-page">
      <div className="container">
        <button className="skip-btn" onClick={handleSkip}>
          Pular
        </button>

        <div className="onboarding-card">
          <div className="step-indicator">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`step-dot ${index === currentStep ? 'active' : ''} ${index < currentStep ? 'completed' : ''}`}
                onClick={() => setCurrentStep(index)}
              >
                {index < currentStep && <Check size={12} />}
              </div>
            ))}
          </div>

          <div className="step-content">
            <div className="step-image">{steps[currentStep].image}</div>
            <h1>{steps[currentStep].title}</h1>
            <p className="step-description">{steps[currentStep].description}</p>

            <div className="features-list">
              {steps[currentStep].features.map((feature, idx) => (
                <div key={idx} className="feature-item">
                  <div className="feature-icon">
                    <Check size={16} />
                  </div>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="navigation-buttons">
            <Button
              variant="outline"
              icon={<ChevronLeft size={18} />}
              onClick={handlePrev}
              disabled={currentStep === 0}
            >
              Anterior
            </Button>
            <Button
              variant="primary"
              icon={<ChevronRight size={18} />}
              onClick={handleNext}
            >
              {currentStep === steps.length - 1 ? 'Começar' : 'Próximo'}
            </Button>
          </div>
        </div>

        <div className="onboarding-footer">
          <p>Já tem uma conta? <a href="/login">Fazer login</a></p>
        </div>
      </div>
    </div>
  );
}
