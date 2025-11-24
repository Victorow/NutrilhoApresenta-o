/**
 * Repositórios para operações específicas de cada entidade
 */

import db from './dbService';

// ====================================
// TYPES
// ====================================

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: 'PATIENT' | 'NUTRITIONIST' | 'ADMIN';
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'INACTIVE';
  avatar?: string;
  phone?: string;
  email_verified: number;
  birth_date?: string;
  city?: string;
  state?: string;
  patientId?: string;
  nutritionistId?: string;
  created_at: string;
  updated_at: string;
}

export interface Patient {
  id: string;
  user_id: string;
  nutritionist_id?: string;
  age?: number;
  gender?: string;
  date_of_birth?: string;
  current_weight?: number;
  target_weight?: number;
  height?: number;
  goal?: string;
  observations?: string;
  medical_conditions?: string;
  allergies?: string;
  activity_level?: string;
  last_consultation?: string;
  next_consultation?: string;
  progress_percentage: number;
  created_at: string;
  updated_at: string;
}

export interface Nutritionist {
  id: string;
  user_id: string;
  crn: string;
  specialty?: string;
  specialization?: string;
  bio?: string;
  years_experience?: number;
  education?: string;
  consultation_price?: number;
  rating?: number;
  accepts_new_patients: number;
  created_at: string;
  updated_at: string;
}

export interface Food {
  id: string;
  name: string;
  category?: string;
  calories?: number;
  protein?: number;
  carbs?: number;
  fats?: number;
  fiber?: number;
  sodium?: number;
  serving_size?: number;
  unit?: string;
  vitamins?: string;
  minerals?: string;
  description?: string;
  is_local: number;
  created_by?: string;
  created_at: string;
}

export interface Recipe {
  id: string;
  nutritionist_id?: string;
  title: string;
  description?: string;
  prep_time?: number;
  servings?: number;
  difficulty?: string;
  category?: string;
  ingredients: string;
  instructions: string;
  calories?: number;
  protein?: number;
  carbs?: number;
  fats?: number;
  image_url?: string;
  likes: number;
  is_local: number;
  created_at: string;
  updated_at: string;
}

export interface MealPlan {
  id: string;
  patient_id: string;
  nutritionist_id?: string;
  name: string;
  description?: string;
  start_date?: string;
  end_date?: string;
  target_calories?: number;
  total_calories?: number;
  target_protein?: number;
  target_carbs?: number;
  target_fats?: number;
  status: 'ACTIVE' | 'COMPLETED' | 'CANCELLED';
  created_at: string;
}

export interface Meal {
  id: string;
  meal_plan_id: string;
  name: string;
  time?: string;
  description?: string;
  meal_type?: string;
  day_of_week?: number;
  order_index?: number;
  total_calories?: number;
  created_at: string;
}

export interface MealFood {
  id: string;
  meal_id: string;
  food_id: string;
  quantity: number;
  unit?: string;
  created_at: string;
}

export interface ProgressRecord {
  id: string;
  patient_id: string;
  date: string;
  weight?: number;
  height?: number;
  waist?: number;
  hip?: number;
  arm?: number;
  leg?: number;
  chest?: number;
  body_fat?: number;
  muscle_mass?: number;
  notes?: string;
  created_at: string;
}

// ====================================
// USERS REPOSITORY
// ====================================

export const UserRepository = {
  create(data: Omit<User, 'id' | 'created_at' | 'updated_at'>): string {
    return db.insert('users', data);
  },

  findById(id: string): User | null {
    return db.queryOne<User>('SELECT * FROM users WHERE id = ?', [id]);
  },

  findByEmail(email: string): User | null {
    return db.queryOne<User>('SELECT * FROM users WHERE email = ?', [email]);
  },

  findAll(): User[] {
    return db.query<User>('SELECT * FROM users');
  },

  findByRole(role: string): User[] {
    return db.query<User>('SELECT * FROM users WHERE role = ?', [role]);
  },

  update(id: string, data: Partial<User>): boolean {
    return db.update('users', id, data);
  },

  delete(id: string): boolean {
    return db.delete('users', id);
  }
};

// ====================================
// PATIENTS REPOSITORY
// ====================================

export const PatientRepository = {
  create(data: Omit<Patient, 'id' | 'created_at' | 'updated_at'>): string {
    return db.insert('patients', data);
  },

  findById(id: string): Patient | null {
    return db.queryOne<Patient>('SELECT * FROM patients WHERE id = ?', [id]);
  },

  findByUserId(userId: string): Patient | null {
    return db.queryOne<Patient>('SELECT * FROM patients WHERE user_id = ?', [userId]);
  },

  findByNutritionistId(nutritionistId: string): Patient[] {
    return db.query<Patient>('SELECT * FROM patients WHERE nutritionist_id = ?', [nutritionistId]);
  },

  findAll(): Patient[] {
    return db.query<Patient>('SELECT * FROM patients');
  },

  update(id: string, data: Partial<Patient>): boolean {
    return db.update('patients', id, data);
  },

  delete(id: string): boolean {
    return db.delete('patients', id);
  }
};

// ====================================
// NUTRITIONISTS REPOSITORY
// ====================================

export const NutritionistRepository = {
  create(data: Omit<Nutritionist, 'id' | 'created_at' | 'updated_at'>): string {
    return db.insert('nutritionists', data);
  },

  findById(id: string): Nutritionist | null {
    return db.queryOne<Nutritionist>('SELECT * FROM nutritionists WHERE id = ?', [id]);
  },

  findByUserId(userId: string): Nutritionist | null {
    return db.queryOne<Nutritionist>('SELECT * FROM nutritionists WHERE user_id = ?', [userId]);
  },

  findByCRN(crn: string): Nutritionist | null {
    return db.queryOne<Nutritionist>('SELECT * FROM nutritionists WHERE crn = ?', [crn]);
  },

  findAll(): Nutritionist[] {
    return db.query<Nutritionist>('SELECT * FROM nutritionists');
  },

  update(id: string, data: Partial<Nutritionist>): boolean {
    return db.update('nutritionists', id, data);
  },

  delete(id: string): boolean {
    return db.delete('nutritionists', id);
  }
};

// ====================================
// FOODS REPOSITORY
// ====================================

export const FoodRepository = {
  create(data: Omit<Food, 'id' | 'created_at'>): string {
    return db.insert('foods', data);
  },

  findById(id: string): Food | null {
    return db.queryOne<Food>('SELECT * FROM foods WHERE id = ?', [id]);
  },

  findAll(): Food[] {
    return db.query<Food>('SELECT * FROM foods ORDER BY name');
  },

  findByCategory(category: string): Food[] {
    return db.query<Food>('SELECT * FROM foods WHERE category = ? ORDER BY name', [category]);
  },

  search(query: string): Food[] {
    const searchQuery = `%${query}%`;
    return db.query<Food>(
      'SELECT * FROM foods WHERE name LIKE ? OR category LIKE ? ORDER BY name',
      [searchQuery, searchQuery]
    );
  },

  update(id: string, data: Partial<Food>): boolean {
    return db.update('foods', id, data);
  },

  delete(id: string): boolean {
    return db.delete('foods', id);
  }
};

// ====================================
// RECIPES REPOSITORY
// ====================================

export const RecipeRepository = {
  create(data: Omit<Recipe, 'id' | 'created_at' | 'updated_at'>): string {
    return db.insert('recipes', data);
  },

  findById(id: string): Recipe | null {
    return db.queryOne<Recipe>('SELECT * FROM recipes WHERE id = ?', [id]);
  },

  findAll(): Recipe[] {
    return db.query<Recipe>('SELECT * FROM recipes ORDER BY created_at DESC');
  },

  findByCategory(category: string): Recipe[] {
    return db.query<Recipe>(
      'SELECT * FROM recipes WHERE category = ? ORDER BY created_at DESC',
      [category]
    );
  },

  findByNutritionistId(nutritionistId: string): Recipe[] {
    return db.query<Recipe>(
      'SELECT * FROM recipes WHERE nutritionist_id = ? ORDER BY created_at DESC',
      [nutritionistId]
    );
  },

  search(query: string): Recipe[] {
    const searchQuery = `%${query}%`;
    return db.query<Recipe>(
      'SELECT * FROM recipes WHERE title LIKE ? OR description LIKE ? ORDER BY created_at DESC',
      [searchQuery, searchQuery]
    );
  },

  update(id: string, data: Partial<Recipe>): boolean {
    return db.update('recipes', id, data);
  },

  delete(id: string): boolean {
    return db.delete('recipes', id);
  }
};

// ====================================
// MEAL PLANS REPOSITORY
// ====================================

export const MealPlanRepository = {
  create(data: Omit<MealPlan, 'id' | 'created_at'>): string {
    return db.insert('meal_plans', data);
  },

  findById(id: string): MealPlan | null {
    return db.queryOne<MealPlan>('SELECT * FROM meal_plans WHERE id = ?', [id]);
  },

  findByPatientId(patientId: string): MealPlan[] {
    return db.query<MealPlan>(
      'SELECT * FROM meal_plans WHERE patient_id = ? ORDER BY created_at DESC',
      [patientId]
    );
  },

  findActive(patientId: string): MealPlan[] {
    return db.query<MealPlan>(
      'SELECT * FROM meal_plans WHERE patient_id = ? AND status = ? ORDER BY created_at DESC',
      [patientId, 'ACTIVE']
    );
  },

  update(id: string, data: Partial<MealPlan>): boolean {
    return db.update('meal_plans', id, data);
  },

  delete(id: string): boolean {
    return db.delete('meal_plans', id);
  }
};

// ====================================
// MEALS REPOSITORY
// ====================================

export const MealRepository = {
  create(data: Omit<Meal, 'id' | 'created_at'>): string {
    return db.insert('meals', data);
  },

  findById(id: string): Meal | null {
    return db.queryOne<Meal>('SELECT * FROM meals WHERE id = ?', [id]);
  },

  findByMealPlanId(mealPlanId: string): Meal[] {
    return db.query<Meal>(
      'SELECT * FROM meals WHERE meal_plan_id = ?',
      [mealPlanId]
    );
  },

  update(id: string, data: Partial<Meal>): boolean {
    return db.update('meals', id, data);
  },

  delete(id: string): boolean {
    return db.delete('meals', id);
  }
};

// ====================================
// MEAL FOODS REPOSITORY
// ====================================

export const MealFoodRepository = {
  create(data: Omit<MealFood, 'id' | 'created_at'>): string {
    return db.insert('meal_foods', data);
  },

  findByMealId(mealId: string): MealFood[] {
    return db.query<MealFood>(
      'SELECT * FROM meal_foods WHERE meal_id = ?',
      [mealId]
    );
  },

  findByMealIdWithFoodDetails(mealId: string): any[] {
    return db.query(
      `SELECT mf.*, f.name, f.calories, f.protein, f.carbs, f.fats, f.category
       FROM meal_foods mf
       JOIN foods f ON mf.food_id = f.id
       WHERE mf.meal_id = ?`,
      [mealId]
    );
  },

  delete(id: string): boolean {
    return db.delete('meal_foods', id);
  }
};

// ====================================
// PROGRESS RECORDS REPOSITORY
// ====================================

export const ProgressRecordRepository = {
  create(data: Omit<ProgressRecord, 'id' | 'created_at'>): string {
    return db.insert('progress_records', data);
  },

  findById(id: string): ProgressRecord | null {
    return db.queryOne<ProgressRecord>('SELECT * FROM progress_records WHERE id = ?', [id]);
  },

  findByPatientId(patientId: string): ProgressRecord[] {
    return db.query<ProgressRecord>(
      'SELECT * FROM progress_records WHERE patient_id = ? ORDER BY date DESC',
      [patientId]
    );
  },

  findByDateRange(patientId: string, startDate: string, endDate: string): ProgressRecord[] {
    return db.query<ProgressRecord>(
      'SELECT * FROM progress_records WHERE patient_id = ? AND date BETWEEN ? AND ? ORDER BY date',
      [patientId, startDate, endDate]
    );
  },

  getLatest(patientId: string): ProgressRecord | null {
    return db.queryOne<ProgressRecord>(
      'SELECT * FROM progress_records WHERE patient_id = ? ORDER BY date DESC LIMIT 1',
      [patientId]
    );
  },

  update(id: string, data: Partial<ProgressRecord>): boolean {
    return db.update('progress_records', id, data);
  },

  delete(id: string): boolean {
    return db.delete('progress_records', id);
  }
};

// ====================================
// EXPORT ALL
// ====================================

export default {
  UserRepository,
  PatientRepository,
  NutritionistRepository,
  FoodRepository,
  RecipeRepository,
  MealPlanRepository,
  MealRepository,
  MealFoodRepository,
  ProgressRecordRepository
};
