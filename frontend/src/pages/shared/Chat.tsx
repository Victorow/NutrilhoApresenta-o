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
      let otherId = null;
      if (user.role === 'patient' && user.patientId) {
        const patientData = await PatientRepository.findById(user.patientId);
        if (patientData?.nutritionist_id) {
          const nutritionistData = await NutritionistRepository.findById(patientData.nutritionist_id);
          otherId = nutritionistData?.user_id;
        }
      } else if (user.role === 'nutritionist' && user.nutritionistId) {
        // Pegar primeiro paciente para demo
        const patients = await PatientRepository.findByNutritionistId(user.nutritionistId);
        if (patients.length > 0) {
          otherId = patients[0].user_id;
        }
      }

      setOtherUserId(otherId);

      if (!otherId) {
        setMessages([]);
        return;
      }

      // Carregar mensagens
      const allMessages = await MessageRepository.findConversation(user.id, otherId);
      const formattedMessages = allMessages.map((m: any) => ({
        id: m.id,
        sender: m.sender_id === user.id ? 'me' : 'other',
        text: m.content,
        time: new Date(m.created_at).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        status: m.is_read ? 'read' : 'delivered'
      }));

      setMessages(formattedMessages);

      // Marcar mensagens como lidas
      for (const m of allMessages) {
        if (m.receiver_id === user.id && !m.is_read) {
          await MessageRepository.markAsRead(m.id);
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
      const createdMessage = await MessageRepository.create({
        sender_id: user.id,
        receiver_id: otherUserId,
        content: message,
        is_read: false
      });

      const newMessage: Message = {
        id: createdMessage.id,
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
