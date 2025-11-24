# 🗄️ Sistema de Banco de Dados SQLite - Nutrilho

Sistema completo de banco de dados local usando SQLite para o frontend do Nutrilho.

## 📋 Índice

- [Visão Geral](#visão-geral)
- [Instalação](#instalação)
- [Estrutura](#estrutura)
- [Uso Básico](#uso-básico)
- [Repositórios](#repositórios)
- [Exemplos](#exemplos)
- [API](#api)
- [Migração de Dados](#migração-de-dados)

## 🎯 Visão Geral

O sistema de banco de dados SQLite permite armazenar todas as informações do aplicativo localmente no navegador, incluindo:

- ✅ Usuários (Pacientes e Nutricionistas)
- ✅ Alimentos e valores nutricionais
- ✅ Receitas
- ✅ Planos alimentares
- ✅ Refeições
- ✅ Registros de progresso
- ✅ Consultas
- ✅ Exames
- ✅ Mensagens
- ✅ Notificações
- ✅ Vídeos educativos
- ✅ Registros de água e sono

## 📦 Instalação

O banco de dados é automaticamente inicializado quando a aplicação é carregada através do `main.tsx`.

### Dependências

```json
{
  "sql.js": "^1.8.0"
}
```

## 📁 Estrutura

```
src/database/
├── index.ts              # Ponto de entrada principal
├── dbService.ts          # Serviço de conexão e operações básicas
├── schema.sql            # Definição completa das tabelas
├── repositories.ts       # Repositórios para cada entidade
└── seeds.ts              # Dados iniciais e seeds
```

## 🚀 Uso Básico

### Inicialização

O banco é inicializado automaticamente no `main.tsx`:

```typescript
import { initializeDatabase } from './database'

// Inicializa com dados de exemplo
await initializeDatabase(true)
```

### Acesso Direto ao Banco

```typescript
import { db } from './database'

// Executar query SQL
const users = db.query('SELECT * FROM users')

// Executar query com parâmetros
const user = db.queryOne('SELECT * FROM users WHERE email = ?', ['user@example.com'])

// Inserir dados
const userId = db.insert('users', {
  name: 'João Silva',
  email: 'joao@example.com',
  password: 'hash...',
  role: 'PATIENT',
  status: 'APPROVED'
})

// Atualizar dados
db.update('users', userId, { name: 'João Santos' })

// Deletar dados
db.delete('users', userId)
```

## 📚 Repositórios

Cada entidade tem seu próprio repositório com métodos específicos:

### UserRepository

```typescript
import { UserRepository } from './database'

// Criar usuário
const userId = UserRepository.create({
  name: 'Maria Silva',
  email: 'maria@example.com',
  password: 'hash123',
  role: 'PATIENT',
  status: 'APPROVED',
  email_verified: 1
})

// Buscar por email
const user = UserRepository.findByEmail('maria@example.com')

// Buscar por role
const nutritionists = UserRepository.findByRole('NUTRITIONIST')

// Atualizar
UserRepository.update(userId, { name: 'Maria Santos' })
```

### FoodRepository

```typescript
import { FoodRepository } from './database'

// Criar alimento
const foodId = FoodRepository.create({
  name: 'Banana',
  category: 'Frutas',
  calories: 89,
  protein: 1.1,
  carbs: 22.8,
  fats: 0.3,
  serving_size: 100,
  unit: 'g',
  is_local: 1
})

// Buscar por categoria
const fruits = FoodRepository.findByCategory('Frutas')

// Buscar com pesquisa
const results = FoodRepository.search('banana')
```

### MealPlanRepository

```typescript
import { MealPlanRepository } from './database'

// Criar plano alimentar
const planId = MealPlanRepository.create({
  patient_id: 'patient_123',
  name: 'Plano de Emagrecimento',
  description: 'Plano para perder 5kg',
  start_date: '2025-01-01',
  end_date: '2025-03-01',
  target_calories: 1800,
  status: 'ACTIVE'
})

// Buscar planos do paciente
const plans = MealPlanRepository.findByPatientId('patient_123')

// Buscar planos ativos
const activePlans = MealPlanRepository.findActive('patient_123')
```

### ProgressRecordRepository

```typescript
import { ProgressRecordRepository } from './database'

// Registrar progresso
const recordId = ProgressRecordRepository.create({
  patient_id: 'patient_123',
  date: '2025-01-15',
  weight: 75.5,
  body_fat: 22.5,
  muscle_mass: 58.5,
  waist: 85,
  notes: 'Evoluindo bem'
})

// Buscar registros do paciente
const records = ProgressRecordRepository.findByPatientId('patient_123')

// Buscar último registro
const latest = ProgressRecordRepository.getLatest('patient_123')

// Buscar por período
const periodRecords = ProgressRecordRepository.findByDateRange(
  'patient_123',
  '2025-01-01',
  '2025-01-31'
)
```

## 💡 Exemplos

### Criar um Plano Alimentar Completo

```typescript
import { 
  MealPlanRepository, 
  MealRepository, 
  MealFoodRepository 
} from './database'

// 1. Criar o plano
const planId = MealPlanRepository.create({
  patient_id: 'patient_123',
  name: 'Plano Semanal',
  target_calories: 2000,
  status: 'ACTIVE'
})

// 2. Criar refeições
const breakfastId = MealRepository.create({
  meal_plan_id: planId,
  name: 'Café da Manhã',
  time: '08:00',
  order_index: 0
})

const lunchId = MealRepository.create({
  meal_plan_id: planId,
  name: 'Almoço',
  time: '12:00',
  order_index: 1
})

// 3. Adicionar alimentos às refeições
MealFoodRepository.create({
  meal_id: breakfastId,
  food_id: 'food_banana',
  quantity: 100,
  unit: 'g'
})

MealFoodRepository.create({
  meal_id: breakfastId,
  food_id: 'food_aveia',
  quantity: 50,
  unit: 'g'
})
```

### Buscar Refeição com Detalhes dos Alimentos

```typescript
import { MealFoodRepository } from './database'

// Busca os alimentos da refeição com todos os detalhes nutricionais
const mealWithFoods = MealFoodRepository.findByMealIdWithFoodDetails(breakfastId)

console.log(mealWithFoods)
// [
//   {
//     id: 'mf_1',
//     meal_id: 'meal_1',
//     food_id: 'food_banana',
//     quantity: 100,
//     unit: 'g',
//     name: 'Banana',
//     calories: 89,
//     protein: 1.1,
//     carbs: 22.8,
//     fats: 0.3,
//     category: 'Frutas'
//   }
// ]
```

### Exportar e Importar Banco de Dados

```typescript
import { exportDatabaseFile, importDatabaseFile } from './database'

// Exportar (download automático)
exportDatabaseFile()

// Importar
const fileInput = document.getElementById('file-input')
fileInput.addEventListener('change', async (e) => {
  const file = e.target.files[0]
  await importDatabaseFile(file)
  alert('Banco de dados importado!')
})
```

## 🔧 API Completa

### dbService

| Método | Descrição |
|--------|-----------|
| `initialize()` | Inicializa o banco de dados |
| `exec(sql, params)` | Executa SQL e retorna resultado bruto |
| `query(sql, params)` | Executa SQL e retorna array de objetos |
| `queryOne(sql, params)` | Executa SQL e retorna único objeto |
| `insert(table, data)` | Insere registro e retorna ID |
| `update(table, id, data)` | Atualiza registro |
| `delete(table, id)` | Deleta registro |
| `saveDatabase()` | Salva banco no localStorage |
| `exportDatabase()` | Exporta banco como Uint8Array |
| `importDatabase(data)` | Importa banco de Uint8Array |
| `clearDatabase()` | Limpa todo o banco |
| `getStats()` | Retorna estatísticas das tabelas |

### Todos os Repositórios

Cada repositório tem os métodos básicos:

- `create(data)` - Cria novo registro
- `findById(id)` - Busca por ID
- `findAll()` - Busca todos os registros
- `update(id, data)` - Atualiza registro
- `delete(id)` - Deleta registro

Métodos específicos variam por repositório (veja documentação acima).

## 🔄 Migração de Dados

### Migrar do localStorage Antigo

Se você já tem dados no localStorage antigo:

```typescript
// Não é necessário! O novo sistema é compatível
// Use a nova API através de storageService.ts
import { 
  addLocalFood, 
  getLocalFoods, 
  addLocalRecipe 
} from './services/storageService'

// Funciona exatamente como antes, mas usa SQLite por baixo
const foods = getLocalFoods()
```

### Seeds (Dados Iniciais)

```typescript
import { seedDatabase, reseedDatabase } from './database'

// Popular banco vazio com dados iniciais
await seedDatabase()

// Limpar e repovoar
await reseedDatabase()
```

## 📊 Estatísticas

```typescript
import { db } from './database'

const stats = db.getStats()
console.log(stats)
// {
//   users: 5,
//   patients: 3,
//   nutritionists: 2,
//   foods: 150,
//   recipes: 25,
//   meal_plans: 10,
//   ...
// }
```

## 🎨 Hook React

```typescript
import { useDatabase } from './database'

function MyComponent() {
  const { db, repositories, getStats, exportDatabase } = useDatabase()
  
  const handleExport = () => {
    exportDatabase()
  }
  
  const stats = getStats()
  
  return (
    <div>
      <h2>Total de Alimentos: {stats.foods}</h2>
      <button onClick={handleExport}>Exportar Banco</button>
    </div>
  )
}
```

## ⚠️ Importante

- O banco de dados é armazenado no **localStorage** do navegador
- Limpar o cache do navegador irá **apagar todos os dados**
- Sempre faça **backups** antes de limpar o cache
- Use `exportDatabaseFile()` para criar backups

## 🤝 Suporte

Para problemas ou dúvidas:

1. Verifique o console do navegador para erros
2. Use `db.getStats()` para verificar o estado do banco
3. Tente `clearDatabase()` e `seedDatabase()` para recomeçar

---

✅ **Banco de dados completo e funcional para o Nutrilho!**
