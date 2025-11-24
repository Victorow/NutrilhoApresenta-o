/**
 * Serviço de armazenamento integrado
 * Usa SQLite como principal e mantém compatibilidade com localStorage
 */

import {
  FoodRepository,
  RecipeRepository,
  MealPlanRepository,
  MealRepository,
  MealFoodRepository,
  ProgressRecordRepository,
  type Food,
  type Recipe,
  type MealPlan
} from '../database';

// ===========================
// ALIMENTOS (Foods)
// ===========================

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

export const addLocalFood = (food: Omit<LocalFood, 'id' | 'createdAt'>): LocalFood => {
  const id = FoodRepository.create({
    name: food.name,
    category: food.category,
    serving_size: food.servingSize,
    unit: food.unit,
    calories: food.calories,
    protein: food.protein,
    carbs: food.carbs,
    fats: food.fats,
    fiber: food.fiber,
    sodium: food.sodium,
    is_local: 1
  });

  const newFood = FoodRepository.findById(id);
  
  return {
    id: newFood!.id,
    name: newFood!.name,
    category: newFood!.category || '',
    servingSize: newFood!.serving_size || 0,
    unit: newFood!.unit || '',
    calories: newFood!.calories || 0,
    protein: newFood!.protein || 0,
    carbs: newFood!.carbs || 0,
    fats: newFood!.fats || 0,
    fiber: newFood!.fiber,
    sodium: newFood!.sodium,
    createdAt: newFood!.created_at
  };
};

export const getLocalFoods = (): LocalFood[] => {
  const foods = FoodRepository.findAll();
  
  return foods.map(f => ({
    id: f.id,
    name: f.name,
    category: f.category || '',
    servingSize: f.serving_size || 0,
    unit: f.unit || '',
    calories: f.calories || 0,
    protein: f.protein || 0,
    carbs: f.carbs || 0,
    fats: f.fats || 0,
    fiber: f.fiber,
    sodium: f.sodium,
    createdAt: f.created_at
  }));
};

export const updateLocalFood = (id: string, updates: Partial<LocalFood>): LocalFood | null => {
  const updateData: Partial<Food> = {};
  
  if (updates.name) updateData.name = updates.name;
  if (updates.category) updateData.category = updates.category;
  if (updates.servingSize) updateData.serving_size = updates.servingSize;
  if (updates.unit) updateData.unit = updates.unit;
  if (updates.calories !== undefined) updateData.calories = updates.calories;
  if (updates.protein !== undefined) updateData.protein = updates.protein;
  if (updates.carbs !== undefined) updateData.carbs = updates.carbs;
  if (updates.fats !== undefined) updateData.fats = updates.fats;
  if (updates.fiber !== undefined) updateData.fiber = updates.fiber;
  if (updates.sodium !== undefined) updateData.sodium = updates.sodium;
  
  FoodRepository.update(id, updateData);
  
  const food = FoodRepository.findById(id);
  if (!food) return null;
  
  return {
    id: food.id,
    name: food.name,
    category: food.category || '',
    servingSize: food.serving_size || 0,
    unit: food.unit || '',
    calories: food.calories || 0,
    protein: food.protein || 0,
    carbs: food.carbs || 0,
    fats: food.fats || 0,
    fiber: food.fiber,
    sodium: food.sodium,
    createdAt: food.created_at
  };
};

export const deleteLocalFood = (id: string): boolean => {
  return FoodRepository.delete(id);
};

// ===========================
// RECEITAS (Recipes)
// ===========================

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

export const addLocalRecipe = (recipe: Omit<LocalRecipe, 'id' | 'createdAt'>): LocalRecipe => {
  const id = RecipeRepository.create({
    title: recipe.title,
    description: recipe.description,
    ingredients: recipe.ingredients,
    instructions: recipe.instructions,
    category: recipe.category,
    difficulty: recipe.difficulty,
    prep_time: recipe.prepTime,
    servings: recipe.servings,
    calories: recipe.calories,
    protein: recipe.protein,
    carbs: recipe.carbs,
    fats: recipe.fats,
    image_url: recipe.imageUrl,
    likes: 0,
    is_local: 1
  });

  const newRecipe = RecipeRepository.findById(id);
  
  return {
    id: newRecipe!.id,
    title: newRecipe!.title,
    description: newRecipe!.description || '',
    ingredients: newRecipe!.ingredients,
    instructions: newRecipe!.instructions,
    category: newRecipe!.category || '',
    difficulty: newRecipe!.difficulty || '',
    prepTime: newRecipe!.prep_time || 0,
    servings: newRecipe!.servings || 0,
    calories: newRecipe!.calories || 0,
    protein: newRecipe!.protein || 0,
    carbs: newRecipe!.carbs || 0,
    fats: newRecipe!.fats || 0,
    imageUrl: newRecipe!.image_url,
    createdAt: newRecipe!.created_at
  };
};

export const getLocalRecipes = (): LocalRecipe[] => {
  const recipes = RecipeRepository.findAll();
  
  return recipes.map(r => ({
    id: r.id,
    title: r.title,
    description: r.description || '',
    ingredients: r.ingredients,
    instructions: r.instructions,
    category: r.category || '',
    difficulty: r.difficulty || '',
    prepTime: r.prep_time || 0,
    servings: r.servings || 0,
    calories: r.calories || 0,
    protein: r.protein || 0,
    carbs: r.carbs || 0,
    fats: r.fats || 0,
    imageUrl: r.image_url,
    createdAt: r.created_at
  }));
};

export const updateLocalRecipe = (id: string, updates: Partial<LocalRecipe>): LocalRecipe | null => {
  const updateData: Partial<Recipe> = {};
  
  if (updates.title) updateData.title = updates.title;
  if (updates.description) updateData.description = updates.description;
  if (updates.ingredients) updateData.ingredients = updates.ingredients;
  if (updates.instructions) updateData.instructions = updates.instructions;
  if (updates.category) updateData.category = updates.category;
  if (updates.difficulty) updateData.difficulty = updates.difficulty;
  if (updates.prepTime !== undefined) updateData.prep_time = updates.prepTime;
  if (updates.servings !== undefined) updateData.servings = updates.servings;
  if (updates.calories !== undefined) updateData.calories = updates.calories;
  if (updates.protein !== undefined) updateData.protein = updates.protein;
  if (updates.carbs !== undefined) updateData.carbs = updates.carbs;
  if (updates.fats !== undefined) updateData.fats = updates.fats;
  if (updates.imageUrl) updateData.image_url = updates.imageUrl;
  
  RecipeRepository.update(id, updateData);
  
  const recipe = RecipeRepository.findById(id);
  if (!recipe) return null;
  
  return {
    id: recipe.id,
    title: recipe.title,
    description: recipe.description || '',
    ingredients: recipe.ingredients,
    instructions: recipe.instructions,
    category: recipe.category || '',
    difficulty: recipe.difficulty || '',
    prepTime: recipe.prep_time || 0,
    servings: recipe.servings || 0,
    calories: recipe.calories || 0,
    protein: recipe.protein || 0,
    carbs: recipe.carbs || 0,
    fats: recipe.fats || 0,
    imageUrl: recipe.image_url,
    createdAt: recipe.created_at
  };
};

export const deleteLocalRecipe = (id: string): boolean => {
  return RecipeRepository.delete(id);
};

// ===========================
// PLANOS ALIMENTARES (Meal Plans)
// ===========================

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

export const addLocalMealPlan = (mealPlan: Omit<LocalMealPlan, 'id' | 'createdAt'>): LocalMealPlan => {
  const planId = MealPlanRepository.create({
    patient_id: mealPlan.patientId,
    name: mealPlan.name,
    description: mealPlan.description,
    start_date: mealPlan.startDate,
    end_date: mealPlan.endDate,
    target_calories: mealPlan.targetCalories,
    status: 'ACTIVE'
  });

  // Adiciona as refeições
  mealPlan.meals.forEach((meal, index) => {
    const mealId = MealRepository.create({
      meal_plan_id: planId,
      name: meal.name,
      time: meal.time,
      order_index: index
    });

    // Adiciona os alimentos da refeição
    meal.foods.forEach(food => {
      MealFoodRepository.create({
        meal_id: mealId,
        food_id: food.foodId,
        quantity: food.quantity,
        unit: food.unit
      });
    });
  });

  const newPlan = MealPlanRepository.findById(planId);
  const meals = MealRepository.findByMealPlanId(planId);
  
  return {
    id: newPlan!.id,
    patientId: newPlan!.patient_id,
    name: newPlan!.name,
    description: newPlan!.description || '',
    startDate: newPlan!.start_date || '',
    endDate: newPlan!.end_date || '',
    targetCalories: newPlan!.target_calories || 0,
    meals: meals.map(m => {
      const mealFoods = MealFoodRepository.findByMealId(m.id);
      return {
        id: m.id,
        name: m.name,
        time: m.time || '',
        foods: mealFoods.map(mf => ({
          foodId: mf.food_id,
          quantity: mf.quantity,
          unit: mf.unit || ''
        }))
      };
    }),
    createdAt: newPlan!.created_at
  };
};

export const getLocalMealPlans = (patientId?: string): LocalMealPlan[] => {
  const plans = patientId 
    ? MealPlanRepository.findByPatientId(patientId)
    : MealPlanRepository.findActive(patientId || '');
  
  return plans.map(p => {
    const meals = MealRepository.findByMealPlanId(p.id);
    
    return {
      id: p.id,
      patientId: p.patient_id,
      name: p.name,
      description: p.description || '',
      startDate: p.start_date || '',
      endDate: p.end_date || '',
      targetCalories: p.target_calories || 0,
      meals: meals.map(m => {
        const mealFoods = MealFoodRepository.findByMealId(m.id);
        return {
          id: m.id,
          name: m.name,
          time: m.time || '',
          foods: mealFoods.map(mf => ({
            foodId: mf.food_id,
            quantity: mf.quantity,
            unit: mf.unit || ''
          }))
        };
      }),
      createdAt: p.created_at
    };
  });
};

export const updateLocalMealPlan = (id: string, updates: Partial<LocalMealPlan>): LocalMealPlan | null => {
  const updateData: Partial<MealPlan> = {};
  
  if (updates.name) updateData.name = updates.name;
  if (updates.description) updateData.description = updates.description;
  if (updates.startDate) updateData.start_date = updates.startDate;
  if (updates.endDate) updateData.end_date = updates.endDate;
  if (updates.targetCalories !== undefined) updateData.target_calories = updates.targetCalories;
  
  MealPlanRepository.update(id, updateData);
  
  const plan = MealPlanRepository.findById(id);
  if (!plan) return null;
  
  const meals = MealRepository.findByMealPlanId(id);
  
  return {
    id: plan.id,
    patientId: plan.patient_id,
    name: plan.name,
    description: plan.description || '',
    startDate: plan.start_date || '',
    endDate: plan.end_date || '',
    targetCalories: plan.target_calories || 0,
    meals: meals.map(m => {
      const mealFoods = MealFoodRepository.findByMealId(m.id);
      return {
        id: m.id,
        name: m.name,
        time: m.time || '',
        foods: mealFoods.map(mf => ({
          foodId: mf.food_id,
          quantity: mf.quantity,
          unit: mf.unit || ''
        }))
      };
    }),
    createdAt: plan.created_at
  };
};

export const deleteLocalMealPlan = (id: string): boolean => {
  return MealPlanRepository.delete(id);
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
  const id = ProgressRecordRepository.create({
    patient_id: record.patientId,
    date: record.date,
    weight: record.weight,
    body_fat: record.bodyFat,
    muscle_mass: record.muscleMass,
    waist: record.waist,
    hip: record.hip,
    chest: record.chest,
    arm: record.arm,
    leg: record.leg,
    notes: record.notes
  });

  const newRecord = ProgressRecordRepository.findById(id);
  
  return {
    id: newRecord!.id,
    patientId: newRecord!.patient_id,
    date: newRecord!.date,
    weight: newRecord!.weight,
    bodyFat: newRecord!.body_fat,
    muscleMass: newRecord!.muscle_mass,
    waist: newRecord!.waist,
    hip: newRecord!.hip,
    chest: newRecord!.chest,
    arm: newRecord!.arm,
    leg: newRecord!.leg,
    notes: newRecord!.notes,
    createdAt: newRecord!.created_at
  };
};

export const getLocalProgressRecords = (patientId?: string): LocalProgressRecord[] => {
  const records = patientId 
    ? ProgressRecordRepository.findByPatientId(patientId)
    : [];
  
  return records.map(r => ({
    id: r.id,
    patientId: r.patient_id,
    date: r.date,
    weight: r.weight,
    bodyFat: r.body_fat,
    muscleMass: r.muscle_mass,
    waist: r.waist,
    hip: r.hip,
    chest: r.chest,
    arm: r.arm,
    leg: r.leg,
    notes: r.notes,
    createdAt: r.created_at
  }));
};

// ===========================
// FUNÇÕES UTILITÁRIAS
// ===========================

export const clearAllLocalData = (): void => {
  if (confirm('⚠️ Tem certeza que deseja limpar TODOS os dados?')) {
    const { db } = require('../database');
    db.clearDatabase();
  }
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

export const initializeWithSampleData = (): void => {
  const foods = getLocalFoods();
  if (foods.length === 0) {
    const { seedDatabase } = require('../database');
    seedDatabase();
  }
};
