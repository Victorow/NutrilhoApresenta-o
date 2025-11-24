/**
 * Exemplos de uso do banco de dados SQLite em componentes React
 */

import React, { useState, useEffect } from 'react'
import {
  FoodRepository,
  MealPlanRepository,
  MealRepository,
  ProgressRecordRepository,
  type Food
} from '../database'

// ============================================
// EXEMPLO 1: Lista de Alimentos
// ============================================

export const FoodListExample: React.FC = () => {
  const [foods, setFoods] = useState<Food[]>([])
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    loadFoods()
  }, [])

  const loadFoods = () => {
    const allFoods = FoodRepository.findAll()
    setFoods(allFoods)
  }

  const handleSearch = () => {
    if (searchTerm.trim()) {
      const results = FoodRepository.search(searchTerm)
      setFoods(results)
    } else {
      loadFoods()
    }
  }

  const handleDelete = (id: string) => {
    if (confirm('Deseja deletar este alimento?')) {
      FoodRepository.delete(id)
      loadFoods()
    }
  }

  return (
    <div>
      <h2>Alimentos ({foods.length})</h2>
      
      <div style={{ marginBottom: '1rem' }}>
        <input
          type="text"
          placeholder="Buscar alimento..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
        />
        <button onClick={handleSearch}>Buscar</button>
        <button onClick={loadFoods}>Limpar</button>
      </div>

      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Categoria</th>
            <th>Calorias</th>
            <th>Proteínas</th>
            <th>Carboidratos</th>
            <th>Gorduras</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {foods.map(food => (
            <tr key={food.id}>
              <td>{food.name}</td>
              <td>{food.category}</td>
              <td>{food.calories}kcal</td>
              <td>{food.protein}g</td>
              <td>{food.carbs}g</td>
              <td>{food.fats}g</td>
              <td>
                <button onClick={() => handleDelete(food.id)}>Deletar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ============================================
// EXEMPLO 2: Formulário de Cadastro de Alimento
// ============================================

export const AddFoodExample: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    category: 'Frutas',
    calories: 0,
    protein: 0,
    carbs: 0,
    fats: 0,
    serving_size: 100,
    unit: 'g'
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      const id = FoodRepository.create({
        ...formData,
        is_local: 1
      })
      
      alert(`Alimento cadastrado com sucesso! ID: ${id}`)
      
      // Limpa o formulário
      setFormData({
        name: '',
        category: 'Frutas',
        calories: 0,
        protein: 0,
        carbs: 0,
        fats: 0,
        serving_size: 100,
        unit: 'g'
      })
    } catch (error) {
      alert('Erro ao cadastrar alimento: ' + error)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Cadastrar Alimento</h2>
      
      <div>
        <label>Nome:</label>
        <input
          type="text"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
      </div>

      <div>
        <label>Categoria:</label>
        <select
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
        >
          <option>Frutas</option>
          <option>Vegetais</option>
          <option>Proteínas</option>
          <option>Carboidratos</option>
          <option>Grãos</option>
          <option>Laticínios</option>
        </select>
      </div>

      <div>
        <label>Calorias (kcal):</label>
        <input
          type="number"
          value={formData.calories}
          onChange={(e) => setFormData({ ...formData, calories: Number(e.target.value) })}
        />
      </div>

      <div>
        <label>Proteínas (g):</label>
        <input
          type="number"
          step="0.1"
          value={formData.protein}
          onChange={(e) => setFormData({ ...formData, protein: Number(e.target.value) })}
        />
      </div>

      <div>
        <label>Carboidratos (g):</label>
        <input
          type="number"
          step="0.1"
          value={formData.carbs}
          onChange={(e) => setFormData({ ...formData, carbs: Number(e.target.value) })}
        />
      </div>

      <div>
        <label>Gorduras (g):</label>
        <input
          type="number"
          step="0.1"
          value={formData.fats}
          onChange={(e) => setFormData({ ...formData, fats: Number(e.target.value) })}
        />
      </div>

      <button type="submit">Cadastrar</button>
    </form>
  )
}

// ============================================
// EXEMPLO 3: Gráfico de Progresso
// ============================================

export const ProgressChartExample: React.FC<{ patientId: string }> = ({ patientId }) => {
  const [records, setRecords] = useState<any[]>([])

  useEffect(() => {
    loadProgress()
  }, [patientId])

  const loadProgress = () => {
    const data = ProgressRecordRepository.findByPatientId(patientId)
    setRecords(data)
  }

  const addRecord = () => {
    const weight = prompt('Digite o peso (kg):')
    const bodyFat = prompt('Digite o percentual de gordura (%):')
    
    if (weight) {
      ProgressRecordRepository.create({
        patient_id: patientId,
        date: new Date().toISOString().split('T')[0],
        weight: parseFloat(weight),
        body_fat: bodyFat ? parseFloat(bodyFat) : undefined
      })
      
      loadProgress()
      alert('Registro adicionado!')
    }
  }

  return (
    <div>
      <h2>Evolução de Peso</h2>
      <button onClick={addRecord}>Adicionar Registro</button>
      
      <table>
        <thead>
          <tr>
            <th>Data</th>
            <th>Peso (kg)</th>
            <th>Gordura (%)</th>
            <th>Massa Muscular (kg)</th>
          </tr>
        </thead>
        <tbody>
          {records.map(record => (
            <tr key={record.id}>
              <td>{new Date(record.date).toLocaleDateString()}</td>
              <td>{record.weight?.toFixed(1) || '-'}</td>
              <td>{record.body_fat?.toFixed(1) || '-'}</td>
              <td>{record.muscle_mass?.toFixed(1) || '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {records.length > 0 && (
        <div style={{ marginTop: '1rem' }}>
          <h3>Resumo</h3>
          <p>Peso inicial: {records[records.length - 1]?.weight?.toFixed(1)}kg</p>
          <p>Peso atual: {records[0]?.weight?.toFixed(1)}kg</p>
          <p>Variação: {
            (records[0]?.weight - records[records.length - 1]?.weight)?.toFixed(1)
          }kg</p>
        </div>
      )}
    </div>
  )
}

// ============================================
// EXEMPLO 4: Criar Plano Alimentar
// ============================================

export const CreateMealPlanExample: React.FC<{ patientId: string }> = ({ patientId }) => {
  const [planName, setPlanName] = useState('')
  const [targetCalories, setTargetCalories] = useState(2000)
  const [meals, setMeals] = useState([
    { name: 'Café da Manhã', time: '08:00', foods: [] },
    { name: 'Almoço', time: '12:00', foods: [] },
    { name: 'Jantar', time: '19:00', foods: [] }
  ])

  const handleCreatePlan = () => {
    if (!planName.trim()) {
      alert('Digite o nome do plano')
      return
    }

    try {
      // Cria o plano
      const planId = MealPlanRepository.create({
        patient_id: patientId,
        name: planName,
        target_calories: targetCalories,
        start_date: new Date().toISOString().split('T')[0],
        status: 'ACTIVE'
      })

      // Cria as refeições
      meals.forEach((meal, index) => {
        MealRepository.create({
          meal_plan_id: planId,
          name: meal.name,
          time: meal.time,
          order_index: index
        })

        // Aqui você adicionaria os alimentos de cada refeição
        // const mealId = ...
        // MealFoodRepository.create({ meal_id: mealId, food_id: ..., quantity: ... })
      })

      alert('Plano criado com sucesso!')
      setPlanName('')
    } catch (error) {
      alert('Erro ao criar plano: ' + error)
    }
  }

  return (
    <div>
      <h2>Criar Plano Alimentar</h2>
      
      <div>
        <label>Nome do Plano:</label>
        <input
          type="text"
          value={planName}
          onChange={(e) => setPlanName(e.target.value)}
          placeholder="Ex: Plano de Emagrecimento"
        />
      </div>

      <div>
        <label>Meta de Calorias:</label>
        <input
          type="number"
          value={targetCalories}
          onChange={(e) => setTargetCalories(Number(e.target.value))}
        />
      </div>

      <h3>Refeições</h3>
      {meals.map((meal, index) => (
        <div key={index} style={{ border: '1px solid #ccc', padding: '1rem', margin: '0.5rem 0' }}>
          <input
            type="text"
            value={meal.name}
            onChange={(e) => {
              const newMeals = [...meals]
              newMeals[index].name = e.target.value
              setMeals(newMeals)
            }}
          />
          <input
            type="time"
            value={meal.time}
            onChange={(e) => {
              const newMeals = [...meals]
              newMeals[index].time = e.target.value
              setMeals(newMeals)
            }}
          />
        </div>
      ))}

      <button onClick={() => setMeals([...meals, { name: 'Nova Refeição', time: '15:00', foods: [] }])}>
        Adicionar Refeição
      </button>

      <button onClick={handleCreatePlan} style={{ marginLeft: '1rem' }}>
        Criar Plano
      </button>
    </div>
  )
}

// ============================================
// EXEMPLO 5: Dashboard com Estatísticas
// ============================================

export const DashboardStatsExample: React.FC = () => {
  const [stats, setStats] = useState<Record<string, number>>({})

  useEffect(() => {
    loadStats()
  }, [])

  const loadStats = () => {
    const { db } = require('../database')
    const dbStats = db.getStats()
    setStats(dbStats)
  }

  return (
    <div>
      <h2>Estatísticas do Banco de Dados</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
        <div style={{ padding: '1rem', border: '1px solid #ccc', borderRadius: '8px' }}>
          <h3>Usuários</h3>
          <p style={{ fontSize: '2rem', margin: 0 }}>{stats.users || 0}</p>
        </div>

        <div style={{ padding: '1rem', border: '1px solid #ccc', borderRadius: '8px' }}>
          <h3>Alimentos</h3>
          <p style={{ fontSize: '2rem', margin: 0 }}>{stats.foods || 0}</p>
        </div>

        <div style={{ padding: '1rem', border: '1px solid #ccc', borderRadius: '8px' }}>
          <h3>Receitas</h3>
          <p style={{ fontSize: '2rem', margin: 0 }}>{stats.recipes || 0}</p>
        </div>

        <div style={{ padding: '1rem', border: '1px solid #ccc', borderRadius: '8px' }}>
          <h3>Planos Alimentares</h3>
          <p style={{ fontSize: '2rem', margin: 0 }}>{stats.meal_plans || 0}</p>
        </div>

        <div style={{ padding: '1rem', border: '1px solid #ccc', borderRadius: '8px' }}>
          <h3>Pacientes</h3>
          <p style={{ fontSize: '2rem', margin: 0 }}>{stats.patients || 0}</p>
        </div>

        <div style={{ padding: '1rem', border: '1px solid #ccc', borderRadius: '8px' }}>
          <h3>Registros de Progresso</h3>
          <p style={{ fontSize: '2rem', margin: 0 }}>{stats.progress_records || 0}</p>
        </div>
      </div>

      <button onClick={loadStats} style={{ marginTop: '1rem' }}>
        Atualizar Estatísticas
      </button>
    </div>
  )
}

// ============================================
// EXEMPLO 6: Exportar/Importar Banco
// ============================================

export const DatabaseBackupExample: React.FC = () => {
  const handleExport = () => {
    const { exportDatabaseFile } = require('../database')
    exportDatabaseFile()
    alert('Banco de dados exportado!')
  }

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const { importDatabaseFile } = require('../database')
    
    importDatabaseFile(file)
      .then(() => {
        alert('Banco de dados importado com sucesso!')
        window.location.reload()
      })
      .catch((error: any) => {
        alert('Erro ao importar: ' + error)
      })
  }

  const handleClear = () => {
    if (confirm('⚠️ Tem certeza? Todos os dados serão perdidos!')) {
      const { clearAllData } = require('../database')
      clearAllData()
      window.location.reload()
    }
  }

  return (
    <div>
      <h2>Gerenciar Banco de Dados</h2>
      
      <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
        <button onClick={handleExport}>
          📥 Exportar Backup
        </button>

        <label style={{ cursor: 'pointer' }}>
          <input
            type="file"
            accept=".db"
            onChange={handleImport}
            style={{ display: 'none' }}
          />
          <span style={{ padding: '8px 16px', background: '#007bff', color: 'white', borderRadius: '4px' }}>📤 Importar Backup</span>
        </label>

        <button onClick={handleClear} style={{ background: 'red', color: 'white' }}>
          🗑️ Limpar Dados
        </button>
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#f0f0f0', borderRadius: '8px' }}>
        <h3>ℹ️ Informações</h3>
        <ul>
          <li>Exportar: Baixa o banco de dados como arquivo .db</li>
          <li>Importar: Restaura um backup anterior</li>
          <li>Limpar: Remove TODOS os dados (não pode ser desfeito)</li>
        </ul>
      </div>
    </div>
  )
}

export default {
  FoodListExample,
  AddFoodExample,
  ProgressChartExample,
  CreateMealPlanExample,
  DashboardStatsExample,
  DatabaseBackupExample
}
