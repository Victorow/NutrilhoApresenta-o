import { useState } from 'react';
import { FileText, Download, Eye, Upload, Calendar, User } from 'lucide-react';
import Button from '../../components/Button';
import './ExamViewer.css';

interface Exam {
  id: string;
  name: string;
  type: string;
  date: string;
  uploadedBy: string;
  fileSize: string;
  notes?: string;
}

export default function ExamViewer() {
  const [selectedExam, setSelectedExam] = useState<Exam | null>(null);
  const [exams] = useState<Exam[]>([
    {
      id: '1',
      name: 'Hemograma Completo',
      type: 'PDF',
      date: '2024-11-15',
      uploadedBy: 'Dra. Ana Carolina',
      fileSize: '2.3 MB',
      notes: 'Resultados dentro da normalidade. Hemoglobina em níveis adequados.'
    },
    {
      id: '2',
      name: 'Perfil Lipídico',
      type: 'PDF',
      date: '2024-11-10',
      uploadedBy: 'Você',
      fileSize: '1.8 MB',
      notes: 'Colesterol LDL um pouco elevado. Seguir recomendações da nutricionista.'
    },
    {
      id: '3',
      name: 'Glicemia de Jejum',
      type: 'PDF',
      date: '2024-10-28',
      uploadedBy: 'Dra. Ana Carolina',
      fileSize: '1.2 MB'
    },
    {
      id: '4',
      name: 'Vitamina D',
      type: 'PDF',
      date: '2024-10-15',
      uploadedBy: 'Você',
      fileSize: '980 KB',
      notes: 'Nível baixo de vitamina D. Suplementação prescrita.'
    }
  ]);

  return (
    <div className="exam-viewer-page">
      <div className="container">
        <div className="page-header">
          <div>
            <h1>Meus Exames</h1>
            <p className="page-subtitle">Visualize e gerencie seus exames e resultados</p>
          </div>
          <Button variant="primary" icon={<Upload size={18} />}>
            Enviar Exame
          </Button>
        </div>

        <div className="exam-layout">
          <div className="exams-list">
            <h2>Exames Recentes</h2>
            {exams.map(exam => (
              <div
                key={exam.id}
                className={`exam-card ${selectedExam?.id === exam.id ? 'selected' : ''}`}
                onClick={() => setSelectedExam(exam)}
              >
                <div className="exam-icon">
                  <FileText size={24} />
                </div>
                <div className="exam-info">
                  <h3>{exam.name}</h3>
                  <div className="exam-meta">
                    <span className="exam-date">
                      <Calendar size={14} />
                      {new Date(exam.date).toLocaleDateString('pt-BR')}
                    </span>
                    <span className="exam-uploader">
                      <User size={14} />
                      {exam.uploadedBy}
                    </span>
                  </div>
                  <span className="exam-size">{exam.fileSize}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="exam-viewer">
            {selectedExam ? (
              <>
                <div className="viewer-header">
                  <div>
                    <h2>{selectedExam.name}</h2>
                    <div className="viewer-meta">
                      <span>
                        <Calendar size={16} />
                        {new Date(selectedExam.date).toLocaleDateString('pt-BR', {
                          day: '2-digit',
                          month: 'long',
                          year: 'numeric'
                        })}
                      </span>
                      <span>
                        <User size={16} />
                        Enviado por {selectedExam.uploadedBy}
                      </span>
                    </div>
                  </div>
                  <div className="viewer-actions">
                    <Button variant="outline" icon={<Eye size={18} />}>
                      Visualizar
                    </Button>
                    <Button variant="primary" icon={<Download size={18} />}>
                      Baixar
                    </Button>
                  </div>
                </div>

                <div className="viewer-content">
                  <div className="pdf-placeholder">
                    <FileText size={64} />
                    <p>Pré-visualização do arquivo PDF</p>
                    <p className="pdf-info">{selectedExam.name} • {selectedExam.fileSize}</p>
                    <Button variant="primary" icon={<Eye size={18} />}>
                      Abrir Visualizador
                    </Button>
                  </div>
                </div>

                {selectedExam.notes && (
                  <div className="exam-notes">
                    <h3>Observações</h3>
                    <p>{selectedExam.notes}</p>
                  </div>
                )}
              </>
            ) : (
              <div className="empty-viewer">
                <FileText size={64} />
                <h3>Nenhum exame selecionado</h3>
                <p>Selecione um exame da lista para visualizar</p>
              </div>
            )}
          </div>
        </div>

        <div className="upload-card card">
          <h3>Enviar Novo Exame</h3>
          <p>Compartilhe seus exames médicos com seu nutricionista</p>
          <div className="upload-area">
            <Upload size={48} />
            <p>Arraste arquivos aqui ou clique para selecionar</p>
            <span>PDF, JPG ou PNG • Máximo 10MB</span>
          </div>
        </div>
      </div>
    </div>
  );
}
