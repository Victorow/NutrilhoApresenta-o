import { useState, useEffect } from 'react';
import {
  getLocalFoods,
  getLocalRecipes,
  getLocalMealPlans,
  getLocalProgressRecords,
  addLocalFood,
  addLocalRecipe,
  addLocalMealPlan,
  addLocalProgressRecord,
  initializeWithSampleData,
  LocalFood,
  LocalRecipe,
  LocalMealPlan,
  LocalProgressRecord,
} from '../services/localStorageService';

// Hook para combinar dados da API com dados locais
export const useFoods = () => {
  const [foods, setFoods] = useState<LocalFood[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Inicializar com dados de exemplo se necessário
    initializeWithSampleData();
    
    // Carregar dados locais
    const localFoods = getLocalFoods();
    setFoods(localFoods);
    setLoading(false);

    // TODO: Aqui você pode adicionar a lógica para buscar da API
    // e combinar com os dados locais
    // const apiResponse = await fetch('/api/foods');
    // const apiFoods = await apiResponse.json();
    // setFoods([...apiFoods, ...localFoods]);
  }, []);

  const addFood = (food: Omit<LocalFood, 'id' | 'createdAt'>) => {
    const newFood = addLocalFood(food);
    setFoods(prev => [...prev, newFood]);
    return newFood;
  };

  return { foods, loading, addFood, refreshFoods: () => setFoods(getLocalFoods()) };
};

export const useRecipes = () => {
  const [recipes, setRecipes] = useState<LocalRecipe[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const localRecipes = getLocalRecipes();
    setRecipes(localRecipes);
    setLoading(false);
  }, []);

  const addRecipe = (recipe: Omit<LocalRecipe, 'id' | 'createdAt'>) => {
    const newRecipe = addLocalRecipe(recipe);
    setRecipes(prev => [...prev, newRecipe]);
    return newRecipe;
  };

  return { recipes, loading, addRecipe, refreshRecipes: () => setRecipes(getLocalRecipes()) };
};

export const useMealPlans = (patientId?: string) => {
  const [mealPlans, setMealPlans] = useState<LocalMealPlan[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const localPlans = getLocalMealPlans(patientId);
    setMealPlans(localPlans);
    setLoading(false);
  }, [patientId]);

  const addMealPlan = (plan: Omit<LocalMealPlan, 'id' | 'createdAt'>) => {
    const newPlan = addLocalMealPlan(plan);
    setMealPlans(prev => [...prev, newPlan]);
    return newPlan;
  };

  return { mealPlans, loading, addMealPlan, refreshMealPlans: () => setMealPlans(getLocalMealPlans(patientId)) };
};

export const useProgressRecords = (patientId?: string) => {
  const [records, setRecords] = useState<LocalProgressRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const localRecords = getLocalProgressRecords(patientId);
    setRecords(localRecords);
    setLoading(false);
  }, [patientId]);

  const addRecord = (record: Omit<LocalProgressRecord, 'id' | 'createdAt'>) => {
    const newRecord = addLocalProgressRecord(record);
    setRecords(prev => [...prev, newRecord]);
    return newRecord;
  };

  return { records, loading, addRecord, refreshRecords: () => setRecords(getLocalProgressRecords(patientId)) };
};
