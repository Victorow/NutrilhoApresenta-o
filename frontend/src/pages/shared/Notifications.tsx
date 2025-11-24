import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Check, CheckCheck, Trash2, Filter, ArrowLeft } from 'lucide-react';
import Button from '../../components/Button';
import './Notifications.css';

interface Notification {
  id: string;
  type: 'success' | 'info' | 'warning' | 'message';
  title: string;
  message: string;
  time: string;
  read: boolean;
}

export default function Notifications() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<'all' | 'unread'>('all');
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'success',
      title: 'Meta alcançada!',
      message: 'Parabéns! Você atingiu sua meta de peso desta semana.',
      time: '5 min atrás',
      read: false,
    },
    {
      id: '2',
      type: 'info',
      title: 'Novo plano alimentar',
      message: 'Seu nutricionista criou um novo plano alimentar para você.',
      time: '1 hora atrás',
      read: false,
    },
    {
      id: '3',
      type: 'warning',
      title: 'Lembrete de consulta',
      message: 'Você tem uma consulta agendada para amanhã às 14:00.',
      time: '3 horas atrás',
      read: true,
    },
    {
      id: '4',
      type: 'message',
      title: 'Nova mensagem',
      message: 'Dra. Ana Carolina enviou uma mensagem para você.',
      time: '1 dia atrás',
      read: true,
    },
    {
      id: '5',
      type: 'info',
      title: 'Registro de peso',
      message: 'Não esqueça de registrar seu peso semanal.',
      time: '2 dias atrás',
      read: true,
    },
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;
  const filteredNotifications = filter === 'unread' 
    ? notifications.filter(n => !n.read)
    : notifications;

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'success': return '✓';
      case 'info': return 'ℹ';
      case 'warning': return '⚠';
      case 'message': return '💬';
      default: return '📬';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'success': return '#7ED957';
      case 'info': return '#6BB6D6';
      case 'warning': return '#FFB84D';
      case 'message': return '#8B5CF6';
      default: return '#64748B';
    }
  };

  return (
    <div className="notifications-page">
      <div className="container">
        <div className="page-header">
          <div>
            <h1>Notificações</h1>
            <p className="page-subtitle">
              {unreadCount > 0 
                ? `Você tem ${unreadCount} notificação${unreadCount > 1 ? 'ões' : ''} não lida${unreadCount > 1 ? 's' : ''}`
                : 'Todas as notificações foram lidas'}
            </p>
          </div>
          <div className="header-actions">
            <Button 
              variant="outline"
              icon={<ArrowLeft size={18} />}
              onClick={() => navigate(-1)}
            >
              Voltar
            </Button>
            <Button 
              variant="outline"
              icon={<Filter size={18} />}
              onClick={() => setFilter(filter === 'all' ? 'unread' : 'all')}
            >
              {filter === 'all' ? 'Mostrar não lidas' : 'Mostrar todas'}
            </Button>
            {unreadCount > 0 && (
              <Button 
                variant="primary"
                icon={<CheckCheck size={18} />}
                onClick={markAllAsRead}
              >
                Marcar todas como lidas
              </Button>
            )}
          </div>
        </div>

        {filteredNotifications.length === 0 ? (
          <div className="empty-state card">
            <Bell size={64} />
            <h2>Nenhuma notificação</h2>
            <p>Você está em dia com todas as suas notificações!</p>
          </div>
        ) : (
          <div className="notifications-list">
            {filteredNotifications.map(notification => (
              <div 
                key={notification.id} 
                className={`notification-item card ${!notification.read ? 'unread' : ''}`}
              >
                <div 
                  className="notification-icon"
                  style={{ background: getTypeColor(notification.type) }}
                >
                  {getTypeIcon(notification.type)}
                </div>
                <div className="notification-content">
                  <div className="notification-header">
                    <h3>{notification.title}</h3>
                    {!notification.read && <span className="unread-dot"></span>}
                  </div>
                  <p>{notification.message}</p>
                  <span className="notification-time">{notification.time}</span>
                </div>
                <div className="notification-actions">
                  {!notification.read && (
                    <button 
                      className="notification-btn"
                      onClick={() => markAsRead(notification.id)}
                      title="Marcar como lida"
                    >
                      <Check size={18} />
                    </button>
                  )}
                  <button 
                    className="notification-btn delete"
                    onClick={() => deleteNotification(notification.id)}
                    title="Excluir"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
