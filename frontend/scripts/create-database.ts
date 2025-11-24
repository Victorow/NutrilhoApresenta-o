/**
 * Script para criar arquivo SQLite pré-populado
 * Executa: node --loader tsx scripts/create-database.ts
 */

import initSqlJs from 'sql.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function createDatabase() {
  console.log('🔄 Criando banco de dados SQLite...\n');

  // Inicializar SQL.js
  const SQL = await initSqlJs();
  const db = new SQL.Database();

  // Schema SQL
  const schema = `
    -- Tabela de usuários
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL,
      role TEXT NOT NULL CHECK (role IN ('PATIENT', 'NUTRITIONIST', 'ADMIN')),
      status TEXT NOT NULL DEFAULT 'PENDING',
      avatar TEXT,
      phone TEXT,
      email_verified INTEGER DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS nutritionists (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL UNIQUE,
      crn TEXT NOT NULL UNIQUE,
      specialty TEXT,
      bio TEXT,
      years_experience INTEGER,
      education TEXT,
      consultation_price REAL,
      accepts_new_patients INTEGER DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS patients (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL UNIQUE,
      nutritionist_id TEXT,
      age INTEGER,
      gender TEXT,
      date_of_birth TEXT,
      current_weight REAL,
      target_weight REAL,
      height REAL,
      goal TEXT,
      observations TEXT,
      medical_conditions TEXT,
      allergies TEXT,
      activity_level TEXT,
      last_consultation TEXT,
      next_consultation TEXT,
      progress_percentage INTEGER DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (nutritionist_id) REFERENCES nutritionists(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS foods (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      category TEXT,
      calories REAL,
      protein REAL,
      carbs REAL,
      fats REAL,
      fiber REAL,
      sodium REAL,
      serving_size REAL,
      unit TEXT,
      vitamins TEXT,
      minerals TEXT,
      description TEXT,
      is_local INTEGER DEFAULT 0,
      created_by TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS recipes (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT,
      instructions TEXT,
      prep_time INTEGER,
      cook_time INTEGER,
      servings INTEGER,
      category TEXT,
      difficulty TEXT,
      image_url TEXT,
      nutritionist_id TEXT,
      is_public INTEGER DEFAULT 0,
      total_calories REAL,
      total_protein REAL,
      total_carbs REAL,
      total_fats REAL,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (nutritionist_id) REFERENCES nutritionists(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS recipe_ingredients (
      id TEXT PRIMARY KEY,
      recipe_id TEXT NOT NULL,
      food_id TEXT NOT NULL,
      quantity REAL NOT NULL,
      unit TEXT,
      FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE,
      FOREIGN KEY (food_id) REFERENCES foods(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS recipe_favorites (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      recipe_id TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE,
      UNIQUE(user_id, recipe_id)
    );

    CREATE TABLE IF NOT EXISTS patient_requests (
      id TEXT PRIMARY KEY,
      patient_id TEXT NOT NULL,
      nutritionist_id TEXT NOT NULL,
      status TEXT DEFAULT 'PENDING',
      message TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE,
      FOREIGN KEY (nutritionist_id) REFERENCES nutritionists(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS meal_plans (
      id TEXT PRIMARY KEY,
      patient_id TEXT NOT NULL,
      nutritionist_id TEXT NOT NULL,
      name TEXT NOT NULL,
      description TEXT,
      start_date TEXT NOT NULL,
      end_date TEXT,
      status TEXT DEFAULT 'ACTIVE',
      total_calories REAL,
      notes TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE,
      FOREIGN KEY (nutritionist_id) REFERENCES nutritionists(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS meals (
      id TEXT PRIMARY KEY,
      meal_plan_id TEXT NOT NULL,
      name TEXT NOT NULL,
      meal_type TEXT NOT NULL,
      time TEXT,
      description TEXT,
      total_calories REAL,
      total_protein REAL,
      total_carbs REAL,
      total_fats REAL,
      day_of_week INTEGER,
      notes TEXT,
      FOREIGN KEY (meal_plan_id) REFERENCES meal_plans(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS meal_foods (
      id TEXT PRIMARY KEY,
      meal_id TEXT NOT NULL,
      food_id TEXT NOT NULL,
      quantity REAL NOT NULL,
      unit TEXT,
      calories REAL,
      protein REAL,
      carbs REAL,
      fats REAL,
      FOREIGN KEY (meal_id) REFERENCES meals(id) ON DELETE CASCADE,
      FOREIGN KEY (food_id) REFERENCES foods(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS progress_records (
      id TEXT PRIMARY KEY,
      patient_id TEXT NOT NULL,
      date TEXT NOT NULL,
      weight REAL,
      height REAL,
      waist REAL,
      hip REAL,
      arm REAL,
      thigh REAL,
      chest REAL,
      body_fat REAL,
      muscle_mass REAL,
      bmi REAL,
      notes TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS consultations (
      id TEXT PRIMARY KEY,
      patient_id TEXT NOT NULL,
      nutritionist_id TEXT NOT NULL,
      date TEXT NOT NULL,
      time TEXT NOT NULL,
      type TEXT,
      status TEXT DEFAULT 'SCHEDULED',
      notes TEXT,
      diagnosis TEXT,
      recommendations TEXT,
      next_consultation TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE,
      FOREIGN KEY (nutritionist_id) REFERENCES nutritionists(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS exams (
      id TEXT PRIMARY KEY,
      patient_id TEXT NOT NULL,
      name TEXT NOT NULL,
      type TEXT,
      date TEXT NOT NULL,
      file_url TEXT,
      results TEXT,
      observations TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS messages (
      id TEXT PRIMARY KEY,
      sender_id TEXT NOT NULL,
      receiver_id TEXT NOT NULL,
      subject TEXT,
      content TEXT NOT NULL,
      is_read INTEGER DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (receiver_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS notifications (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      title TEXT NOT NULL,
      message TEXT NOT NULL,
      type TEXT,
      is_read INTEGER DEFAULT 0,
      link TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS videos (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT,
      url TEXT NOT NULL,
      thumbnail_url TEXT,
      category TEXT,
      duration INTEGER,
      nutritionist_id TEXT,
      is_public INTEGER DEFAULT 1,
      views INTEGER DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (nutritionist_id) REFERENCES nutritionists(id) ON DELETE SET NULL
    );
  `;

  console.log('📋 Executando schema SQL...');
  db.run(schema);
  console.log('✅ Schema criado\n');

  // Dados iniciais
  console.log('👥 Inserindo usuários...');
  
  // Nutricionistas (3 profissionais)
  const nutritionists = [
    {
      id: `${Date.now()}_nutri1`,
      userId: `${Date.now()}_user_nutri1`,
      name: 'Dra. Ana Paula Silva',
      email: 'nutri@gmail.com',
      crn: 'CRN-3/12345',
      specialty: 'Nutrição Esportiva e Emagrecimento',
      bio: 'Nutricionista especializada em nutrição esportiva, emagrecimento saudável e reeducação alimentar com foco em resultados sustentáveis.',
      experience: 8,
      education: 'Graduação em Nutrição - USP | Pós-graduação em Nutrição Esportiva',
      price: 150.00,
      phone: '(11) 91234-5678'
    },
    {
      id: `${Date.now() + 1}_nutri2`,
      userId: `${Date.now() + 1}_user_nutri2`,
      name: 'Dr. Carlos Eduardo Santos',
      email: 'carlos.nutri@gmail.com',
      crn: 'CRN-3/23456',
      specialty: 'Nutrição Clínica e Funcional',
      bio: 'Especialista em nutrição funcional, tratamento de doenças metabólicas e melhora da qualidade de vida através da alimentação.',
      experience: 12,
      education: 'Graduação em Nutrição - UNIFESP | Mestrado em Nutrição Clínica',
      price: 200.00,
      phone: '(11) 92345-6789'
    },
    {
      id: `${Date.now() + 2}_nutri3`,
      userId: `${Date.now() + 2}_user_nutri3`,
      name: 'Dra. Mariana Costa',
      email: 'mariana.nutri@gmail.com',
      crn: 'CRN-3/34567',
      specialty: 'Nutrição Materno-Infantil',
      bio: 'Focada em nutrição para gestantes, lactantes e crianças. Atendimento personalizado para todas as fases da vida.',
      experience: 6,
      education: 'Graduação em Nutrição - UNICAMP | Especialização em Nutrição Materno-Infantil',
      price: 180.00,
      phone: '(11) 93456-7890'
    }
  ];

  for (const nutri of nutritionists) {
    db.run(`INSERT INTO users (id, name, email, password, role, status, email_verified, phone) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`, 
      [nutri.userId, nutri.name, nutri.email, 'V!ctor01', 'NUTRITIONIST', 'APPROVED', 1, nutri.phone]);
    
    db.run(`INSERT INTO nutritionists (id, user_id, crn, specialty, bio, years_experience, education, consultation_price, accepts_new_patients) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [nutri.id, nutri.userId, nutri.crn, nutri.specialty, nutri.bio, nutri.experience, nutri.education, nutri.price, 1]);
  }
  
  // Pacientes (15 pacientes - 10 vinculados + 5 sem nutricionista)
  const patients = [
    { name: 'Victor Oliveira', email: 'victor@gmail.com', age: 28, gender: 'Masculino', weight: 82.5, target: 75.0, height: 1.78, goal: 'Perder peso e ganhar massa muscular', nutriIndex: 0, progress: 35 },
    { name: 'Julia Ferreira', email: 'julia@gmail.com', age: 25, gender: 'Feminino', weight: 68.0, target: 60.0, height: 1.65, goal: 'Emagrecimento saudável', nutriIndex: 0, progress: 55 },
    { name: 'Pedro Almeida', email: 'pedro@gmail.com', age: 32, gender: 'Masculino', weight: 95.0, target: 85.0, height: 1.82, goal: 'Redução de peso e controle de diabetes', nutriIndex: 0, progress: 40 },
    { name: 'Fernanda Santos', email: 'fernanda@gmail.com', age: 29, gender: 'Feminino', weight: 72.0, target: 65.0, height: 1.70, goal: 'Tonificar e melhorar alimentação', nutriIndex: 0, progress: 60 },
    { name: 'Rafael Costa', email: 'rafael@gmail.com', age: 35, gender: 'Masculino', weight: 88.0, target: 80.0, height: 1.75, goal: 'Ganho de massa magra', nutriIndex: 1, progress: 45 },
    { name: 'Camila Rodrigues', email: 'camila@gmail.com', age: 27, gender: 'Feminino', weight: 65.0, target: 58.0, height: 1.62, goal: 'Emagrecimento e definição', nutriIndex: 1, progress: 70 },
    { name: 'Lucas Martins', email: 'lucas@gmail.com', age: 30, gender: 'Masculino', weight: 78.0, target: 72.0, height: 1.73, goal: 'Perder barriga e melhorar condicionamento', nutriIndex: 1, progress: 50 },
    { name: 'Amanda Silva', email: 'amanda@gmail.com', age: 26, gender: 'Feminino', weight: 70.0, target: 63.0, height: 1.68, goal: 'Emagrecimento pós-gestação', nutriIndex: 2, progress: 30 },
    { name: 'Bruno Oliveira', email: 'bruno@gmail.com', age: 34, gender: 'Masculino', weight: 92.0, target: 82.0, height: 1.80, goal: 'Reduzir colesterol e peso', nutriIndex: 2, progress: 25 },
    { name: 'Tatiana Lima', email: 'tatiana@gmail.com', age: 31, gender: 'Feminino', weight: 75.0, target: 68.0, height: 1.67, goal: 'Reeducação alimentar completa', nutriIndex: 2, progress: 65 },
    { name: 'Gabriel Souza', email: 'gabriel@gmail.com', age: 24, gender: 'Masculino', weight: 70.0, target: 78.0, height: 1.76, goal: 'Ganhar massa muscular', nutriIndex: null, progress: 0 },
    { name: 'Beatriz Mendes', email: 'beatriz@gmail.com', age: 28, gender: 'Feminino', weight: 63.0, target: 58.0, height: 1.60, goal: 'Definição muscular', nutriIndex: null, progress: 0 },
    { name: 'Felipe Azevedo', email: 'felipe@gmail.com', age: 29, gender: 'Masculino', weight: 85.0, target: 78.0, height: 1.77, goal: 'Emagrecimento', nutriIndex: null, progress: 0 },
    { name: 'Larissa Cardoso', email: 'larissa@gmail.com', age: 33, gender: 'Feminino', weight: 80.0, target: 70.0, height: 1.69, goal: 'Perder peso e melhorar saúde', nutriIndex: null, progress: 0 },
    { name: 'Rodrigo Pereira', email: 'rodrigo@gmail.com', age: 36, gender: 'Masculino', weight: 98.0, target: 88.0, height: 1.84, goal: 'Emagrecimento gradual', nutriIndex: null, progress: 0 }
  ];

  const patientIds: string[] = [];
  for (let i = 0; i < patients.length; i++) {
    const p = patients[i];
    const patientId = `${Date.now() + i + 10}_patient`;
    const patientUserId = `${Date.now() + i + 10}_user_patient`;
    const nutriId = p.nutriIndex !== null ? nutritionists[p.nutriIndex].id : null;
    
    db.run(`INSERT INTO users (id, name, email, password, role, status, email_verified, phone) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [patientUserId, p.name, p.email, 'V!ctor01', 'PATIENT', 'APPROVED', 1, `(11) 9${8000 + i}${1000 + i}`]);
    
    db.run(`INSERT INTO patients (id, user_id, nutritionist_id, age, gender, date_of_birth, current_weight, target_weight, height, goal, activity_level, medical_conditions, allergies, progress_percentage) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [patientId, patientUserId, nutriId, p.age, p.gender, `199${6 - Math.floor(i/3)}-0${(i % 12) + 1}-15`, p.weight, p.target, p.height, p.goal, 'MODERATE', 'Nenhuma', 'Nenhuma', p.progress]);
    
    patientIds.push(patientId);
  }
  
  console.log(`✅ ${nutritionists.length} nutricionistas e ${patients.length} pacientes criados\n`);

  // Alimentos TACO
  console.log('🍎 Inserindo 60+ alimentos TACO...');
  
  const tacoFoods = [
    { name: 'Arroz, integral, cozido', category: 'Cereais e derivados', calories: 124, protein: 2.6, carbs: 25.8, fats: 1.0, fiber: 2.7 },
    { name: 'Arroz, tipo 1, branco, cozido', category: 'Cereais e derivados', calories: 128, protein: 2.5, carbs: 28.1, fats: 0.2, fiber: 0.2 },
    { name: 'Arroz, parboilizado, cozido', category: 'Cereais e derivados', calories: 123, protein: 2.7, carbs: 26.2, fats: 0.3, fiber: 1.7 },
    { name: 'Aveia, flocos', category: 'Cereais e derivados', calories: 394, protein: 13.9, carbs: 66.6, fats: 8.5, fiber: 9.1 },
    { name: 'Pão francês', category: 'Cereais e derivados', calories: 300, protein: 8.0, carbs: 58.6, fats: 3.1, fiber: 2.3 },
    { name: 'Pão de forma integral', category: 'Cereais e derivados', calories: 253, protein: 8.4, carbs: 48.9, fats: 3.0, fiber: 5.9 },
    { name: 'Macarrão, cozido', category: 'Cereais e derivados', calories: 126, protein: 4.2, carbs: 25.2, fats: 0.8, fiber: 1.1 },
    { name: 'Feijão, carioca, cozido', category: 'Leguminosas', calories: 77, protein: 4.8, carbs: 13.6, fats: 0.5, fiber: 8.5 },
    { name: 'Feijão, preto, cozido', category: 'Leguminosas', calories: 77, protein: 4.5, carbs: 14.0, fats: 0.5, fiber: 8.4 },
    { name: 'Lentilha, cozida', category: 'Leguminosas', calories: 93, protein: 6.3, carbs: 16.3, fats: 0.4, fiber: 7.9 },
    { name: 'Grão de bico, cozido', category: 'Leguminosas', calories: 120, protein: 6.5, carbs: 19.5, fats: 1.9, fiber: 5.4 },
    { name: 'Frango, peito, sem pele, grelhado', category: 'Carnes e derivados', calories: 159, protein: 32.0, carbs: 0, fats: 3.0, fiber: 0 },
    { name: 'Frango, coxa, sem pele, cozida', category: 'Carnes e derivados', calories: 162, protein: 23.4, carbs: 0, fats: 7.2, fiber: 0 },
    { name: 'Carne, bovina, contrafilé, grelhado', category: 'Carnes e derivados', calories: 219, protein: 31.6, carbs: 0, fats: 10.0, fiber: 0 },
    { name: 'Carne, bovina, alcatra, grelhada', category: 'Carnes e derivados', calories: 210, protein: 29.5, carbs: 0, fats: 9.7, fiber: 0 },
    { name: 'Carne, bovina, patinho, cozido', category: 'Carnes e derivados', calories: 170, protein: 26.9, carbs: 0, fats: 6.8, fiber: 0 },
    { name: 'Ovo, de galinha, cozido', category: 'Ovos e derivados', calories: 146, protein: 13.3, carbs: 0.6, fats: 9.5, fiber: 0 },
    { name: 'Ovo, de galinha, frito', category: 'Ovos e derivados', calories: 197, protein: 14.2, carbs: 0.4, fats: 15.0, fiber: 0 },
    { name: 'Peixe, tilápia, filé, grelhado', category: 'Pescados', calories: 96, protein: 20.1, carbs: 0, fats: 1.7, fiber: 0 },
    { name: 'Peixe, salmão, filé, grelhado', category: 'Pescados', calories: 211, protein: 23.8, carbs: 0, fats: 12.4, fiber: 0 },
    { name: 'Leite, vaca, integral', category: 'Leite e derivados', calories: 61, protein: 2.9, carbs: 4.6, fats: 3.2, fiber: 0 },
    { name: 'Leite, vaca, desnatado', category: 'Leite e derivados', calories: 35, protein: 3.0, carbs: 4.9, fats: 0.2, fiber: 0 },
    { name: 'Iogurte, natural', category: 'Leite e derivados', calories: 51, protein: 4.1, carbs: 6.0, fats: 1.5, fiber: 0 },
    { name: 'Queijo, minas, frescal', category: 'Leite e derivados', calories: 264, protein: 17.4, carbs: 2.9, fats: 20.0, fiber: 0 },
    { name: 'Queijo, muçarela', category: 'Leite e derivados', calories: 290, protein: 20.6, carbs: 3.3, fats: 22.1, fiber: 0 },
    { name: 'Requeijão, cremoso', category: 'Leite e derivados', calories: 232, protein: 8.1, carbs: 3.0, fats: 21.0, fiber: 0 },
    { name: 'Banana, nanica', category: 'Frutas', calories: 92, protein: 1.3, carbs: 23.8, fats: 0.1, fiber: 1.9 },
    { name: 'Banana, prata', category: 'Frutas', calories: 98, protein: 1.3, carbs: 26.0, fats: 0.1, fiber: 2.0 },
    { name: 'Maçã, Fuji', category: 'Frutas', calories: 56, protein: 0.3, carbs: 15.2, fats: 0.1, fiber: 1.3 },
    { name: 'Laranja, pera', category: 'Frutas', calories: 45, protein: 1.0, carbs: 11.5, fats: 0.1, fiber: 1.1 },
    { name: 'Mamão, papaia', category: 'Frutas', calories: 45, protein: 0.8, carbs: 11.6, fats: 0.1, fiber: 1.8 },
    { name: 'Morango', category: 'Frutas', calories: 30, protein: 0.9, carbs: 6.8, fats: 0.3, fiber: 1.7 },
    { name: 'Melancia', category: 'Frutas', calories: 33, protein: 0.9, carbs: 8.1, fats: 0.2, fiber: 0.1 },
    { name: 'Abacate', category: 'Frutas', calories: 96, protein: 1.2, carbs: 6.4, fats: 8.4, fiber: 3.0 },
    { name: 'Alface, lisa', category: 'Verduras, hortaliças e derivados', calories: 11, protein: 1.3, carbs: 1.7, fats: 0.2, fiber: 1.7 },
    { name: 'Tomate, cru', category: 'Verduras, hortaliças e derivados', calories: 15, protein: 1.1, carbs: 3.1, fats: 0.2, fiber: 1.2 },
    { name: 'Cenoura, crua', category: 'Verduras, hortaliças e derivados', calories: 34, protein: 1.3, carbs: 7.7, fats: 0.2, fiber: 3.2 },
    { name: 'Brócolis, cozido', category: 'Verduras, hortaliças e derivados', calories: 25, protein: 2.1, carbs: 4.4, fats: 0.3, fiber: 3.4 },
    { name: 'Couve, manteiga, crua', category: 'Verduras, hortaliças e derivados', calories: 27, protein: 2.9, carbs: 3.7, fats: 0.4, fiber: 3.1 },
    { name: 'Espinafre, cru', category: 'Verduras, hortaliças e derivados', calories: 17, protein: 2.0, carbs: 2.4, fats: 0.3, fiber: 2.1 },
    { name: 'Batata, inglesa, cozida', category: 'Verduras, hortaliças e derivados', calories: 52, protein: 1.2, carbs: 11.9, fats: 0.1, fiber: 1.3 },
    { name: 'Batata doce, cozida', category: 'Verduras, hortaliças e derivados', calories: 77, protein: 0.6, carbs: 18.4, fats: 0.1, fiber: 2.2 },
    { name: 'Mandioca, cozida', category: 'Verduras, hortaliças e derivados', calories: 125, protein: 0.6, carbs: 30.1, fats: 0.3, fiber: 1.6 },
    { name: 'Abobrinha, italiana, crua', category: 'Verduras, hortaliças e derivados', calories: 19, protein: 1.2, carbs: 4.3, fats: 0.2, fiber: 1.4 },
    { name: 'Azeite de oliva', category: 'Óleos e gorduras', calories: 884, protein: 0, carbs: 0, fats: 100.0, fiber: 0 },
    { name: 'Óleo de soja', category: 'Óleos e gorduras', calories: 884, protein: 0, carbs: 0, fats: 100.0, fiber: 0 },
    { name: 'Manteiga, com sal', category: 'Óleos e gorduras', calories: 760, protein: 0.8, carbs: 0.1, fats: 84.0, fiber: 0 },
    { name: 'Amendoim, torrado, salgado', category: 'Oleaginosas', calories: 544, protein: 27.2, carbs: 20.3, fats: 43.9, fiber: 8.0 },
    { name: 'Castanha de caju, torrada', category: 'Oleaginosas', calories: 570, protein: 18.5, carbs: 28.7, fats: 46.3, fiber: 3.7 },
    { name: 'Castanha do Pará', category: 'Oleaginosas', calories: 643, protein: 14.5, carbs: 15.1, fats: 63.5, fiber: 7.9 },
    { name: 'Nozes', category: 'Oleaginosas', calories: 654, protein: 15.2, carbs: 13.7, fats: 65.2, fiber: 6.7 },
    { name: 'Amêndoa, torrada', category: 'Oleaginosas', calories: 640, protein: 19.3, carbs: 20.8, fats: 57.4, fiber: 11.6 },
    { name: 'Açúcar, cristal', category: 'Açúcares e derivados', calories: 387, protein: 0, carbs: 99.9, fats: 0, fiber: 0 },
    { name: 'Mel, abelha', category: 'Açúcares e derivados', calories: 309, protein: 0.3, carbs: 84.0, fats: 0, fiber: 0.2 }
  ];

  for (const food of tacoFoods) {
    const id = `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    db.run(`INSERT INTO foods (id, name, category, calories, protein, carbs, fats, fiber, sodium, serving_size, unit, description, is_local) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [id, food.name, food.category, food.calories, food.protein, food.carbs, food.fats, food.fiber, 0, 100, 'g', `Alimento da Tabela TACO - ${food.category}`, 0]);
  }

  console.log(`✅ ${tacoFoods.length} alimentos TACO inseridos\n`);

  // Receitas (20 receitas variadas)
  console.log('📖 Inserindo receitas...');
  
  const recipes = [
    {
      name: 'Frango Grelhado com Batata Doce',
      description: 'Peito de frango grelhado acompanhado de batata doce assada e salada verde',
      instructions: '1. Tempere o frango com sal, pimenta e alho\n2. Grelhe por 6-8 minutos de cada lado\n3. Asse a batata doce a 200°C por 40 minutos\n4. Sirva com salada de alface e tomate',
      prep_time: 15, cook_time: 45, servings: 1, category: 'Almoço', difficulty: 'Fácil',
      calories: 450.0, protein: 45.0, carbs: 38.0, fats: 8.0, nutriIndex: 0
    },
    {
      name: 'Omelete de Claras com Vegetais',
      description: 'Omelete proteica feita com claras e recheada com vegetais',
      instructions: '1. Bata 4 claras com sal e pimenta\n2. Refogue tomate, cebola e espinafre\n3. Despeje as claras na frigideira\n4. Adicione os vegetais e dobre ao meio',
      prep_time: 10, cook_time: 10, servings: 1, category: 'Café da Manhã', difficulty: 'Fácil',
      calories: 180.0, protein: 24.0, carbs: 8.0, fats: 5.0, nutriIndex: 0
    },
    {
      name: 'Salmão ao Forno com Legumes',
      description: 'Filé de salmão assado com brócolis, cenoura e abobrinha',
      instructions: '1. Tempere o salmão com limão, sal e ervas\n2. Corte os legumes em pedaços médios\n3. Asse tudo junto a 180°C por 25 minutos\n4. Finalize com azeite extra virgem',
      prep_time: 20, cook_time: 25, servings: 1, category: 'Jantar', difficulty: 'Médio',
      calories: 520.0, protein: 42.0, carbs: 18.0, fats: 32.0, nutriIndex: 0
    },
    {
      name: 'Smoothie Proteico de Banana',
      description: 'Shake nutritivo com banana, aveia e whey protein',
      instructions: '1. Bata 1 banana, 200ml de leite desnatado\n2. Adicione 30g de aveia e 1 scoop de whey\n3. Adicione gelo e bata até ficar cremoso\n4. Sirva imediatamente',
      prep_time: 5, cook_time: 0, servings: 1, category: 'Lanche', difficulty: 'Fácil',
      calories: 320.0, protein: 28.0, carbs: 42.0, fats: 5.0, nutriIndex: 0
    },
    {
      name: 'Salada de Quinoa com Frango',
      description: 'Salada completa com quinoa, frango desfiado e vegetais frescos',
      instructions: '1. Cozinhe a quinoa conforme embalagem\n2. Desfie o frango grelhado\n3. Misture com tomate, pepino, milho\n4. Tempere com azeite e limão',
      prep_time: 15, cook_time: 20, servings: 2, category: 'Almoço', difficulty: 'Fácil',
      calories: 380.0, protein: 32.0, carbs: 35.0, fats: 12.0, nutriIndex: 1
    },
    {
      name: 'Panqueca de Banana e Aveia',
      description: 'Panqueca fit feita apenas com banana e aveia',
      instructions: '1. Amasse 1 banana madura\n2. Misture com 3 colheres de aveia\n3. Adicione 1 ovo e canela\n4. Frite em frigideira antiaderente',
      prep_time: 5, cook_time: 10, servings: 1, category: 'Café da Manhã', difficulty: 'Fácil',
      calories: 280.0, protein: 12.0, carbs: 45.0, fats: 6.0, nutriIndex: 1
    },
    {
      name: 'Carne Moída com Legumes',
      description: 'Carne moída magra refogada com cenoura, vagem e tomate',
      instructions: '1. Refogue cebola e alho\n2. Adicione a carne moída e cozinhe\n3. Acrescente os legumes picados\n4. Tempere e cozinhe por 15 minutos',
      prep_time: 15, cook_time: 25, servings: 3, category: 'Almoço', difficulty: 'Fácil',
      calories: 320.0, protein: 28.0, carbs: 15.0, fats: 18.0, nutriIndex: 1
    },
    {
      name: 'Iogurte com Granola e Frutas',
      description: 'Iogurte natural com granola caseira e frutas vermelhas',
      instructions: '1. Coloque o iogurte natural em uma tigela\n2. Adicione frutas frescas picadas\n3. Finalize com granola e mel\n4. Sirva gelado',
      prep_time: 5, cook_time: 0, servings: 1, category: 'Lanche', difficulty: 'Fácil',
      calories: 250.0, protein: 12.0, carbs: 38.0, fats: 7.0, nutriIndex: 1
    },
    {
      name: 'Wrap de Frango Light',
      description: 'Wrap integral com frango, alface, tomate e molho leve',
      instructions: '1. Grelhe o frango em tiras\n2. Aqueça a tortilha integral\n3. Monte com vegetais frescos\n4. Enrole e sirva',
      prep_time: 10, cook_time: 15, servings: 1, category: 'Lanche', difficulty: 'Fácil',
      calories: 340.0, protein: 30.0, carbs: 35.0, fats: 9.0, nutriIndex: 2
    },
    {
      name: 'Tilápia com Crosta de Ervas',
      description: 'Filé de tilápia com crosta crocante de ervas aromáticas',
      instructions: '1. Tempere o peixe com limão\n2. Passe em farinha de aveia com ervas\n3. Asse a 200°C por 20 minutos\n4. Sirva com arroz integral',
      prep_time: 15, cook_time: 20, servings: 1, category: 'Jantar', difficulty: 'Médio',
      calories: 290.0, protein: 35.0, carbs: 22.0, fats: 6.0, nutriIndex: 2
    },
    {
      name: 'Sopa de Lentilha',
      description: 'Sopa nutritiva de lentilha com vegetais',
      instructions: '1. Refogue cebola, alho e cenoura\n2. Adicione lentilha e caldo de legumes\n3. Cozinhe por 30 minutos\n4. Tempere e sirva quente',
      prep_time: 10, cook_time: 35, servings: 4, category: 'Jantar', difficulty: 'Fácil',
      calories: 180.0, protein: 12.0, carbs: 28.0, fats: 2.0, nutriIndex: 2
    },
    {
      name: 'Tapioca Recheada',
      description: 'Tapioca com recheio de queijo branco e peito de peru',
      instructions: '1. Hidrate a goma de tapioca\n2. Espalhe na frigideira quente\n3. Adicione queijo e peito de peru\n4. Dobre e sirva',
      prep_time: 5, cook_time: 8, servings: 1, category: 'Café da Manhã', difficulty: 'Fácil',
      calories: 220.0, protein: 15.0, carbs: 28.0, fats: 6.0, nutriIndex: 0
    },
    {
      name: 'Bowl de Açaí Fitness',
      description: 'Açaí batido com banana e coberturas saudáveis',
      instructions: '1. Bata polpa de açaí com banana congelada\n2. Despeje em uma tigela\n3. Adicione granola, frutas e pasta de amendoim\n4. Sirva imediatamente',
      prep_time: 10, cook_time: 0, servings: 1, category: 'Lanche', difficulty: 'Fácil',
      calories: 420.0, protein: 10.0, carbs: 58.0, fats: 18.0, nutriIndex: 0
    },
    {
      name: 'Risoto de Frango Light',
      description: 'Risoto cremoso de frango com arroz integral e cogumelos',
      instructions: '1. Refogue cebola e alho\n2. Adicione o arroz integral e vá acrescentando caldo\n3. Misture frango desfiado e cogumelos\n4. Finalize com queijo parmesão light',
      prep_time: 15, cook_time: 40, servings: 3, category: 'Almoço', difficulty: 'Médio',
      calories: 380.0, protein: 28.0, carbs: 42.0, fats: 10.0, nutriIndex: 1
    },
    {
      name: 'Hambúrguer Caseiro de Carne',
      description: 'Hambúrguer de carne magra com temperos naturais',
      instructions: '1. Misture carne moída com cebola, alho e temperos\n2. Modele os hambúrgueres\n3. Grelhe por 4-5 minutos de cada lado\n4. Sirva com pão integral e salada',
      prep_time: 15, cook_time: 10, servings: 4, category: 'Jantar', difficulty: 'Fácil',
      calories: 320.0, protein: 30.0, carbs: 25.0, fats: 12.0, nutriIndex: 1
    },
    {
      name: 'Salada Caesar Light',
      description: 'Salada Caesar com molho leve e frango grelhado',
      instructions: '1. Prepare a alface romana\n2. Grelhe cubos de frango\n3. Faça molho com iogurte grego, mostarda e limão\n4. Monte a salada e finalize com parmesão',
      prep_time: 15, cook_time: 10, servings: 2, category: 'Almoço', difficulty: 'Fácil',
      calories: 280.0, protein: 32.0, carbs: 12.0, fats: 12.0, nutriIndex: 2
    },
    {
      name: 'Muffin de Banana Fit',
      description: 'Muffin saudável de banana sem açúcar refinado',
      instructions: '1. Amasse 3 bananas maduras\n2. Misture com ovos, aveia e canela\n3. Distribua em forminhas\n4. Asse a 180°C por 25 minutos',
      prep_time: 10, cook_time: 25, servings: 6, category: 'Lanche', difficulty: 'Fácil',
      calories: 150.0, protein: 5.0, carbs: 28.0, fats: 3.0, nutriIndex: 2
    },
    {
      name: 'Escondidinho de Frango',
      description: 'Escondidinho proteico com purê de batata doce',
      instructions: '1. Cozinhe e amasse a batata doce\n2. Refogue frango desfiado com tomate\n3. Monte em refratário alternando camadas\n4. Finalize com queijo e asse por 20 minutos',
      prep_time: 20, cook_time: 45, servings: 4, category: 'Jantar', difficulty: 'Médio',
      calories: 360.0, protein: 32.0, carbs: 35.0, fats: 10.0, nutriIndex: 0
    },
    {
      name: 'Vitamina Verde Detox',
      description: 'Suco verde com couve, abacaxi e gengibre',
      instructions: '1. Bata couve, abacaxi, gengibre e água de coco\n2. Adicione limão e hortelã\n3. Coe se preferir\n4. Sirva gelado',
      prep_time: 5, cook_time: 0, servings: 1, category: 'Lanche', difficulty: 'Fácil',
      calories: 120.0, protein: 3.0, carbs: 28.0, fats: 1.0, nutriIndex: 1
    },
    {
      name: 'Strogonoff Fitness de Frango',
      description: 'Strogonoff light com frango e molho de iogurte',
      instructions: '1. Corte o frango em cubos e grelhe\n2. Faça molho com iogurte grego e mostarda\n3. Misture frango, champignon e molho\n4. Sirva com arroz integral',
      prep_time: 15, cook_time: 25, servings: 3, category: 'Almoço', difficulty: 'Médio',
      calories: 340.0, protein: 38.0, carbs: 28.0, fats: 9.0, nutriIndex: 0
    }
  ];

  const recipeIds: string[] = [];
  for (let i = 0; i < recipes.length; i++) {
    const r = recipes[i];
    const recipeId = `${Date.now() + i + 100}_recipe`;
    const nutriId = nutritionists[r.nutriIndex].id;
    
    db.run(`INSERT INTO recipes (id, name, description, instructions, prep_time, cook_time, servings, category, difficulty, nutritionist_id, is_public, total_calories, total_protein, total_carbs, total_fats) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [recipeId, r.name, r.description, r.instructions, r.prep_time, r.cook_time, r.servings, r.category, r.difficulty, nutriId, 1, r.calories, r.protein, r.carbs, r.fats]);
    
    recipeIds.push(recipeId);
  }
  
  console.log(`✅ ${recipes.length} receitas inseridas\n`);

  // Vídeos educacionais (15 vídeos)
  console.log('🎥 Inserindo vídeos...');
  
  const videos = [
    { title: 'Como Montar um Prato Saudável', description: 'Aprenda a balancear proteínas, carboidratos e vegetais no seu prato', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', category: 'Educação Nutricional', duration: 480, nutriIndex: 0 },
    { title: 'Mitos e Verdades Sobre Dietas', description: 'Desmistificando as principais dúvidas sobre alimentação', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', category: 'Educação Nutricional', duration: 720, nutriIndex: 0 },
    { title: 'Preparação de Marmitas Fit', description: 'Passo a passo para preparar suas refeições da semana', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', category: 'Receitas', duration: 900, nutriIndex: 0 },
    { title: 'Nutrição Para Ganho de Massa', description: 'Estratégias alimentares para hipertrofia muscular', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', category: 'Nutrição Esportiva', duration: 600, nutriIndex: 0 },
    { title: 'Café da Manhã Proteico', description: '5 opções rápidas e nutritivas para começar o dia', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', category: 'Receitas', duration: 540, nutriIndex: 1 },
    { title: 'Leitura de Rótulos', description: 'Como identificar produtos realmente saudáveis no supermercado', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', category: 'Educação Nutricional', duration: 420, nutriIndex: 1 },
    { title: 'Suplementação: O Que Você Precisa Saber', description: 'Guia completo sobre suplementos alimentares', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', category: 'Suplementação', duration: 780, nutriIndex: 1 },
    { title: 'Alimentação Anti-Inflamatória', description: 'Alimentos que combatem inflamações no organismo', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', category: 'Saúde', duration: 660, nutriIndex: 1 },
    { title: 'Lanches Pré e Pós-Treino', description: 'O que comer antes e depois dos exercícios', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', category: 'Nutrição Esportiva', duration: 480, nutriIndex: 2 },
    { title: 'Receitas Com Batata Doce', description: '7 formas criativas de preparar batata doce', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', category: 'Receitas', duration: 600, nutriIndex: 2 },
    { title: 'Hidratação e Performance', description: 'A importância da água para resultados', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', category: 'Saúde', duration: 360, nutriIndex: 2 },
    { title: 'Nutrição na Gestação', description: 'Alimentação adequada para gestantes', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', category: 'Materno-Infantil', duration: 840, nutriIndex: 2 },
    { title: 'Como Controlar a Compulsão Alimentar', description: 'Estratégias para uma relação saudável com a comida', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', category: 'Comportamento Alimentar', duration: 720, nutriIndex: 0 },
    { title: 'Superalimentos: Vale a Pena?', description: 'Análise científica sobre alimentos funcionais', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', category: 'Educação Nutricional', duration: 540, nutriIndex: 1 },
    { title: 'Emagrecimento Saudável e Sustentável', description: 'Como perder peso sem efeito sanfona', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', category: 'Emagrecimento', duration: 900, nutriIndex: 0 }
  ];

  for (let i = 0; i < videos.length; i++) {
    const v = videos[i];
    const videoId = `${Date.now() + i + 200}_video`;
    const nutriId = nutritionists[v.nutriIndex].id;
    
    db.run(`INSERT INTO videos (id, title, description, url, thumbnail_url, category, duration, nutritionist_id, is_public, views) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [videoId, v.title, v.description, v.url, 'https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg', v.category, v.duration, nutriId, 1, Math.floor(Math.random() * 5000)]);
  }
  
  console.log(`✅ ${videos.length} vídeos inseridos\n`);

  // Consultas, planos alimentares e registros de progresso para pacientes vinculados
  console.log('📊 Inserindo dados de acompanhamento...');
  
  const linkedPatients = patientIds.slice(0, 10); // Primeiros 10 pacientes estão vinculados
  let consultationCount = 0;
  let mealPlanCount = 0;
  let progressRecordCount = 0;
  
  for (let i = 0; i < linkedPatients.length; i++) {
    const patientId = linkedPatients[i];
    const patient = patients[i];
    const nutriId = nutritionists[patient.nutriIndex!].id;
    
    // 2-4 consultas por paciente
    const numConsultations = 2 + Math.floor(Math.random() * 3);
    for (let j = 0; j < numConsultations; j++) {
      const consultId = `${Date.now() + consultationCount}_consult`;
      const daysAgo = 90 - (j * 30);
      const date = new Date();
      date.setDate(date.getDate() - daysAgo);
      const dateStr = date.toISOString().split('T')[0];
      
      db.run(`INSERT INTO consultations (id, patient_id, nutritionist_id, date, time, type, status, notes, recommendations) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [consultId, patientId, nutriId, dateStr, '10:00', 'PRESENCIAL', 'COMPLETED', 
         `Consulta ${j + 1} - Avaliação nutricional completa`, 
         'Manter dieta equilibrada, aumentar consumo de água e praticar atividade física regular']);
      
      consultationCount++;
    }
    
    // 1-2 planos alimentares por paciente
    const numPlans = 1 + Math.floor(Math.random() * 2);
    for (let j = 0; j < numPlans; j++) {
      const planId = `${Date.now() + mealPlanCount}_plan`;
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - (60 - j * 30));
      const endDate = new Date(startDate);
      endDate.setDate(endDate.getDate() + 30);
      
      db.run(`INSERT INTO meal_plans (id, patient_id, nutritionist_id, name, description, start_date, end_date, status, total_calories, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [planId, patientId, nutriId, `Plano Alimentar ${j + 1}`, 
         `Plano personalizado focado em ${patient.goal.toLowerCase()}`, 
         startDate.toISOString().split('T')[0], 
         endDate.toISOString().split('T')[0], 
         j === numPlans - 1 ? 'ACTIVE' : 'COMPLETED', 
         1800 + (Math.random() * 400), 
         'Seguir rigorosamente os horários das refeições']);
      
      mealPlanCount++;
    }
    
    // 4-8 registros de progresso por paciente
    const numRecords = 4 + Math.floor(Math.random() * 5);
    const initialWeight = patient.weight;
    const targetWeight = patient.target;
    const weightDiff = initialWeight - targetWeight;
    
    for (let j = 0; j < numRecords; j++) {
      const recordId = `${Date.now() + progressRecordCount}_progress`;
      const daysAgo = 90 - (j * Math.floor(90 / numRecords));
      const date = new Date();
      date.setDate(date.getDate() - daysAgo);
      const dateStr = date.toISOString().split('T')[0];
      
      const progressRatio = j / (numRecords - 1);
      const currentWeight = initialWeight - (weightDiff * progressRatio * (patient.progress / 100));
      const bmi = currentWeight / (patient.height * patient.height);
      
      db.run(`INSERT INTO progress_records (id, patient_id, date, weight, height, waist, body_fat, bmi, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [recordId, patientId, dateStr, 
         parseFloat(currentWeight.toFixed(1)), 
         patient.height, 
         85 - (progressRatio * 10), 
         22 - (progressRatio * 5), 
         parseFloat(bmi.toFixed(1)), 
         j === numRecords - 1 ? 'Progresso excelente! Continue assim.' : 'Evolução dentro do esperado']);
      
      progressRecordCount++;
    }
  }
  
  console.log(`✅ ${consultationCount} consultas, ${mealPlanCount} planos alimentares e ${progressRecordCount} registros de progresso inseridos\n`);

  // Notificações para pacientes
  console.log('🔔 Inserindo notificações...');
  
  let notificationCount = 0;
  for (let i = 0; i < linkedPatients.length; i++) {
    const patientUserId = `${Date.now() + i + 10}_user_patient`;
    
    // 2-3 notificações por paciente
    const numNotifications = 2 + Math.floor(Math.random() * 2);
    for (let j = 0; j < numNotifications; j++) {
      const notifId = `${Date.now() + notificationCount}_notif`;
      const isRead = Math.random() > 0.4 ? 1 : 0;
      
      const notifications = [
        { title: 'Nova Consulta Agendada', message: 'Sua próxima consulta está marcada para daqui a 7 dias', type: 'APPOINTMENT' },
        { title: 'Plano Alimentar Atualizado', message: 'Seu nutricionista atualizou seu plano alimentar', type: 'MEAL_PLAN' },
        { title: 'Hora de Registrar seu Progresso', message: 'Não esqueça de registrar suas medidas semanais', type: 'REMINDER' },
        { title: 'Novo Vídeo Disponível', message: 'Confira o novo vídeo sobre alimentação saudável', type: 'CONTENT' },
        { title: 'Parabéns pelo Progresso!', message: 'Você está cada vez mais perto da sua meta', type: 'ACHIEVEMENT' }
      ];
      
      const notif = notifications[Math.floor(Math.random() * notifications.length)];
      
      db.run(`INSERT INTO notifications (id, user_id, title, message, type, is_read) VALUES (?, ?, ?, ?, ?, ?)`,
        [notifId, patientUserId, notif.title, notif.message, notif.type, isRead]);
      
      notificationCount++;
    }
  }
  
  console.log(`✅ ${notificationCount} notificações inseridas\n`);

  // Exportar banco de dados
  const data = db.export();
  const buffer = Buffer.from(data);
  
  const publicDir = path.join(__dirname, '..', 'public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }
  
  const dbPath = path.join(publicDir, 'nutrilho.db');
  fs.writeFileSync(dbPath, buffer);
  
  console.log(`✅ Banco de dados salvo em: ${dbPath}`);
  console.log(`📊 Tamanho: ${(buffer.length / 1024).toFixed(2)} KB\n`);
  
  // Estatísticas
  const userCount = db.exec('SELECT COUNT(*) as count FROM users')[0].values[0][0];
  const foodCount = db.exec('SELECT COUNT(*) as count FROM foods')[0].values[0][0];
  const recipeCount = db.exec('SELECT COUNT(*) as count FROM recipes')[0].values[0][0];
  const videoCount = db.exec('SELECT COUNT(*) as count FROM videos')[0].values[0][0];
  const patientCount = db.exec('SELECT COUNT(*) as count FROM patients')[0].values[0][0];
  const consultationCountDb = db.exec('SELECT COUNT(*) as count FROM consultations')[0].values[0][0];
  const mealPlanCountDb = db.exec('SELECT COUNT(*) as count FROM meal_plans')[0].values[0][0];
  const progressCountDb = db.exec('SELECT COUNT(*) as count FROM progress_records')[0].values[0][0];
  const notificationCountDb = db.exec('SELECT COUNT(*) as count FROM notifications')[0].values[0][0];
  
  console.log('📊 Estatísticas do banco:');
  console.log(`   - ${userCount} usuários (${nutritionists.length} nutricionistas + ${patientCount} pacientes)`);
  console.log(`   - ${foodCount} alimentos`);
  console.log(`   - ${recipeCount} receitas`);
  console.log(`   - ${videoCount} vídeos`);
  console.log(`   - ${consultationCountDb} consultas`);
  console.log(`   - ${mealPlanCountDb} planos alimentares`);
  console.log(`   - ${progressCountDb} registros de progresso`);
  console.log(`   - ${notificationCountDb} notificações`);
  console.log('\n✨ Banco de dados SUPER POPULADO criado com sucesso!');
}

createDatabase().catch(console.error);
