import { useState } from 'react';
import db from '../database/dbService';
import { UserRepository, PatientRepository, NutritionistRepository, FoodRepository } from '../database/repositories';
import { TACO_FOODS } from '../services/tacoData';
import './SeedPage.css';

interface LogEntry {
  message: string;
  type: 'info' | 'success' | 'error';
}

export default function SeedPage() {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const log = (message: string, type: LogEntry['type'] = 'info') => {
    setLogs(prev => [...prev, { message, type }]);
  };

  const runSeed = async () => {
    setIsRunning(true);
    setIsComplete(false);
    setLogs([]);

    try {
      log('🔧 Inicializando banco de dados...', 'info');
      await db.initialize();
      log('✅ Banco inicializado', 'success');
      log('', 'info');

      // Criar usuários
      log('👥 Criando usuários...', 'info');
      const password = 'V!ctor01';

      const existingVictor = UserRepository.findByEmail('victor@gmail.com');
      const existingNutri = UserRepository.findByEmail('nutri@gmail.com');

      let victorId: string;
      let nutriId: string;

      // Paciente
      if (!existingVictor) {
        victorId = UserRepository.create({
          name: 'Victor Oliveira',
          email: 'victor@gmail.com',
          password: password,
          role: 'PATIENT',
          status: 'APPROVED',
          email_verified: 1,
          phone: '(11) 98765-4321'
        });
        log('✅ Usuário victor@gmail.com criado (PACIENTE)', 'success');

        PatientRepository.create({
          user_id: victorId,
          age: 28,
          gender: 'Masculino',
          date_of_birth: '1996-05-15',
          current_weight: 82.5,
          target_weight: 75.0,
          height: 1.78,
          goal: 'Perder peso e ganhar massa muscular',
          activity_level: 'MODERATE',
          medical_conditions: 'Nenhuma',
          allergies: 'Nenhuma',
          progress_percentage: 0
        });
        log('✅ Perfil de paciente criado', 'success');
      } else {
        log('ℹ️  Usuário victor@gmail.com já existe', 'info');
        victorId = existingVictor.id;
      }

      // Nutricionista
      if (!existingNutri) {
        nutriId = UserRepository.create({
          name: 'Dra. Nutricionista Silva',
          email: 'nutri@gmail.com',
          password: password,
          role: 'NUTRITIONIST',
          status: 'APPROVED',
          email_verified: 1,
          phone: '(11) 91234-5678'
        });
        log('✅ Usuário nutri@gmail.com criado (NUTRICIONISTA)', 'success');

        NutritionistRepository.create({
          user_id: nutriId,
          crn: 'CRN-3/12345',
          specialty: 'Nutrição Esportiva e Emagrecimento',
          bio: 'Nutricionista especializada em nutrição esportiva, emagrecimento saudável e reeducação alimentar.',
          years_experience: 8,
          education: 'Graduação em Nutrição - USP, Pós-graduação em Nutrição Esportiva',
          consultation_price: 150.00,
          accepts_new_patients: 1
        });
        log('✅ Perfil de nutricionista criado', 'success');

        // Associar Victor à nutricionista
        if (victorId) {
          const victorPatient = PatientRepository.findByUserId(victorId);
          if (victorPatient) {
            PatientRepository.update(victorPatient.id, {
              nutritionist_id: nutriId
            });
            log('✅ Victor associado à nutricionista', 'success');
          }
        }
      } else {
        log('ℹ️  Usuário nutri@gmail.com já existe', 'info');
        nutriId = existingNutri.id;
      }

      db.saveDatabase();
      log('', 'info');

      // Importar alimentos TACO
      log('🍎 Importando alimentos TACO...', 'info');
      const existingFoods = FoodRepository.findAll();

      if (existingFoods.length > 50) {
        log(`ℹ️  Banco já possui ${existingFoods.length} alimentos`, 'info');
      } else {
        let imported = 0;
        for (const tacoFood of TACO_FOODS) {
          const existing = existingFoods.find(f => 
            f.name.toLowerCase() === tacoFood.name.toLowerCase()
          );

          if (!existing) {
            FoodRepository.create({
              name: tacoFood.name,
              category: tacoFood.category,
              serving_size: 100,
              unit: 'g',
              calories: tacoFood.energy_kcal,
              protein: tacoFood.protein_g,
              carbs: tacoFood.carbs_g,
              fats: tacoFood.fats_g,
              fiber: tacoFood.fiber_g,
              sodium: 0,
              description: `Alimento da Tabela TACO - ${tacoFood.category}`,
              is_local: 0
            });
            imported++;
          }
        }
        db.saveDatabase();
        log(`✅ ${imported} alimentos TACO importados`, 'success');
      }

      log('', 'info');

      // Estatísticas finais
      const users = UserRepository.findAll();
      const foods = FoodRepository.findAll();

      log('✅ Seed completo finalizado!', 'success');
      log(`📊 Estatísticas:`, 'info');
      log(`   - ${users.length} usuários`, 'info');
      log(`   - ${foods.length} alimentos`, 'info');

      setIsComplete(true);
    } catch (error: any) {
      log(`❌ Erro ao executar seed: ${error.message}`, 'error');
      console.error(error);
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="seed-page">
      <div className="seed-container">
        <h1>🌱 Nutrilho - Seed Database</h1>
        <p className="subtitle">Popular banco de dados com usuários e alimentos</p>
        
        <button 
          onClick={runSeed} 
          disabled={isRunning}
          className="seed-button"
        >
          {isRunning ? 'Executando...' : isComplete ? 'Seed Concluído ✓' : 'Executar Seed'}
        </button>

        {logs.length > 0 && (
          <div className="seed-output">
            {logs.map((log, index) => (
              <div key={index} className={`log-entry log-${log.type}`}>
                {log.message}
              </div>
            ))}
          </div>
        )}

        {isComplete && (
          <div className="credentials">
            <h3>✅ Credenciais de Acesso</h3>
            <div className="cred-item">
              <div className="cred-label">👤 Paciente</div>
              <div className="cred-value">📧 Email: victor@gmail.com</div>
              <div className="cred-value">🔑 Senha: V!ctor01</div>
            </div>
            <div className="cred-item">
              <div className="cred-label">👨‍⚕️ Nutricionista</div>
              <div className="cred-value">📧 Email: nutri@gmail.com</div>
              <div className="cred-value">🔑 Senha: V!ctor01</div>
            </div>
            <a href="/auth" className="back-link">← Voltar para Login</a>
          </div>
        )}
      </div>
    </div>
  );
}
