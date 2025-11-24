# 🎯 Guia Rápido - Banco de Dados SQLite Nutrilho

## ✅ Status da Implementação

✔️ **SQLite instalado e configurado**  
✔️ **Schema completo com 19 tabelas**  
✔️ **Repositórios para todas as entidades**  
✔️ **Sistema de seeds com dados iniciais**  
✔️ **Integração com código existente**  
✔️ **Exportação e importação de dados**  
✔️ **Exemplos de uso em React**

## 📂 Arquivos Criados

```
frontend/
├── src/
│   ├── database/
│   │   ├── index.ts          # ⭐ Ponto de entrada principal
│   │   ├── dbService.ts      # Serviço de conexão SQLite
│   │   ├── schema.sql        # Definição das tabelas
│   │   ├── repositories.ts   # Repositórios CRUD
│   │   ├── seeds.ts          # Dados iniciais
│   │   └── examples.tsx      # Exemplos de uso React
│   ├── services/
│   │   └── storageService.ts # Interface compatível com localStorage
│   └── sql.js.d.ts           # Tipos TypeScript
└── DATABASE_README.md        # 📖 Documentação completa
```

## 🚀 Como Usar

### 1. Importar o banco de dados

```typescript
import { db, FoodRepository, UserRepository } from './database'
```

### 2. Criar um alimento

```typescript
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
```

### 3. Buscar alimentos

```typescript
// Todos os alimentos
const allFoods = FoodRepository.findAll()

// Por categoria
const fruits = FoodRepository.findByCategory('Frutas')

// Buscar
const results = FoodRepository.search('banana')
```

### 4. Criar um plano alimentar

```typescript
import { MealPlanRepository, MealRepository, MealFoodRepository } from './database'

// 1. Criar plano
const planId = MealPlanRepository.create({
  patient_id: 'patient_123',
  name: 'Plano Semanal',
  target_calories: 2000,
  status: 'ACTIVE'
})

// 2. Criar refeição
const mealId = MealRepository.create({
  meal_plan_id: planId,
  name: 'Café da Manhã',
  time: '08:00',
  order_index: 0
})

// 3. Adicionar alimentos
MealFoodRepository.create({
  meal_id: mealId,
  food_id: 'food_123',
  quantity: 100,
  unit: 'g'
})
```

### 5. Registrar progresso

```typescript
import { ProgressRecordRepository } from './database'

ProgressRecordRepository.create({
  patient_id: 'patient_123',
  date: '2025-01-15',
  weight: 75.5,
  body_fat: 22.5,
  muscle_mass: 58.5
})

// Buscar registros
const records = ProgressRecordRepository.findByPatientId('patient_123')
```

## 🔄 Migração do localStorage

O sistema é **100% compatível** com o código anterior! Use a mesma API:

```typescript
import { 
  addLocalFood, 
  getLocalFoods,
  addLocalRecipe 
} from './services/storageService'

// Funciona igual, mas usa SQLite por baixo
const foods = getLocalFoods()
```

## 💾 Backup e Restauração

```typescript
import { exportDatabaseFile, importDatabaseFile } from './database'

// Exportar (download automático)
exportDatabaseFile()

// Importar
await importDatabaseFile(file)
```

## 📊 Tabelas Disponíveis

| Tabela | Descrição |
|--------|-----------|
| `users` | Usuários do sistema |
| `patients` | Perfis de pacientes |
| `nutritionists` | Perfis de nutricionistas |
| `foods` | Alimentos e valores nutricionais |
| `recipes` | Receitas |
| `meal_plans` | Planos alimentares |
| `meals` | Refeições dos planos |
| `meal_foods` | Alimentos das refeições |
| `progress_records` | Registros de peso/medidas |
| `consultations` | Consultas |
| `exams` | Exames |
| `messages` | Mensagens entre usuários |
| `notifications` | Notificações |
| `videos` | Vídeos educativos |
| `water_intake` | Registro de água |
| `sleep_records` | Registro de sono |
| `recipe_favorites` | Receitas favoritas |

## 🎨 Exemplos em React

Veja exemplos completos em `src/database/examples.tsx`:

- Lista de alimentos com busca
- Formulário de cadastro
- Gráfico de progresso
- Criação de planos alimentares
- Dashboard com estatísticas
- Exportar/Importar backup

## 📖 Documentação Completa

Leia `DATABASE_README.md` para:
- API completa de todos os repositórios
- Exemplos avançados
- Boas práticas
- Troubleshooting

## ⚡ Próximos Passos

1. **Testar a aplicação**: `npm run dev`
2. **Ver dados iniciais**: Abra o console e veja os logs de inicialização
3. **Explorar estatísticas**: Use `db.getStats()` no console
4. **Criar backups**: Use `exportDatabaseFile()` regularmente

## 🆘 Ajuda

### Ver estatísticas no console:
```javascript
const { db } = await import('./database')
console.log(db.getStats())
```

### Ver todos os alimentos:
```javascript
const { FoodRepository } = await import('./database')
console.log(FoodRepository.findAll())
```

### Limpar banco:
```javascript
const { db } = await import('./database')
db.clearDatabase()
```

---

✅ **Banco de dados SQLite completo e pronto para uso!**
