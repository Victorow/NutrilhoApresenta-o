import { useState, useRef, useEffect } from 'react';
import { Send, Paperclip, Image, Smile, Phone, Video, MoreVertical } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import Button from '../../components/Button';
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
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', sender: 'other', text: 'Olá! Como você está se sentindo hoje?', time: '10:30', status: 'read' },
    { id: '2', sender: 'me', text: 'Oi! Estou me sentindo muito bem, obrigado!', time: '10:32', status: 'read' },
    { id: '3', sender: 'other', text: 'Que ótimo! Vi que você registrou seu peso hoje. Parabéns pelo progresso! 🎉', time: '10:33', status: 'read' },
    { id: '4', sender: 'me', text: 'Sim! Estou muito animado com os resultados', time: '10:35', status: 'read' },
    { id: '5', sender: 'other', text: 'Continue assim! Você está seguindo o plano alimentar direitinho?', time: '10:36', status: 'read' },
    { id: '6', sender: 'me', text: 'Sim, estou seguindo certinho. Só tive dificuldade com o lanche da tarde ontem', time: '10:38', status: 'delivered' },
  ]);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      sender: 'me',
      text: message,
      time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      status: 'sent',
    };

    setMessages([...messages, newMessage]);
    setMessage('');
    inputRef.current?.focus();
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
