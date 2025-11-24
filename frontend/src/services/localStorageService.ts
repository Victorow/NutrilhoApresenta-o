/**
 * Serviço de armazenamento local para dados do frontend
 * Permite adicionar novos dados sem depender do backend
 */

// Tipos
export interface LocalFood {
  id: string;
  name: string;
  category: string;
  servingSize: number;
  unit: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  fiber?: number;
  sodium?: number;
  createdAt: string;
}

export interface LocalRecipe {
  id: string;
  title: string;
  description: string;
  ingredients: string;
  instructions: string;
  category: string;
  difficulty: string;
  prepTime: number;
  servings: number;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  imageUrl?: string;
  createdAt: string;
}

export interface LocalMealPlan {
  id: string;
  patientId: string;
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  targetCalories: number;
  meals: LocalMeal[];
  createdAt: string;
}

export interface LocalMeal {
  id: string;
  name: string;
  time: string;
  foods: {
    foodId: string;
    quantity: number;
    unit: string;
  }[];
}

// Chaves de armazenamento
const STORAGE_KEYS = {
  FOODS: 'nutrilho_local_foods',
  RECIPES: 'nutrilho_local_recipes',
  MEAL_PLANS: 'nutrilho_local_meal_plans',
  PROGRESS_RECORDS: 'nutrilho_local_progress',
};

// Funções auxiliares
const getFromStorage = <T>(key: string): T[] => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error(`Erro ao ler ${key} do localStorage:`, error);
    return [];
  }
};

const saveToStorage = <T>(key: string, data: T[]): void => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error(`Erro ao salvar ${key} no localStorage:`, error);
  }
};

// ===========================
// ALIMENTOS (Foods)
// ===========================

export const addLocalFood = (food: Omit<LocalFood, 'id' | 'createdAt'>): LocalFood => {
  const foods = getFromStorage<LocalFood>(STORAGE_KEYS.FOODS);
  const newFood: LocalFood = {
    ...food,
    id: `local_food_${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  foods.push(newFood);
  saveToStorage(STORAGE_KEYS.FOODS, foods);
  return newFood;
};

export const getLocalFoods = (): LocalFood[] => {
  return getFromStorage<LocalFood>(STORAGE_KEYS.FOODS);
};

export const updateLocalFood = (id: string, updates: Partial<LocalFood>): LocalFood | null => {
  const foods = getFromStorage<LocalFood>(STORAGE_KEYS.FOODS);
  const index = foods.findIndex(f => f.id === id);
  if (index === -1) return null;
  
  foods[index] = { ...foods[index], ...updates };
  saveToStorage(STORAGE_KEYS.FOODS, foods);
  return foods[index];
};

export const deleteLocalFood = (id: string): boolean => {
  const foods = getFromStorage<LocalFood>(STORAGE_KEYS.FOODS);
  const filtered = foods.filter(f => f.id !== id);
  if (filtered.length === foods.length) return false;
  
  saveToStorage(STORAGE_KEYS.FOODS, filtered);
  return true;
};

// ===========================
// RECEITAS (Recipes)
// ===========================

export const addLocalRecipe = (recipe: Omit<LocalRecipe, 'id' | 'createdAt'>): LocalRecipe => {
  const recipes = getFromStorage<LocalRecipe>(STORAGE_KEYS.RECIPES);
  const newRecipe: LocalRecipe = {
    ...recipe,
    id: `local_recipe_${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  recipes.push(newRecipe);
  saveToStorage(STORAGE_KEYS.RECIPES, recipes);
  return newRecipe;
};

export const getLocalRecipes = (): LocalRecipe[] => {
  return getFromStorage<LocalRecipe>(STORAGE_KEYS.RECIPES);
};

export const updateLocalRecipe = (id: string, updates: Partial<LocalRecipe>): LocalRecipe | null => {
  const recipes = getFromStorage<LocalRecipe>(STORAGE_KEYS.RECIPES);
  const index = recipes.findIndex(r => r.id === id);
  if (index === -1) return null;
  
  recipes[index] = { ...recipes[index], ...updates };
  saveToStorage(STORAGE_KEYS.RECIPES, recipes);
  return recipes[index];
};

export const deleteLocalRecipe = (id: string): boolean => {
  const recipes = getFromStorage<LocalRecipe>(STORAGE_KEYS.RECIPES);
  const filtered = recipes.filter(r => r.id !== id);
  if (filtered.length === recipes.length) return false;
  
  saveToStorage(STORAGE_KEYS.RECIPES, filtered);
  return true;
};

// ===========================
// PLANOS ALIMENTARES (Meal Plans)
// ===========================

export const addLocalMealPlan = (mealPlan: Omit<LocalMealPlan, 'id' | 'createdAt'>): LocalMealPlan => {
  const mealPlans = getFromStorage<LocalMealPlan>(STORAGE_KEYS.MEAL_PLANS);
  const newMealPlan: LocalMealPlan = {
    ...mealPlan,
    id: `local_plan_${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  mealPlans.push(newMealPlan);
  saveToStorage(STORAGE_KEYS.MEAL_PLANS, mealPlans);
  return newMealPlan;
};

export const getLocalMealPlans = (patientId?: string): LocalMealPlan[] => {
  const mealPlans = getFromStorage<LocalMealPlan>(STORAGE_KEYS.MEAL_PLANS);
  if (patientId) {
    return mealPlans.filter(mp => mp.patientId === patientId);
  }
  return mealPlans;
};

export const updateLocalMealPlan = (id: string, updates: Partial<LocalMealPlan>): LocalMealPlan | null => {
  const mealPlans = getFromStorage<LocalMealPlan>(STORAGE_KEYS.MEAL_PLANS);
  const index = mealPlans.findIndex(mp => mp.id === id);
  if (index === -1) return null;
  
  mealPlans[index] = { ...mealPlans[index], ...updates };
  saveToStorage(STORAGE_KEYS.MEAL_PLANS, mealPlans);
  return mealPlans[index];
};

export const deleteLocalMealPlan = (id: string): boolean => {
  const mealPlans = getFromStorage<LocalMealPlan>(STORAGE_KEYS.MEAL_PLANS);
  const filtered = mealPlans.filter(mp => mp.id !== id);
  if (filtered.length === mealPlans.length) return false;
  
  saveToStorage(STORAGE_KEYS.MEAL_PLANS, filtered);
  return true;
};

// ===========================
// REGISTROS DE PROGRESSO
// ===========================

export interface LocalProgressRecord {
  id: string;
  patientId: string;
  date: string;
  weight?: number;
  bodyFat?: number;
  muscleMass?: number;
  waist?: number;
  hip?: number;
  chest?: number;
  arm?: number;
  leg?: number;
  notes?: string;
  createdAt: string;
}

export const addLocalProgressRecord = (record: Omit<LocalProgressRecord, 'id' | 'createdAt'>): LocalProgressRecord => {
  const records = getFromStorage<LocalProgressRecord>(STORAGE_KEYS.PROGRESS_RECORDS);
  const newRecord: LocalProgressRecord = {
    ...record,
    id: `local_progress_${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  records.push(newRecord);
  saveToStorage(STORAGE_KEYS.PROGRESS_RECORDS, records);
  return newRecord;
};

export const getLocalProgressRecords = (patientId?: string): LocalProgressRecord[] => {
  const records = getFromStorage<LocalProgressRecord>(STORAGE_KEYS.PROGRESS_RECORDS);
  if (patientId) {
    return records.filter(r => r.patientId === patientId);
  }
  return records;
};

// ===========================
// FUNÇÕES UTILITÁRIAS
// ===========================

export const clearAllLocalData = (): void => {
  Object.values(STORAGE_KEYS).forEach(key => {
    localStorage.removeItem(key);
  });
};

export const exportLocalData = (): string => {
  const data = {
    foods: getLocalFoods(),
    recipes: getLocalRecipes(),
    mealPlans: getLocalMealPlans(),
    progressRecords: getLocalProgressRecords(),
    exportedAt: new Date().toISOString(),
  };
  return JSON.stringify(data, null, 2);
};

export const importLocalData = (jsonData: string): boolean => {
  try {
    const data = JSON.parse(jsonData);
    if (data.foods) saveToStorage(STORAGE_KEYS.FOODS, data.foods);
    if (data.recipes) saveToStorage(STORAGE_KEYS.RECIPES, data.recipes);
    if (data.mealPlans) saveToStorage(STORAGE_KEYS.MEAL_PLANS, data.mealPlans);
    if (data.progressRecords) saveToStorage(STORAGE_KEYS.PROGRESS_RECORDS, data.progressRecords);
    return true;
  } catch (error) {
    console.error('Erro ao importar dados:', error);
    return false;
  }
};

// Inicializar com dados de exemplo se estiver vazio
export const initializeWithSampleData = (): void => {
  const foods = getLocalFoods();
  if (foods.length === 0) {
    // Adicionar alguns alimentos de exemplo
    const sampleFoods: Omit<LocalFood, 'id' | 'createdAt'>[] = [
      {
        name: 'Banana',
        category: 'Frutas',
        servingSize: 100,
        unit: 'g',
        calories: 89,
        protein: 1.1,
        carbs: 22.8,
        fats: 0.3,
        fiber: 2.6,
        sodium: 1,
      },
      {
        name: 'Frango Grelhado',
        category: 'Proteínas',
        servingSize: 100,
        unit: 'g',
        calories: 165,
        protein: 31,
        carbs: 0,
        fats: 3.6,
        fiber: 0,
        sodium: 74,
      },
      {
        name: 'Arroz Integral',
        category: 'Carboidratos',
        servingSize: 100,
        unit: 'g',
        calories: 123,
        protein: 2.6,
        carbs: 25.6,
        fats: 0.9,
        fiber: 1.6,
        sodium: 1,
      },
    ];

    sampleFoods.forEach(food => addLocalFood(food));
    console.log('✅ Dados de exemplo inicializados no localStorage');
  }
};
