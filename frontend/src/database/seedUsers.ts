/**
 * Script para popular banco de dados e criar usuários específicos
 */

import db from './dbService';
import { UserRepository, PatientRepository, NutritionistRepository, FoodRepository } from './repositories';
import { TACO_FOODS } from '../services/tacoData';

/**
 * Cria os usuários solicitados
 */
export const createUsers = async (): Promise<void> => {
  try {
    console.log('👥 Criando usuários...');

    // Senha: V!ctor01 (será armazenada como texto simples no SQLite)
    const password = 'V!ctor01';

    // Verifica se usuários já existem
    const existingVictor = UserRepository.findByEmail('victor@gmail.com');
    const existingNutri = UserRepository.findByEmail('nutri@gmail.com');

    let victorId: string;
    let nutriId: string;

    // Usuário 1: victor@gmail.com (PACIENTE)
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
      console.log('✅ Usuário victor@gmail.com criado (PACIENTE)');

      // Criar perfil de paciente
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
      console.log('✅ Perfil de paciente criado para Victor');
    } else {
      console.log('ℹ️ Usuário victor@gmail.com já existe');
      victorId = existingVictor.id;
    }

    // Usuário 2: nutri@gmail.com (NUTRICIONISTA)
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
      console.log('✅ Usuário nutri@gmail.com criado (NUTRICIONISTA)');

      // Criar perfil de nutricionista
      NutritionistRepository.create({
        user_id: nutriId,
        crn: 'CRN-3/12345',
        specialty: 'Nutrição Esportiva e Emagrecimento',
        bio: 'Nutricionista especializada em nutrição esportiva, emagrecimento saudável e reeducação alimentar. Atendimento personalizado focado em resultados.',
        years_experience: 8,
        education: 'Graduação em Nutrição - USP, Pós-graduação em Nutrição Esportiva',
        consultation_price: 150.00,
        accepts_new_patients: 1
      });
      console.log('✅ Perfil de nutricionista criado');

      // Associar Victor como paciente da nutricionista (se Victor existe)
      if (victorId) {
        const victorPatient = PatientRepository.findByUserId(victorId);
        if (victorPatient) {
          PatientRepository.update(victorPatient.id, {
            nutritionist_id: nutriId
          });
          console.log('✅ Victor associado à nutricionista');
        }
      }
    } else {
      console.log('ℹ️ Usuário nutri@gmail.com já existe');
      nutriId = existingNutri.id;
    }

    db.saveDatabase();
    console.log('💾 Usuários salvos no banco');
  } catch (error) {
    console.error('❌ Erro ao criar usuários:', error);
    throw error;
  }
};

/**
 * Popula banco com alimentos da TACO
 */
export const populateTacoFoods = async (): Promise<void> => {
  try {
    console.log('🍎 Populando banco com alimentos TACO...');

    // Verifica se já existem alimentos
    const existingFoods = FoodRepository.findAll();
    if (existingFoods.length > 50) {
      console.log(`ℹ️ Banco já possui ${existingFoods.length} alimentos, pulando import TACO`);
      return;
    }

    let imported = 0;
    for (const tacoFood of TACO_FOODS) {
      // Verifica se já existe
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
    console.log(`✅ ${imported} alimentos TACO importados`);
  } catch (error) {
    console.error('❌ Erro ao importar alimentos TACO:', error);
    throw error;
  }
};

/**
 * Alimentos básicos adicionais
 */
const basicFoods = [
  {
    name: 'Água',
    category: 'Bebidas',
    serving_size: 200,
    unit: 'ml',
    calories: 0,
    protein: 0,
    carbs: 0,
    fats: 0,
    fiber: 0,
    sodium: 0,
    description: 'Água potável',
    is_local: 1
  },
  {
    name: 'Café sem açúcar',
    category: 'Bebidas',
    serving_size: 150,
    unit: 'ml',
    calories: 2,
    protein: 0.1,
    carbs: 0,
    fats: 0,
    fiber: 0,
    sodium: 2,
    description: 'Café coado sem açúcar',
    is_local: 1
  },
  {
    name: 'Chá verde',
    category: 'Bebidas',
    serving_size: 200,
    unit: 'ml',
    calories: 0,
    protein: 0,
    carbs: 0,
    fats: 0,
    fiber: 0,
    sodium: 1,
    description: 'Chá verde sem açúcar',
    is_local: 1
  }
];

/**
 * Popula alimentos básicos
 */
export const populateBasicFoods = async (): Promise<void> => {
  try {
    console.log('🥤 Adicionando alimentos básicos...');

    let added = 0;
    const existingFoods = FoodRepository.findAll();

    for (const food of basicFoods) {
      const existing = existingFoods.find(f => 
        f.name.toLowerCase() === food.name.toLowerCase()
      );

      if (!existing) {
        FoodRepository.create(food);
        added++;
      }
    }

    db.saveDatabase();
    console.log(`✅ ${added} alimentos básicos adicionados`);
  } catch (error) {
    console.error('❌ Erro ao adicionar alimentos básicos:', error);
    throw error;
  }
};

/**
 * Executa seed completo
 */
export const fullSeed = async (): Promise<void> => {
  console.log('🌱 Iniciando seed completo do banco...\n');

  try {
    await createUsers();
    console.log('');
    
    await populateTacoFoods();
    console.log('');
    
    await populateBasicFoods();
    console.log('');

    const users = UserRepository.findAll();
    const foods = FoodRepository.findAll();

    console.log('✅ Seed completo finalizado!');
    console.log(`📊 Estatísticas:`);
    console.log(`   - ${users.length} usuários`);
    console.log(`   - ${foods.length} alimentos`);
    console.log('');
    console.log('👤 Credenciais de acesso:');
    console.log('   Paciente:');
    console.log('   📧 Email: victor@gmail.com');
    console.log('   🔑 Senha: V!ctor01');
    console.log('');
    console.log('   Nutricionista:');
    console.log('   📧 Email: nutri@gmail.com');
    console.log('   🔑 Senha: V!ctor01');
  } catch (error) {
    console.error('❌ Erro no seed:', error);
    throw error;
  }
};

export default {
  createUsers,
  populateTacoFoods,
  populateBasicFoods,
  fullSeed
};
