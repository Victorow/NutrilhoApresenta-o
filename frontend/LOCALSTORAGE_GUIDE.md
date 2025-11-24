# Sistema de Dados Locais - Nutrilho Frontend

## 📦 Visão Geral

O Nutrilho agora possui um sistema de armazenamento local que permite adicionar e gerenciar dados diretamente no frontend, sem depender do backend. Os dados são armazenados no **localStorage** do navegador e persistem entre sessões.

## 🎯 Funcionalidades

### Tipos de Dados Suportados:

1. **Alimentos (Foods)** - Cadastre novos alimentos com informações nutricionais
2. **Receitas (Recipes)** - Crie receitas com ingredientes e modo de preparo
3. **Planos Alimentares (Meal Plans)** - Monte planos completos de refeições
4. **Registros de Progresso (Progress Records)** - Acompanhe medidas e peso

## 🚀 Como Usar

### 1. Importar o Serviço

```typescript
import {
  addLocalFood,
  getLocalFoods,
  addLocalRecipe,
  getLocalRecipes,
  addLocalMealPlan,
  getLocalMealPlans,
  initializeWithSampleData,
} from './services/localStorageService';
```

### 2. Usar os Hooks (Recomendado)

```typescript
import { useFoods, useRecipes, useMealPlans } from './hooks/useLocalData';

function MeuComponente() {
  const { foods, addFood, loading } = useFoods();
  
  const handleAddFood = () => {
    addFood({
      name: 'Maçã',
      category: 'Frutas',
      servingSize: 150,
      unit: 'g',
      calories: 78,
      protein: 0.4,
      carbs: 20.8,
      fats: 0.3,
      fiber: 3.6,
      sodium: 2,
    });
  };

  return (
    <div>
      {loading ? <p>Carregando...</p> : (
        <ul>
          {foods.map(food => (
            <li key={food.id}>{food.name} - {food.calories} kcal</li>
          ))}
        </ul>
      )}
      <button onClick={handleAddFood}>Adicionar Maçã</button>
    </div>
  );
}
```

## 📝 Exemplos de Uso

### Adicionar um Alimento

```typescript
const novoAlimento = addLocalFood({
  name: 'Batata Doce',
  category: 'Carboidratos',
  servingSize: 100,
  unit: 'g',
  calories: 86,
  protein: 1.6,
  carbs: 20.1,
  fats: 0.1,
  fiber: 3.0,
  sodium: 36,
});
```

### Adicionar uma Receita

```typescript
const novaReceita = addLocalRecipe({
  title: 'Smoothie de Banana',
  description: 'Smoothie energético para pós-treino',
  ingredients: '1 banana\n200ml leite\n1 colher whey',
  instructions: '1. Bata tudo no liquidificador\n2. Sirva gelado',
  category: 'Bebidas',
  difficulty: 'Fácil',
  prepTime: 5,
  servings: 1,
  calories: 250,
  protein: 25,
  carbs: 35,
  fats: 5,
});
```

### Adicionar um Plano Alimentar

```typescript
const novoPlano = addLocalMealPlan({
  patientId: 'patient_123',
  name: 'Plano Hipertrofia',
  description: 'Plano para ganho de massa muscular',
  startDate: '2025-11-24',
  endDate: '2025-12-24',
  targetCalories: 3000,
  meals: [
    {
      id: 'meal_1',
      name: 'Café da Manhã',
      time: '07:00',
      foods: [
        { foodId: 'local_food_123', quantity: 50, unit: 'g' },
        { foodId: 'local_food_124', quantity: 200, unit: 'ml' },
      ],
    },
  ],
});
```

### Registrar Progresso

```typescript
const novoRegistro = addLocalProgressRecord({
  patientId: 'patient_123',
  date: '2025-11-24',
  weight: 75.5,
  bodyFat: 15.2,
  muscleMass: 60.3,
  waist: 80,
  hip: 95,
  notes: 'Progresso constante, boa evolução',
});
```

## 🔄 Integração com API

O sistema está preparado para trabalhar em conjunto com a API do backend:

```typescript
// Os dados locais e da API são combinados automaticamente
const { foods } = useFoods();
// foods contém: dados da API + dados locais
```

## 💾 Gerenciamento de Dados

### Exportar Todos os Dados

```typescript
import { exportLocalData } from './services/localStorageService';

const jsonData = exportLocalData();
// Salvar em arquivo ou enviar para backup
const blob = new Blob([jsonData], { type: 'application/json' });
const url = URL.createObjectURL(blob);
// Download do arquivo...
```

### Importar Dados

```typescript
import { importLocalData } from './services/localStorageService';

const success = importLocalData(jsonString);
if (success) {
  console.log('Dados importados com sucesso!');
}
```

### Limpar Todos os Dados

```typescript
import { clearAllLocalData } from './services/localStorageService';

clearAllLocalData();
console.log('Todos os dados locais foram removidos');
```

## 🎨 Inicialização Automática

O sistema inicializa automaticamente com dados de exemplo na primeira vez:

```typescript
// Chamado automaticamente no primeiro useEffect
initializeWithSampleData();
```

Dados de exemplo incluem:
- ✅ Banana (Fruta)
- ✅ Frango Grelhado (Proteína)
- ✅ Arroz Integral (Carboidrato)

## 📊 Estrutura dos Dados

### LocalFood
```typescript
interface LocalFood {
  id: string;              // Gerado automaticamente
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
  createdAt: string;       // ISO timestamp
}
```

### LocalRecipe
```typescript
interface LocalRecipe {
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
```

## 🔍 Filtros e Buscas

```typescript
// Buscar alimentos por categoria
const fruits = getLocalFoods().filter(f => f.category === 'Frutas');

// Buscar receitas fáceis
const easyRecipes = getLocalRecipes().filter(r => r.difficulty === 'Fácil');

// Planos de um paciente específico
const myPlans = getLocalMealPlans('patient_123');

// Progresso dos últimos 30 dias
const records = getLocalProgressRecords('patient_123')
  .filter(r => {
    const recordDate = new Date(r.date);
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    return recordDate >= thirtyDaysAgo;
  })
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
```

## ⚠️ Limitações

- **Capacidade**: localStorage tem limite de ~5-10MB (depende do navegador)
- **Segurança**: Dados não são criptografados
- **Persistência**: Dados podem ser limpos se o usuário limpar o cache do navegador
- **Sincronização**: Não há sincronização entre dispositivos

## 🆕 Próximos Passos

Para produção, considere:
1. Implementar sincronização com backend
2. Adicionar criptografia para dados sensíveis
3. Implementar IndexedDB para maior capacidade
4. Adicionar sincronização offline-first com Service Workers

## 📱 Compatibilidade

✅ Chrome/Edge  
✅ Firefox  
✅ Safari  
✅ Opera  
✅ Mobile Browsers

---

**Desenvolvido para Nutrilho - Sistema de Gestão Nutricional** 🥗
