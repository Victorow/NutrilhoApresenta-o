# 🔌 Guia de Integração com Componentes Existentes

## Como Integrar o Banco de Dados SQLite nos Componentes

### Exemplo 1: FoodDatabase.tsx

**Antes (com useState e array local):**
```tsx
const [foods, setFoods] = useState<Food[]>([
  { id: '1', name: 'Arroz', ... },
  // ...
]);
```

**Depois (com SQLite):**
```tsx
import { useEffect } from 'react';
import { FoodRepository } from '../../database';

export default function FoodDatabase() {
  const [foods, setFoods] = useState<Food[]>([]);

  // Carrega alimentos do banco ao montar o componente
  useEffect(() => {
    loadFoods();
  }, []);

  const loadFoods = () => {
    const allFoods = FoodRepository.findAll();
    setFoods(allFoods.map(f => ({
      id: f.id,
      name: f.name,
      category: f.category || '',
      portion: `${f.serving_size}${f.unit}`,
      calories: f.calories || 0,
      protein: f.protein || 0,
      carbs: f.carbs || 0,
      fat: f.fats || 0,
      fiber: f.fiber || 0
    })));
  };

  // Ao adicionar novo alimento
  const handleAddFood = () => {
    const id = FoodRepository.create({
      name: formData.name,
      category: formData.category,
      serving_size: parseFloat(formData.portion),
      unit: 'g',
      calories: formData.calories,
      protein: formData.protein,
      carbs: formData.carbs,
      fats: formData.fat,
      fiber: formData.fiber,
      is_local: 1
    });
    
    loadFoods(); // Recarrega a lista
    setShowModal(false);
  };

  // Ao editar alimento
  const handleEditFood = () => {
    if (editingFood) {
      FoodRepository.update(editingFood.id, {
        name: formData.name,
        category: formData.category,
        calories: formData.calories,
        protein: formData.protein,
        carbs: formData.carbs,
        fats: formData.fat,
        fiber: formData.fiber
      });
      
      loadFoods();
      setShowModal(false);
      setEditingFood(null);
    }
  };

  // Ao deletar alimento
  const handleDeleteFood = (id: string) => {
    if (confirm('Deseja deletar este alimento?')) {
      FoodRepository.delete(id);
      loadFoods();
    }
  };

  // Buscar alimentos
  const handleSearch = () => {
    if (searchTerm.trim()) {
      const results = FoodRepository.search(searchTerm);
      setFoods(results.map(/* converter formato */));
    } else {
      loadFoods();
    }
  };
}
```

---

### Exemplo 2: CreateMealPlan.tsx

**Integração completa para criar plano alimentar:**

```tsx
import { MealPlanRepository, MealRepository, MealFoodRepository } from '../../database';

export default function CreateMealPlan() {
  const [patientId, setPatientId] = useState('');
  const [planName, setPlanName] = useState('');
  const [targetCalories, setTargetCalories] = useState(2000);
  const [meals, setMeals] = useState([
    { name: 'Café da Manhã', time: '08:00', foods: [] },
    { name: 'Almoço', time: '12:00', foods: [] },
    { name: 'Jantar', time: '19:00', foods: [] }
  ]);

  const handleSavePlan = async () => {
    try {
      // 1. Criar o plano
      const planId = MealPlanRepository.create({
        patient_id: patientId,
        name: planName,
        target_calories: targetCalories,
        start_date: new Date().toISOString().split('T')[0],
        status: 'ACTIVE'
      });

      // 2. Criar cada refeição
      for (let i = 0; i < meals.length; i++) {
        const meal = meals[i];
        
        const mealId = MealRepository.create({
          meal_plan_id: planId,
          name: meal.name,
          time: meal.time,
          order_index: i
        });

        // 3. Adicionar alimentos à refeição
        for (const food of meal.foods) {
          MealFoodRepository.create({
            meal_id: mealId,
            food_id: food.id,
            quantity: food.quantity,
            unit: food.unit
          });
        }
      }

      alert('Plano alimentar criado com sucesso!');
      // Resetar formulário ou redirecionar
      
    } catch (error) {
      console.error('Erro ao criar plano:', error);
      alert('Erro ao criar plano alimentar');
    }
  };

  return (
    // JSX do componente...
  );
}
```

---

### Exemplo 3: ProgressTracking.tsx

**Registrar e visualizar progresso:**

```tsx
import { useEffect, useState } from 'react';
import { ProgressRecordRepository } from '../../database';
import { useAuth } from '../../contexts/AuthContext';

export default function ProgressTracking() {
  const { user } = useAuth();
  const [records, setRecords] = useState([]);
  const [weight, setWeight] = useState('');
  const [bodyFat, setBodyFat] = useState('');

  useEffect(() => {
    if (user?.id) {
      loadProgress();
    }
  }, [user]);

  const loadProgress = () => {
    // Buscar registros do paciente
    const data = ProgressRecordRepository.findByPatientId(user!.id);
    setRecords(data);
  };

  const handleAddRecord = () => {
    if (!weight) {
      alert('Digite o peso');
      return;
    }

    try {
      ProgressRecordRepository.create({
        patient_id: user!.id,
        date: new Date().toISOString().split('T')[0],
        weight: parseFloat(weight),
        body_fat: bodyFat ? parseFloat(bodyFat) : undefined
      });

      loadProgress();
      setWeight('');
      setBodyFat('');
      alert('Registro adicionado!');
      
    } catch (error) {
      alert('Erro ao adicionar registro');
    }
  };

  // Calcular estatísticas
  const getStats = () => {
    if (records.length === 0) return null;

    const sorted = [...records].sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    const first = sorted[0];
    const last = sorted[sorted.length - 1];
    
    return {
      initialWeight: first.weight,
      currentWeight: last.weight,
      difference: last.weight - first.weight,
      progress: ((first.weight - last.weight) / first.weight * 100).toFixed(1)
    };
  };

  const stats = getStats();

  return (
    <div>
      <h2>Evolução de Peso</h2>
      
      {/* Formulário para adicionar */}
      <div>
        <input
          type="number"
          placeholder="Peso (kg)"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />
        <input
          type="number"
          placeholder="% Gordura (opcional)"
          value={bodyFat}
          onChange={(e) => setBodyFat(e.target.value)}
        />
        <button onClick={handleAddRecord}>Adicionar</button>
      </div>

      {/* Estatísticas */}
      {stats && (
        <div>
          <h3>Resumo</h3>
          <p>Peso inicial: {stats.initialWeight}kg</p>
          <p>Peso atual: {stats.currentWeight}kg</p>
          <p>Variação: {stats.difference.toFixed(1)}kg ({stats.progress}%)</p>
        </div>
      )}

      {/* Lista de registros */}
      <table>
        <thead>
          <tr>
            <th>Data</th>
            <th>Peso</th>
            <th>% Gordura</th>
          </tr>
        </thead>
        <tbody>
          {records.map(record => (
            <tr key={record.id}>
              <td>{new Date(record.date).toLocaleDateString()}</td>
              <td>{record.weight?.toFixed(1)}kg</td>
              <td>{record.body_fat?.toFixed(1) || '-'}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
```

---

### Exemplo 4: PatientList.tsx

**Listar pacientes do nutricionista:**

```tsx
import { useEffect, useState } from 'react';
import { PatientRepository, UserRepository } from '../../database';
import { useAuth } from '../../contexts/AuthContext';

export default function PatientList() {
  const { user } = useAuth();
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = () => {
    // Buscar pacientes do nutricionista logado
    const patientRecords = PatientRepository.findByNutritionistId(user!.id);
    
    // Buscar dados completos de cada paciente
    const patientsData = patientRecords.map(patient => {
      const userData = UserRepository.findById(patient.user_id);
      return {
        ...patient,
        ...userData
      };
    });
    
    setPatients(patientsData);
  };

  return (
    <div>
      <h2>Meus Pacientes ({patients.length})</h2>
      
      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Email</th>
            <th>Peso Atual</th>
            <th>Meta</th>
            <th>Progresso</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {patients.map(patient => (
            <tr key={patient.id}>
              <td>{patient.name}</td>
              <td>{patient.email}</td>
              <td>{patient.current_weight}kg</td>
              <td>{patient.target_weight}kg</td>
              <td>{patient.progress_percentage}%</td>
              <td>
                <button onClick={() => viewPatient(patient.id)}>Ver</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
```

---

### Exemplo 5: Dashboard com Estatísticas

```tsx
import { useEffect, useState } from 'react';
import { db } from '../../database';

export default function Dashboard() {
  const [stats, setStats] = useState({});

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = () => {
    const dbStats = db.getStats();
    setStats(dbStats);
  };

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Pacientes</h3>
          <p className="stat-number">{stats.patients || 0}</p>
        </div>
        
        <div className="stat-card">
          <h3>Planos Ativos</h3>
          <p className="stat-number">{stats.meal_plans || 0}</p>
        </div>
        
        <div className="stat-card">
          <h3>Alimentos</h3>
          <p className="stat-number">{stats.foods || 0}</p>
        </div>
        
        <div className="stat-card">
          <h3>Receitas</h3>
          <p className="stat-number">{stats.recipes || 0}</p>
        </div>
      </div>

      <button onClick={loadStats}>Atualizar</button>
    </div>
  );
}
```

---

## 🎯 Padrão Geral de Integração

### 1. Importar o Repositório
```tsx
import { FoodRepository } from '../../database';
```

### 2. Carregar Dados no useEffect
```tsx
useEffect(() => {
  loadData();
}, []);

const loadData = () => {
  const data = Repository.findAll();
  setState(data);
};
```

### 3. Criar/Atualizar/Deletar
```tsx
// Criar
const id = Repository.create({ ... });

// Atualizar
Repository.update(id, { ... });

// Deletar
Repository.delete(id);

// Sempre recarregar após mudanças
loadData();
```

---

## ✅ Benefícios da Integração

1. **Dados Persistentes**: Mantém dados entre recarregamentos
2. **Queries Eficientes**: Busca e filtragem rápidas
3. **Relacionamentos**: Queries com JOIN automático
4. **Type-Safe**: TypeScript garante tipos corretos
5. **Backup**: Facilita exportação/importação

---

## 📝 Checklist de Integração

Para cada componente que usar dados:

- [ ] Importar repositório necessário
- [ ] Carregar dados no `useEffect`
- [ ] Substituir arrays estáticos por dados do banco
- [ ] Atualizar handlers para usar repositório
- [ ] Recarregar dados após mudanças
- [ ] Tratar erros adequadamente
- [ ] Testar CRUD completo

---

**🚀 Com essas integrações, todos os dados estarão persistidos localmente no SQLite!**
