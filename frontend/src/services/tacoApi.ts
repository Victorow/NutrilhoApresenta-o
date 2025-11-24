/**
 * TACO Service - Tabela Brasileira de Composição de Alimentos
 * 
 * Este serviço fornece acesso aos dados oficiais da TACO (UNICAMP - NEPA)
 * diretamente no frontend, sem necessidade de API externa ou servidor.
 * 
 * Funcionalidades:
 * - 60+ alimentos brasileiros mais comuns
 * - Busca por termo ou categoria
 * - Conversão automática para formato SQLite local
 * - 100% offline - dados já incluídos no app
 * 
 * Fonte: Tabela TACO 4ª edição revisada e ampliada (2011)
 */

import { searchTacoFoods, getTacoFoodsByCategory, getTacoCategories, getTacoStats, type TacoFood } from './tacoData';

/**
 * Interface para alimento no formato do banco local
 */
export interface LocalFood {
  id?: string;
  name: string;
  category: string;
  serving_size: number;
  unit: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  fiber: number;
  is_local: number; // 0 = importado da TACO, 1 = cadastrado manualmente
  source?: string;
}

/**
 * Converte alimento da TACO para formato do banco local
 */
export function convertToLocalFood(tacoFood: TacoFood): LocalFood {
  return {
    name: tacoFood.name,
    category: tacoFood.category,
    serving_size: 100, // TACO sempre usa 100g como base
    unit: 'g',
    calories: tacoFood.energy_kcal,
    protein: tacoFood.protein_g,
    carbs: tacoFood.carbs_g,
    fats: tacoFood.fats_g,
    fiber: tacoFood.fiber_g,
    is_local: 0, // Marca como importado da TACO
    source: 'TACO'
  };
}

/**
 * Serviço principal da TACO
 */
class TacoApiService {
  private isAvailable = true;

  /**
   * Busca alimentos por termo (nome ou categoria)
   */
  async searchFoods(searchTerm: string): Promise<TacoFood[]> {
    // Simula pequeno delay de rede para UX
    await new Promise(resolve => setTimeout(resolve, 100));
    return searchTacoFoods(searchTerm);
  }

  /**
   * Busca alimentos por categoria específica
   */
  async getFoodsByCategory(category: string): Promise<TacoFood[]> {
    await new Promise(resolve => setTimeout(resolve, 50));
    return getTacoFoodsByCategory(category);
  }

  /**
   * Retorna todas as categorias disponíveis
   */
  async getCategories(): Promise<string[]> {
    return getTacoCategories();
  }

  /**
   * Retorna estatísticas dos dados TACO
   */
  getStats() {
    return getTacoStats();
  }

  /**
   * Verifica se o serviço está disponível (sempre true pois é local)
   */
  async checkServer(): Promise<boolean> {
    return this.isAvailable;
  }

  /**
   * Busca alimento por ID
   */
  async getFoodById(id: string): Promise<TacoFood | null> {
    const results = await this.searchFoods('');
    return results.find(f => f.id === id) || null;
  }

  /**
   * Importa múltiplos alimentos convertendo para formato local
   */
  convertMultiple(tacoFoods: TacoFood[]): LocalFood[] {
    return tacoFoods.map(convertToLocalFood);
  }
}

// Exporta instância única do serviço
export const tacoApi = new TacoApiService();

// Exporta tipo TacoFood
export type { TacoFood };
