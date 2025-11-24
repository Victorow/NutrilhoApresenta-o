import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Check, CheckCheck, Trash2, Filter, ArrowLeft } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { NotificationRepository } from '../../database';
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
  const { user } = useAuth();
  const [filter, setFilter] = useState<'all' | 'unread'>('all');
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    loadNotifications();
  }, [user]);

  const loadNotifications = async () => {
    if (!user?.id) return;

    try {
      const notificationsData = await NotificationRepository.findByUserId(user.id);
      const formattedNotifications = notificationsData.map((n: any) => {
        const now = new Date();
        const created = new Date(n.created_at);
        const diffMs = now.getTime() - created.getTime();
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMs / 3600000);
        const diffDays = Math.floor(diffMs / 86400000);

        let timeAgo = '';
        if (diffMins < 60) timeAgo = `${diffMins} min atrás`;
        else if (diffHours < 24) timeAgo = `${diffHours} hora${diffHours > 1 ? 's' : ''} atrás`;
        else timeAgo = `${diffDays} dia${diffDays > 1 ? 's' : ''} atrás`;

        return {
          id: n.id,
          type: n.type.toLowerCase() as 'success' | 'info' | 'warning' | 'message',
          title: n.title,
          message: n.message,
          time: timeAgo,
          read: n.is_read
        };
      });

      setNotifications(formattedNotifications);
    } catch (error) {
      console.error('Erro ao carregar notificações:', error);
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;
  const filteredNotifications = filter === 'unread' 
    ? notifications.filter(n => !n.read)
    : notifications;

  const markAsRead = async (id: string) => {
    try {
      await NotificationRepository.markAsRead(id);
      setNotifications(notifications.map(n => 
        n.id === id ? { ...n, read: true } : n
      ));
    } catch (error) {
      console.error('Erro ao marcar como lida:', error);
    }
  };

  const markAllAsRead = async () => {
    try {
      for (const n of notifications) {
        if (!n.read) {
          await NotificationRepository.markAsRead(n.id);
        }
      }
      setNotifications(notifications.map(n => ({ ...n, read: true })));
    } catch (error) {
      console.error('Erro ao marcar todas como lidas:', error);
    }
  };

  const deleteNotification = async (id: string) => {
    try {
      await NotificationRepository.delete(id);
      setNotifications(notifications.filter(n => n.id !== id));
    } catch (error) {
      console.error('Erro ao deletar notificação:', error);
    }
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
