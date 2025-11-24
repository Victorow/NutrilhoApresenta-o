/**
 * TACO DATA - Tabela Brasileira de Composição de Alimentos
 * Dados extraídos da TACO 4ª edição revisada e ampliada (2011)
 * UNICAMP - NEPA
 * 
 * Fonte: http://www.nepa.unicamp.br/taco/tabela.php
 */

export interface TacoFood {
  id: string;
  name: string;
  category: string;
  energy_kcal: number;
  protein_g: number;
  carbs_g: number;
  fats_g: number;
  fiber_g: number;
}

// Base de dados TACO com alimentos mais comuns brasileiros
export const TACO_FOODS: TacoFood[] = [
  // CEREAIS E DERIVADOS
  {
    id: 'taco_001',
    name: 'Arroz, integral, cozido',
    category: 'Cereais e derivados',
    energy_kcal: 124,
    protein_g: 2.6,
    carbs_g: 25.8,
    fats_g: 1.0,
    fiber_g: 2.7
  },
  {
    id: 'taco_002',
    name: 'Arroz, tipo 1, cozido',
    category: 'Cereais e derivados',
    energy_kcal: 128,
    protein_g: 2.5,
    carbs_g: 28.1,
    fats_g: 0.2,
    fiber_g: 0.2
  },
  {
    id: 'taco_003',
    name: 'Arroz, tipo 2, cozido',
    category: 'Cereais e derivados',
    energy_kcal: 128,
    protein_g: 2.5,
    carbs_g: 28.1,
    fats_g: 0.2,
    fiber_g: 0.2
  },
  {
    id: 'taco_004',
    name: 'Aveia, flocos, crua',
    category: 'Cereais e derivados',
    energy_kcal: 394,
    protein_g: 13.9,
    carbs_g: 66.6,
    fats_g: 8.5,
    fiber_g: 9.1
  },
  {
    id: 'taco_005',
    name: 'Biscoito, cream cracker',
    category: 'Cereais e derivados',
    energy_kcal: 432,
    protein_g: 9.4,
    carbs_g: 71.3,
    fats_g: 11.9,
    fiber_g: 2.5
  },
  {
    id: 'taco_006',
    name: 'Macarrão, cozido',
    category: 'Cereais e derivados',
    energy_kcal: 111,
    protein_g: 3.7,
    carbs_g: 23.0,
    fats_g: 0.3,
    fiber_g: 0.9
  },
  {
    id: 'taco_007',
    name: 'Pão francês',
    category: 'Cereais e derivados',
    energy_kcal: 300,
    protein_g: 8.0,
    carbs_g: 58.6,
    fats_g: 3.1,
    fiber_g: 2.3
  },
  {
    id: 'taco_008',
    name: 'Pão de forma, integral',
    category: 'Cereais e derivados',
    energy_kcal: 253,
    protein_g: 10.3,
    carbs_g: 43.5,
    fats_g: 3.5,
    fiber_g: 5.9
  },
  {
    id: 'taco_009',
    name: 'Pão de forma, tradicional',
    category: 'Cereais e derivados',
    energy_kcal: 269,
    protein_g: 8.1,
    carbs_g: 50.0,
    fats_g: 3.3,
    fiber_g: 2.7
  },
  {
    id: 'taco_010',
    name: 'Tapioca, farinha',
    category: 'Cereais e derivados',
    energy_kcal: 352,
    protein_g: 0.6,
    carbs_g: 86.4,
    fats_g: 0.2,
    fiber_g: 1.0
  },

  // LEGUMINOSAS
  {
    id: 'taco_011',
    name: 'Feijão, carioca, cozido',
    category: 'Leguminosas',
    energy_kcal: 76,
    protein_g: 4.8,
    carbs_g: 13.6,
    fats_g: 0.5,
    fiber_g: 8.5
  },
  {
    id: 'taco_012',
    name: 'Feijão, preto, cozido',
    category: 'Leguminosas',
    energy_kcal: 77,
    protein_g: 4.5,
    carbs_g: 14.0,
    fats_g: 0.5,
    fiber_g: 8.4
  },
  {
    id: 'taco_013',
    name: 'Grão de bico, cozido',
    category: 'Leguminosas',
    energy_kcal: 122,
    protein_g: 6.8,
    carbs_g: 19.8,
    fats_g: 2.0,
    fiber_g: 7.6
  },
  {
    id: 'taco_014',
    name: 'Lentilha, cozida',
    category: 'Leguminosas',
    energy_kcal: 93,
    protein_g: 6.3,
    carbs_g: 16.3,
    fats_g: 0.5,
    fiber_g: 7.9
  },
  {
    id: 'taco_015',
    name: 'Soja, extrato solúvel',
    category: 'Leguminosas',
    energy_kcal: 38,
    protein_g: 3.0,
    carbs_g: 3.0,
    fats_g: 1.5,
    fiber_g: 0.3
  },

  // CARNES E DERIVADOS
  {
    id: 'taco_016',
    name: 'Frango, peito, sem pele, grelhado',
    category: 'Carnes e derivados',
    energy_kcal: 165,
    protein_g: 31.0,
    carbs_g: 0.0,
    fats_g: 3.6,
    fiber_g: 0.0
  },
  {
    id: 'taco_017',
    name: 'Frango, coxa, sem pele, cozida',
    category: 'Carnes e derivados',
    energy_kcal: 171,
    protein_g: 23.0,
    carbs_g: 0.0,
    fats_g: 8.1,
    fiber_g: 0.0
  },
  {
    id: 'taco_018',
    name: 'Frango, sobrecoxa, sem pele, cozida',
    category: 'Carnes e derivados',
    energy_kcal: 188,
    protein_g: 21.5,
    carbs_g: 0.0,
    fats_g: 10.9,
    fiber_g: 0.0
  },
  {
    id: 'taco_019',
    name: 'Carne, bovina, alcatra, sem gordura, grelhada',
    category: 'Carnes e derivados',
    energy_kcal: 198,
    protein_g: 30.7,
    carbs_g: 0.0,
    fats_g: 7.6,
    fiber_g: 0.0
  },
  {
    id: 'taco_020',
    name: 'Carne, bovina, contrafilé, sem gordura, grelhado',
    category: 'Carnes e derivados',
    energy_kcal: 222,
    protein_g: 29.6,
    carbs_g: 0.0,
    fats_g: 10.7,
    fiber_g: 0.0
  },
  {
    id: 'taco_021',
    name: 'Carne, bovina, patinho, sem gordura, cozida',
    category: 'Carnes e derivados',
    energy_kcal: 169,
    protein_g: 30.8,
    carbs_g: 0.0,
    fats_g: 4.1,
    fiber_g: 0.0
  },
  {
    id: 'taco_022',
    name: 'Ovo, galinha, inteiro, cozido',
    category: 'Carnes e derivados',
    energy_kcal: 146,
    protein_g: 13.3,
    carbs_g: 0.6,
    fats_g: 9.5,
    fiber_g: 0.0
  },
  {
    id: 'taco_023',
    name: 'Ovo, galinha, gema, cozida',
    category: 'Carnes e derivados',
    energy_kcal: 353,
    protein_g: 16.1,
    carbs_g: 1.6,
    fats_g: 30.8,
    fiber_g: 0.0
  },
  {
    id: 'taco_024',
    name: 'Ovo, galinha, clara, cozida',
    category: 'Carnes e derivados',
    energy_kcal: 51,
    protein_g: 10.9,
    carbs_g: 0.8,
    fats_g: 0.0,
    fiber_g: 0.0
  },
  {
    id: 'taco_025',
    name: 'Peixe, tilápia, filé, grelhado',
    category: 'Carnes e derivados',
    energy_kcal: 132,
    protein_g: 26.9,
    carbs_g: 0.0,
    fats_g: 2.7,
    fiber_g: 0.0
  },

  // LEITES E DERIVADOS
  {
    id: 'taco_026',
    name: 'Leite, vaca, integral',
    category: 'Leites e derivados',
    energy_kcal: 61,
    protein_g: 2.9,
    carbs_g: 4.6,
    fats_g: 3.2,
    fiber_g: 0.0
  },
  {
    id: 'taco_027',
    name: 'Leite, vaca, desnatado',
    category: 'Leites e derivados',
    energy_kcal: 35,
    protein_g: 3.0,
    carbs_g: 4.9,
    fats_g: 0.2,
    fiber_g: 0.0
  },
  {
    id: 'taco_028',
    name: 'Iogurte, natural, desnatado',
    category: 'Leites e derivados',
    energy_kcal: 51,
    protein_g: 4.7,
    carbs_g: 6.8,
    fats_g: 0.2,
    fiber_g: 0.0
  },
  {
    id: 'taco_029',
    name: 'Iogurte, natural, integral',
    category: 'Leites e derivados',
    energy_kcal: 61,
    protein_g: 3.6,
    carbs_g: 4.7,
    fats_g: 3.0,
    fiber_g: 0.0
  },
  {
    id: 'taco_030',
    name: 'Queijo, minas, frescal',
    category: 'Leites e derivados',
    energy_kcal: 264,
    protein_g: 17.4,
    carbs_g: 3.1,
    fats_g: 20.8,
    fiber_g: 0.0
  },
  {
    id: 'taco_031',
    name: 'Queijo, muçarela',
    category: 'Leites e derivados',
    energy_kcal: 289,
    protein_g: 25.4,
    carbs_g: 3.6,
    fats_g: 19.5,
    fiber_g: 0.0
  },
  {
    id: 'taco_032',
    name: 'Requeijão, cremoso',
    category: 'Leites e derivados',
    energy_kcal: 239,
    protein_g: 8.0,
    carbs_g: 3.0,
    fats_g: 22.0,
    fiber_g: 0.0
  },

  // FRUTAS
  {
    id: 'taco_033',
    name: 'Banana, nanica',
    category: 'Frutas',
    energy_kcal: 92,
    protein_g: 1.3,
    carbs_g: 23.8,
    fats_g: 0.1,
    fiber_g: 1.9
  },
  {
    id: 'taco_034',
    name: 'Banana, prata',
    category: 'Frutas',
    energy_kcal: 98,
    protein_g: 1.3,
    carbs_g: 26.0,
    fats_g: 0.1,
    fiber_g: 2.0
  },
  {
    id: 'taco_035',
    name: 'Maçã, Fuji, com casca',
    category: 'Frutas',
    energy_kcal: 56,
    protein_g: 0.3,
    carbs_g: 15.2,
    fats_g: 0.1,
    fiber_g: 1.3
  },
  {
    id: 'taco_036',
    name: 'Laranja, pera',
    category: 'Frutas',
    energy_kcal: 46,
    protein_g: 0.9,
    carbs_g: 11.7,
    fats_g: 0.1,
    fiber_g: 1.1
  },
  {
    id: 'taco_037',
    name: 'Mamão, papaia',
    category: 'Frutas',
    energy_kcal: 40,
    protein_g: 0.5,
    carbs_g: 10.4,
    fats_g: 0.1,
    fiber_g: 1.0
  },
  {
    id: 'taco_038',
    name: 'Abacate',
    category: 'Frutas',
    energy_kcal: 160,
    protein_g: 2.0,
    carbs_g: 8.5,
    fats_g: 14.8,
    fiber_g: 6.7
  },
  {
    id: 'taco_039',
    name: 'Abacaxi, cru',
    category: 'Frutas',
    energy_kcal: 48,
    protein_g: 0.5,
    carbs_g: 12.3,
    fats_g: 0.1,
    fiber_g: 1.0
  },
  {
    id: 'taco_040',
    name: 'Melancia',
    category: 'Frutas',
    energy_kcal: 30,
    protein_g: 0.6,
    carbs_g: 7.6,
    fats_g: 0.2,
    fiber_g: 0.3
  },

  // VERDURAS E LEGUMES
  {
    id: 'taco_041',
    name: 'Alface, crespa',
    category: 'Verduras e legumes',
    energy_kcal: 11,
    protein_g: 1.3,
    carbs_g: 1.7,
    fats_g: 0.2,
    fiber_g: 2.0
  },
  {
    id: 'taco_042',
    name: 'Tomate, salada',
    category: 'Verduras e legumes',
    energy_kcal: 15,
    protein_g: 1.0,
    carbs_g: 3.1,
    fats_g: 0.2,
    fiber_g: 1.2
  },
  {
    id: 'taco_043',
    name: 'Cenoura, crua',
    category: 'Verduras e legumes',
    energy_kcal: 34,
    protein_g: 1.3,
    carbs_g: 7.7,
    fats_g: 0.2,
    fiber_g: 3.2
  },
  {
    id: 'taco_044',
    name: 'Batata, inglesa, cozida',
    category: 'Verduras e legumes',
    energy_kcal: 52,
    protein_g: 1.2,
    carbs_g: 11.9,
    fats_g: 0.1,
    fiber_g: 1.3
  },
  {
    id: 'taco_045',
    name: 'Batata doce, crua',
    category: 'Verduras e legumes',
    energy_kcal: 77,
    protein_g: 0.6,
    carbs_g: 18.4,
    fats_g: 0.1,
    fiber_g: 2.2
  },
  {
    id: 'taco_046',
    name: 'Brócolis, cozido',
    category: 'Verduras e legumes',
    energy_kcal: 25,
    protein_g: 3.6,
    carbs_g: 4.0,
    fats_g: 0.4,
    fiber_g: 2.9
  },
  {
    id: 'taco_047',
    name: 'Cebola, crua',
    category: 'Verduras e legumes',
    energy_kcal: 38,
    protein_g: 1.2,
    carbs_g: 8.9,
    fats_g: 0.2,
    fiber_g: 1.8
  },
  {
    id: 'taco_048',
    name: 'Couve-flor, cozida',
    category: 'Verduras e legumes',
    energy_kcal: 18,
    protein_g: 1.7,
    carbs_g: 2.8,
    fats_g: 0.2,
    fiber_g: 2.0
  },
  {
    id: 'taco_049',
    name: 'Abobrinha, italiana, cozida',
    category: 'Verduras e legumes',
    energy_kcal: 19,
    protein_g: 1.6,
    carbs_g: 3.5,
    fats_g: 0.2,
    fiber_g: 1.9
  },
  {
    id: 'taco_050',
    name: 'Mandioca, cozida',
    category: 'Verduras e legumes',
    energy_kcal: 125,
    protein_g: 0.6,
    carbs_g: 30.1,
    fats_g: 0.3,
    fiber_g: 1.6
  },

  // ÓLEOS E GORDURAS
  {
    id: 'taco_051',
    name: 'Azeite de oliva',
    category: 'Óleos e gorduras',
    energy_kcal: 884,
    protein_g: 0.0,
    carbs_g: 0.0,
    fats_g: 100.0,
    fiber_g: 0.0
  },
  {
    id: 'taco_052',
    name: 'Óleo de soja',
    category: 'Óleos e gorduras',
    energy_kcal: 884,
    protein_g: 0.0,
    carbs_g: 0.0,
    fats_g: 100.0,
    fiber_g: 0.0
  },
  {
    id: 'taco_053',
    name: 'Manteiga, sem sal',
    category: 'Óleos e gorduras',
    energy_kcal: 717,
    protein_g: 0.8,
    carbs_g: 0.1,
    fats_g: 81.1,
    fiber_g: 0.0
  },

  // OLEAGINOSAS
  {
    id: 'taco_054',
    name: 'Amendoim, torrado, sem sal',
    category: 'Oleaginosas',
    energy_kcal: 544,
    protein_g: 27.2,
    carbs_g: 20.3,
    fats_g: 43.9,
    fiber_g: 8.0
  },
  {
    id: 'taco_055',
    name: 'Castanha-do-pará',
    category: 'Oleaginosas',
    energy_kcal: 656,
    protein_g: 14.5,
    carbs_g: 15.1,
    fats_g: 63.5,
    fiber_g: 7.9
  },
  {
    id: 'taco_056',
    name: 'Castanha-de-caju, torrada, sem sal',
    category: 'Oleaginosas',
    energy_kcal: 570,
    protein_g: 18.5,
    carbs_g: 29.1,
    fats_g: 46.3,
    fiber_g: 3.7
  },
  {
    id: 'taco_057',
    name: 'Nozes',
    category: 'Oleaginosas',
    energy_kcal: 654,
    protein_g: 15.2,
    carbs_g: 13.7,
    fats_g: 65.2,
    fiber_g: 6.7
  },
  {
    id: 'taco_058',
    name: 'Amêndoa, torrada, sem sal',
    category: 'Oleaginosas',
    energy_kcal: 631,
    protein_g: 19.5,
    carbs_g: 20.8,
    fats_g: 55.8,
    fiber_g: 11.6
  },

  // AÇÚCARES E DOCES
  {
    id: 'taco_059',
    name: 'Açúcar cristal',
    category: 'Açúcares e doces',
    energy_kcal: 387,
    protein_g: 0.0,
    carbs_g: 99.9,
    fats_g: 0.0,
    fiber_g: 0.0
  },
  {
    id: 'taco_060',
    name: 'Mel de abelha',
    category: 'Açúcares e doces',
    energy_kcal: 309,
    protein_g: 0.3,
    carbs_g: 84.0,
    fats_g: 0.0,
    fiber_g: 0.4
  },
];

// Função para buscar alimentos por termo
export function searchTacoFoods(searchTerm: string): TacoFood[] {
  const term = searchTerm.toLowerCase().trim();
  
  if (!term) {
    return TACO_FOODS;
  }

  return TACO_FOODS.filter(food => 
    food.name.toLowerCase().includes(term) ||
    food.category.toLowerCase().includes(term)
  );
}

// Função para buscar por categoria
export function getTacoFoodsByCategory(category: string): TacoFood[] {
  return TACO_FOODS.filter(food => food.category === category);
}

// Função para obter todas as categorias
export function getTacoCategories(): string[] {
  const categories = new Set(TACO_FOODS.map(food => food.category));
  return Array.from(categories).sort();
}

// Função para obter estatísticas
export function getTacoStats() {
  return {
    totalFoods: TACO_FOODS.length,
    categories: getTacoCategories().length,
    averageCalories: Math.round(
      TACO_FOODS.reduce((sum, food) => sum + food.energy_kcal, 0) / TACO_FOODS.length
    )
  };
}
