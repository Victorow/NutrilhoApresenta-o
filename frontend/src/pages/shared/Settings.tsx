import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Lock, Globe, Moon, Shield, Database, HelpCircle, ArrowLeft, Trash2 } from 'lucide-react';
import Button from '../../components/Button';
import { exportDatabaseFile } from '../../database';
import './Settings.css';

export default function Settings() {
  const navigate = useNavigate();
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    weeklyReport: false,
    darkMode: false,
    language: 'pt-BR',
    dataSharing: false,
    analytics: true,
  });

  const handleToggle = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    console.log('Configurações salvas:', settings);
    alert('Configurações salvas com sucesso!');
  };

  const handleResetDatabase = () => {
    const confirmation = window.confirm(
      '⚠️ ATENÇÃO: Esta ação irá apagar TODOS os dados do aplicativo de forma permanente!\n\n' +
      'Isso inclui:\n' +
      '• Todos os alimentos cadastrados\n' +
      '• Todos os pacientes\n' +
      '• Todos os planos alimentares\n' +
      '• Todo o histórico de progresso\n' +
      '• Todas as consultas e mensagens\n\n' +
      'Esta ação NÃO pode ser desfeita.\n\n' +
      'Deseja continuar?'
    );
    
    if (confirmation) {
      const secondConfirmation = window.confirm(
        'Tem CERTEZA ABSOLUTA?\n\nÚltima chance para cancelar!'
      );
      
      if (secondConfirmation) {
        try {
          localStorage.clear();
          alert('✅ Todos os dados foram apagados com sucesso!\n\nO aplicativo será recarregado.');
          window.location.reload();
        } catch (error) {
          console.error('Erro ao limpar dados:', error);
          alert('Erro ao limpar dados. Tente novamente.');
        }
      }
    }
  };

  const handleExportDatabase = () => {
    try {
      exportDatabaseFile();
      alert('✅ Backup do banco de dados baixado com sucesso!');
    } catch (error) {
      console.error('Erro ao exportar banco:', error);
      alert('Erro ao exportar banco de dados.');
    }
  };

  return (
    <div className="settings-page">
      <div className="container">
        <div className="page-header">
          <div>
            <h1>Configurações</h1>
            <p className="page-subtitle">Personalize sua experiência no Nutrilho</p>
          </div>
          <Button variant="outline" onClick={() => navigate(-1)} icon={<ArrowLeft size={18} />}>
            Voltar
          </Button>
        </div>

        <div className="settings-grid">
          {/* Notificações */}
          <div className="settings-card card">
            <div className="settings-card-header">
              <Bell size={24} />
              <h2>Notificações</h2>
            </div>
            <div className="settings-list">
              <div className="setting-item">
                <div className="setting-info">
                  <h3>Notificações por E-mail</h3>
                  <p>Receba atualizações importantes por e-mail</p>
                </div>
                <label className="toggle">
                  <input
                    type="checkbox"
                    checked={settings.emailNotifications}
                    onChange={() => handleToggle('emailNotifications')}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <h3>Notificações Push</h3>
                  <p>Receba alertas no dispositivo</p>
                </div>
                <label className="toggle">
                  <input
                    type="checkbox"
                    checked={settings.pushNotifications}
                    onChange={() => handleToggle('pushNotifications')}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <h3>Relatório Semanal</h3>
                  <p>Receba um resumo semanal do seu progresso</p>
                </div>
                <label className="toggle">
                  <input
                    type="checkbox"
                    checked={settings.weeklyReport}
                    onChange={() => handleToggle('weeklyReport')}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>
          </div>

          {/* Aparência */}
          <div className="settings-card card">
            <div className="settings-card-header">
              <Moon size={24} />
              <h2>Aparência</h2>
            </div>
            <div className="settings-list">
              <div className="setting-item">
                <div className="setting-info">
                  <h3>Modo Escuro</h3>
                  <p>Ativar tema escuro para a interface</p>
                </div>
                <label className="toggle">
                  <input
                    type="checkbox"
                    checked={settings.darkMode}
                    onChange={() => handleToggle('darkMode')}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <h3>Idioma</h3>
                  <p>Selecione o idioma da plataforma</p>
                </div>
                <select 
                  className="setting-select"
                  value={settings.language}
                  onChange={(e) => setSettings({...settings, language: e.target.value})}
                >
                  <option value="pt-BR">Português (Brasil)</option>
                  <option value="en">English</option>
                  <option value="es">Español</option>
                </select>
              </div>
            </div>
          </div>

          {/* Privacidade */}
          <div className="settings-card card">
            <div className="settings-card-header">
              <Shield size={24} />
              <h2>Privacidade e Segurança</h2>
            </div>
            <div className="settings-list">
              <div className="setting-item">
                <div className="setting-info">
                  <h3>Compartilhamento de Dados</h3>
                  <p>Permitir compartilhamento para melhorar o serviço</p>
                </div>
                <label className="toggle">
                  <input
                    type="checkbox"
                    checked={settings.dataSharing}
                    onChange={() => handleToggle('dataSharing')}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <h3>Análise de Uso</h3>
                  <p>Ajude-nos a melhorar com dados anônimos</p>
                </div>
                <label className="toggle">
                  <input
                    type="checkbox"
                    checked={settings.analytics}
                    onChange={() => handleToggle('analytics')}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="setting-item">
                <Button variant="outline" icon={<Lock size={18} />}>
                  Alterar Senha
                </Button>
              </div>

              <div className="setting-item">
                <Button variant="outline" icon={<Database size={18} />} onClick={handleExportDatabase}>
                  Baixar Backup do Banco de Dados
                </Button>
              </div>
              
              <div className="setting-item" style={{ marginTop: '20px', paddingTop: '20px', borderTop: '2px solid #ff4444' }}>
                <div style={{ marginBottom: '10px' }}>
                  <h3 style={{ color: '#ff4444', marginBottom: '5px' }}>⚠️ Zona de Perigo</h3>
                  <p style={{ fontSize: '13px', color: '#666' }}>Esta ação não pode ser desfeita</p>
                </div>
                <Button 
                  variant="outline" 
                  icon={<Trash2 size={18} />}
                  onClick={handleResetDatabase}
                  style={{ 
                    borderColor: '#ff4444', 
                    color: '#ff4444',
                    width: '100%'
                  }}
                >
                  Limpar Todos os Dados do Aplicativo
                </Button>
              </div>
            </div>
          </div>

          {/* Sobre */}
          <div className="settings-card card">
            <div className="settings-card-header">
              <HelpCircle size={24} />
              <h2>Sobre e Ajuda</h2>
            </div>
            <div className="settings-list">
              <div className="setting-item info-item">
                <Globe size={20} />
                <div className="setting-info">
                  <h3>Versão</h3>
                  <p>1.0.0 (Build 2024.11)</p>
                </div>
              </div>

              <div className="setting-item">
                <Button variant="ghost" fullWidth>
                  Termos de Uso
                </Button>
              </div>

              <div className="setting-item">
                <Button variant="ghost" fullWidth>
                  Política de Privacidade
                </Button>
              </div>

              <div className="setting-item">
                <Button variant="ghost" fullWidth>
                  Central de Ajuda
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="settings-actions">
          <Button variant="outline">
            Restaurar Padrões
          </Button>
          <Button variant="primary" onClick={handleSave}>
            Salvar Alterações
          </Button>
        </div>
      </div>
    </div>
  );
}
