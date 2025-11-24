import { useState, useRef, useEffect } from 'react';
import { Send, Paperclip, Image, Smile, Phone, Video, MoreVertical } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { MessageRepository, PatientRepository, NutritionistRepository } from '../../database';
import Button from '../../components/Button';
import { useToast } from '../../hooks/useToast';
import './Chat.css';

interface Message {
  id: string;
  sender: 'me' | 'other';
  text: string;
  time: string;
  status?: 'sent' | 'delivered' | 'read';
}

export default function Chat() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [otherUserId, setOtherUserId] = useState<string | null>(null);

  useEffect(() => {
    loadMessages();
  }, [user]);

  const loadMessages = async () => {
    if (!user?.id) return;

    try {
      // Determinar o outro usuário (nutricionista ou paciente)
      let otherId: string | null = null;
      if (user.role === 'patient') {
        const patientData = PatientRepository.findByUserId(user.id);
        if (patientData?.nutritionist_id) {
          const nutritionistData = NutritionistRepository.findById(patientData.nutritionist_id);
          otherId = nutritionistData?.user_id || null;
        }
      } else if (user.role === 'nutritionist') {
        // Pegar primeiro paciente para demo
        const nutritionistData = NutritionistRepository.findByUserId(user.id);
        if (nutritionistData) {
          const patients = PatientRepository.findByNutritionistId(nutritionistData.id);
          if (patients.length > 0) {
            otherId = patients[0].user_id;
          }
        }
      }

      setOtherUserId(otherId);

      if (!otherId) {
        setMessages([]);
        return;
      }

      // Carregar mensagens
      const allMessages = MessageRepository.findConversation(user.id, otherId);
      const formattedMessages: Message[] = allMessages.map((m: any) => {
        const isRead = (m.is_read === 1 || m.read === 1);
        return {
          id: m.id,
          sender: (m.sender_id === user.id ? 'me' : 'other') as 'me' | 'other',
          text: m.content,
          time: new Date(m.timestamp || m.created_at).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
          status: (isRead ? 'read' : 'delivered') as 'sent' | 'delivered' | 'read'
        };
      });

      setMessages(formattedMessages);

      // Marcar mensagens como lidas
      for (const m of allMessages) {
        const isRead = (m.is_read === 1 || m.read === 1);
        if (m.receiver_id === user.id && !isRead) {
          MessageRepository.markAsRead(m.id);
        }
      }
    } catch (error) {
      // Erro silencioso ao carregar mensagens
    }
  };
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || !user?.id || !otherUserId) return;

    try {
      const messageId = MessageRepository.create({
        sender_id: user.id,
        receiver_id: otherUserId,
        content: message,
        read: 0
      });

      const newMessage: Message = {
        id: messageId,
        sender: 'me',
        text: message,
        time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        status: 'sent',
      };

      setMessages([...messages, newMessage]);
      setMessage('');
      inputRef.current?.focus();
    } catch (error) {
      showToast('Erro ao enviar mensagem', 'error');
    }
  };

  const otherUser = user?.role === 'patient' 
    ? { name: 'Dra. Ana Carolina', role: 'Nutricionista', avatar: 'AC' }
    : { name: 'João Silva', role: 'Paciente', avatar: 'JS' };

  return (
    <div className="chat-page">
      <div className="chat-container">
        <div className="chat-header">
          <div className="chat-user-info">
            <div className="chat-avatar">{otherUser.avatar}</div>
            <div className="chat-user-details">
              <h2>{otherUser.name}</h2>
              <span className="user-status">
                <span className="status-dot online"></span>
                Online
              </span>
            </div>
          </div>
          <div className="chat-actions">
            <button className="chat-action-btn">
              <Phone size={20} />
            </button>
            <button className="chat-action-btn">
              <Video size={20} />
            </button>
            <button className="chat-action-btn">
              <MoreVertical size={20} />
            </button>
          </div>
        </div>

        <div className="chat-messages">
          {messages.map(msg => (
            <div key={msg.id} className={`message ${msg.sender}`}>
              <div className="message-content">
                <p>{msg.text}</p>
                <div className="message-meta">
                  <span className="message-time">{msg.time}</span>
                  {msg.sender === 'me' && msg.status && (
                    <span className={`message-status ${msg.status}`}>
                      {msg.status === 'sent' && '✓'}
                      {msg.status === 'delivered' && '✓✓'}
                      {msg.status === 'read' && '✓✓'}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <form className="chat-input-container" onSubmit={handleSend}>
          <button type="button" className="attach-btn" title="Anexar arquivo">
            <Paperclip size={20} />
          </button>
          <button type="button" className="attach-btn" title="Enviar imagem">
            <Image size={20} />
          </button>
          <input
            ref={inputRef}
            type="text"
            className="chat-input"
            placeholder="Digite sua mensagem..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <button type="button" className="emoji-btn" title="Emoji">
            <Smile size={20} />
          </button>
          <Button 
            type="submit" 
            variant="primary"
            icon={<Send size={18} />}
            disabled={!message.trim()}
          >
            Enviar
          </Button>
        </form>
      </div>
    </div>
  );
}
