/**
 * Sistema de seeds para popular o banco de dados com dados iniciais
 */

import db from './dbService';

export interface SeedData {
  users?: any[];
  foods?: any[];
  recipes?: any[];
}

/**
 * Alimentos padrão para popular o banco
 */
const defaultFoods = [
  {
    name: 'Arroz integral cozido',
    category: 'Grãos',
    calories: 112,
    protein: 2.6,
    carbs: 23.5,
    fats: 0.9,
    fiber: 1.8,
    sodium: 1,
    serving_size: 100,
    unit: 'g',
    description: 'Arroz integral cozido sem sal',
    is_local: 0
  },
  {
    name: 'Peito de frango grelhado',
    category: 'Proteínas',
    calories: 165,
    protein: 31,
    carbs: 0,
    fats: 3.6,
    fiber: 0,
    sodium: 74,
    serving_size: 100,
    unit: 'g',
    description: 'Peito de frango sem pele grelhado',
    is_local: 0
  },
  {
    name: 'Brócolis cozido',
    category: 'Vegetais',
    calories: 35,
    protein: 2.4,
    carbs: 7,
    fats: 0.4,
    fiber: 2.6,
    sodium: 33,
    serving_size: 100,
    unit: 'g',
    description: 'Brócolis cozido no vapor',
    is_local: 0
  },
  {
    name: 'Batata doce cozida',
    category: 'Carboidratos',
    calories: 90,
    protein: 2,
    carbs: 20.7,
    fats: 0.2,
    fiber: 3.3,
    sodium: 27,
    serving_size: 100,
    unit: 'g',
    description: 'Batata doce cozida com casca',
    is_local: 0
  },
  {
    name: 'Ovo cozido',
    category: 'Proteínas',
    calories: 155,
    protein: 13,
    carbs: 1.1,
    fats: 11,
    fiber: 0,
    sodium: 124,
    serving_size: 100,
    unit: 'g',
    description: 'Ovo de galinha cozido',
    is_local: 0
  },
  {
    name: 'Banana prata',
    category: 'Frutas',
    calories: 89,
    protein: 1.1,
    carbs: 23,
    fats: 0.3,
    fiber: 2.6,
    sodium: 1,
    serving_size: 100,
    unit: 'g',
    description: 'Banana prata madura',
    is_local: 0
  },
  {
    name: 'Aveia em flocos',
    category: 'Grãos',
    calories: 389,
    protein: 16.9,
    carbs: 66.3,
    fats: 6.9,
    fiber: 10.6,
    sodium: 2,
    serving_size: 100,
    unit: 'g',
    description: 'Aveia em flocos finos',
    is_local: 0
  },
  {
    name: 'Salmão grelhado',
    category: 'Proteínas',
    calories: 206,
    protein: 22,
    carbs: 0,
    fats: 13,
    fiber: 0,
    sodium: 59,
    serving_size: 100,
    unit: 'g',
    description: 'Filé de salmão grelhado',
    is_local: 0
  },
  {
    name: 'Feijão preto cozido',
    category: 'Leguminosas',
    calories: 132,
    protein: 8.9,
    carbs: 23.7,
    fats: 0.5,
    fiber: 8.3,
    sodium: 2,
    serving_size: 100,
    unit: 'g',
    description: 'Feijão preto cozido sem sal',
    is_local: 0
  },
  {
    name: 'Azeite de oliva extra virgem',
    category: 'Gorduras',
    calories: 884,
    protein: 0,
    carbs: 0,
    fats: 100,
    fiber: 0,
    sodium: 2,
    serving_size: 100,
    unit: 'ml',
    description: 'Azeite de oliva extra virgem',
    is_local: 0
  },
  {
    name: 'Maçã vermelha',
    category: 'Frutas',
    calories: 52,
    protein: 0.3,
    carbs: 13.8,
    fats: 0.2,
    fiber: 2.4,
    sodium: 1,
    serving_size: 100,
    unit: 'g',
    description: 'Maçã vermelha com casca',
    is_local: 0
  },
  {
    name: 'Iogurte natural',
    category: 'Laticínios',
    calories: 61,
    protein: 3.5,
    carbs: 4.7,
    fats: 3.3,
    fiber: 0,
    sodium: 46,
    serving_size: 100,
    unit: 'g',
    description: 'Iogurte natural integral',
    is_local: 0
  },
  {
    name: 'Pão integral',
    category: 'Grãos',
    calories: 247,
    protein: 13,
    carbs: 41,
    fats: 3.5,
    fiber: 7,
    sodium: 400,
    serving_size: 100,
    unit: 'g',
    description: 'Pão de forma integral',
    is_local: 0
  },
  {
    name: 'Queijo minas frescal',
    category: 'Laticínios',
    calories: 264,
    protein: 17.4,
    carbs: 3.6,
    fats: 19.8,
    fiber: 0,
    sodium: 51,
    serving_size: 100,
    unit: 'g',
    description: 'Queijo minas frescal',
    is_local: 0
  },
  {
    name: 'Cenoura crua',
    category: 'Vegetais',
    calories: 41,
    protein: 0.9,
    carbs: 9.6,
    fats: 0.2,
    fiber: 2.8,
    sodium: 69,
    serving_size: 100,
    unit: 'g',
    description: 'Cenoura crua ralada',
    is_local: 0
  }
];

/**
 * Receitas padrão
 */
const defaultRecipes = [
  {
    title: 'Frango com Legumes',
    description: 'Receita saudável e balanceada de frango com legumes variados',
    prep_time: 30,
    servings: 2,
    difficulty: 'Fácil',
    category: 'Almoço',
    ingredients: 'Peito de frango (200g), Brócolis (150g), Cenoura (100g), Azeite (1 colher), Alho e temperos',
    instructions: '1. Tempere o frango com alho e sal\n2. Grelhe o frango até dourar\n3. Cozinhe os legumes no vapor\n4. Sirva o frango com os legumes',
    calories: 350,
    protein: 45,
    carbs: 20,
    fats: 10,
    likes: 0,
    is_local: 0
  },
  {
    title: 'Omelete de Vegetais',
    description: 'Omelete nutritiva com vegetais frescos',
    prep_time: 15,
    servings: 1,
    difficulty: 'Fácil',
    category: 'Café da Manhã',
    ingredients: 'Ovos (2 unidades), Tomate (50g), Cebola (30g), Espinafre (50g), Azeite (1 colher)',
    instructions: '1. Bata os ovos\n2. Refogue os vegetais\n3. Adicione os ovos batidos\n4. Deixe cozinhar até firmar',
    calories: 220,
    protein: 18,
    carbs: 8,
    fats: 14,
    likes: 0,
    is_local: 0
  },
  {
    title: 'Salada de Quinoa',
    description: 'Salada completa com quinoa e vegetais coloridos',
    prep_time: 25,
    servings: 3,
    difficulty: 'Fácil',
    category: 'Almoço',
    ingredients: 'Quinoa (150g), Tomate (100g), Pepino (100g), Cebola roxa (50g), Limão (1 unidade), Azeite',
    instructions: '1. Cozinhe a quinoa\n2. Corte os vegetais em cubos\n3. Misture tudo\n4. Tempere com limão e azeite',
    calories: 280,
    protein: 12,
    carbs: 42,
    fats: 8,
    likes: 0,
    is_local: 0
  }
];

/**
 * Popula o banco com dados iniciais
 */
export const seedDatabase = async (): Promise<void> => {
  try {
    console.log('🌱 Iniciando seed do banco de dados...');

    // Verifica se já existem alimentos
    const existingFoods = db.query('SELECT COUNT(*) as count FROM foods');
    if (existingFoods.length > 0 && existingFoods[0].count > 0) {
      console.log('ℹ️ Banco de dados já possui dados, pulando seed');
      return;
    }

    // Insere alimentos
    console.log('📦 Inserindo alimentos...');
    for (const food of defaultFoods) {
      db.insert('foods', food);
    }
    console.log(`✅ ${defaultFoods.length} alimentos inseridos`);

    // Insere receitas
    console.log('📝 Inserindo receitas...');
    for (const recipe of defaultRecipes) {
      db.insert('recipes', recipe);
    }
    console.log(`✅ ${defaultRecipes.length} receitas inseridas`);

    db.saveDatabase();
    console.log('✅ Seed concluído com sucesso!');
  } catch (error) {
    console.error('❌ Erro ao fazer seed:', error);
    throw error;
  }
};

/**
 * Limpa e repovoar o banco
 */
export const reseedDatabase = async (): Promise<void> => {
  try {
    console.log('🔄 Limpando banco de dados...');
    
    // Limpa as tabelas
    db.exec('DELETE FROM meal_foods');
    db.exec('DELETE FROM meals');
    db.exec('DELETE FROM meal_plans');
    db.exec('DELETE FROM progress_records');
    db.exec('DELETE FROM consultations');
    db.exec('DELETE FROM exams');
    db.exec('DELETE FROM recipe_favorites');
    db.exec('DELETE FROM recipes');
    db.exec('DELETE FROM foods');
    db.exec('DELETE FROM patients');
    db.exec('DELETE FROM nutritionists');
    db.exec('DELETE FROM messages');
    db.exec('DELETE FROM notifications');
    db.exec('DELETE FROM videos');
    db.exec('DELETE FROM water_intake');
    db.exec('DELETE FROM sleep_records');
    db.exec('DELETE FROM users');
    
    console.log('✅ Banco limpo');
    
    // Repovoar
    await seedDatabase();
  } catch (error) {
    console.error('❌ Erro ao fazer reseed:', error);
    throw error;
  }
};

/**
 * Adiciona dados customizados
 */
export const addCustomSeed = (tableName: string, data: any[]): void => {
  try {
    console.log(`📦 Inserindo ${data.length} registros em ${tableName}...`);
    
    for (const item of data) {
      db.insert(tableName, item);
    }
    
    db.saveDatabase();
    console.log(`✅ ${data.length} registros inseridos em ${tableName}`);
  } catch (error) {
    console.error(`❌ Erro ao inserir dados em ${tableName}:`, error);
    throw error;
  }
};

export default {
  seedDatabase,
  reseedDatabase,
  addCustomSeed,
  defaultFoods,
  defaultRecipes
};
