/**
 * Ponto de entrada principal para o sistema de banco de dados
 * Exporta todos os serviços, repositórios e utilitários
 */

import db from './dbService';
import { seedDatabase, reseedDatabase } from './seeds';
import * as repositories from './repositories';

// Exporta o serviço de banco de dados
export { db };

// Exporta os repositórios
export * from './repositories';
export * from './repositoriesExtended';

// Exporta funções de seed
export { seedDatabase, reseedDatabase };

/**
 * Inicializa o banco de dados completo
 * Deve ser chamado na inicialização da aplicação
 */
export const initializeDatabase = async (withSeed: boolean = true): Promise<void> => {
  try {
    console.log('🚀 Inicializando sistema de banco de dados...');
    
    // Inicializa o banco
    await db.initialize();
    
    // Popula com dados iniciais se solicitado
    if (withSeed) {
      await seedDatabase();
    }
    
    console.log('✅ Sistema de banco de dados pronto para uso');
    
    // Mostra estatísticas
    const stats = db.getStats();
    console.log('📊 Estatísticas do banco:', stats);
  } catch (error) {
    console.error('❌ Erro ao inicializar banco de dados:', error);
    throw error;
  }
};

/**
 * Exporta o banco de dados para download
 */
export const exportDatabaseFile = (): void => {
  try {
    const data = db.exportDatabase();
    const blob = new Blob([data as any], { type: 'application/octet-stream' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `nutrilho_backup_${new Date().toISOString().split('T')[0]}.db`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    console.log('✅ Banco de dados exportado com sucesso');
  } catch (error) {
    console.error('❌ Erro ao exportar banco de dados:', error);
    throw error;
  }
};

/**
 * Importa um arquivo de banco de dados
 */
export const importDatabaseFile = (file: File): Promise<void> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (event) => {
      try {
        const data = new Uint8Array(event.target?.result as ArrayBuffer);
        db.importDatabase(data);
        console.log('✅ Banco de dados importado com sucesso');
        resolve();
      } catch (error) {
        console.error('❌ Erro ao importar banco de dados:', error);
        reject(error);
      }
    };
    
    reader.onerror = () => {
      reject(new Error('Erro ao ler arquivo'));
    };
    
    reader.readAsArrayBuffer(file);
  });
};

/**
 * Limpa completamente o banco de dados
 */
export const clearAllData = (): void => {
  if (confirm('⚠️ Tem certeza que deseja limpar TODOS os dados? Esta ação não pode ser desfeita!')) {
    db.clearDatabase();
    console.log('✅ Todos os dados foram limpos');
  }
};

/**
 * Hook React para usar o banco de dados
 */
export const useDatabase = () => {
  return {
    db,
    repositories,
    exportDatabase: exportDatabaseFile,
    importDatabase: importDatabaseFile,
    clearAll: clearAllData,
    getStats: () => db.getStats()
  };
};

// Exporta repositórios individuais para facilitar importação
export const {
  UserRepository,
  PatientRepository,
  NutritionistRepository,
  FoodRepository,
  RecipeRepository,
  MealPlanRepository,
  MealRepository,
  MealFoodRepository,
  ProgressRecordRepository
} = repositories;

// Exporta tipos
export type {
  User,
  Patient,
  Nutritionist,
  Food,
  Recipe,
  MealPlan,
  Meal,
  MealFood,
  ProgressRecord
} from './repositories';

export default {
  db,
  initializeDatabase,
  repositories,
  seedDatabase,
  reseedDatabase,
  exportDatabaseFile,
  importDatabaseFile,
  clearAllData,
  useDatabase
};
