import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Search, Plus, X, Copy, Save, Send } from 'lucide-react';
import Button from '../../components/Button';
import Input from '../../components/Input';
import ToastContainer from '../../components/ToastContainer';
import { useToast } from '../../hooks/useToast';
import { useAuth } from '../../contexts/AuthContext';
import { PatientRepository, FoodRepository, MealPlanRepository, MealRepository, MealFoodRepository, NutritionistRepository, UserRepository } from '../../database';
import './CreateMealPlan.css';

interface Food {
  id: string;
  name: string;
  portion: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

interface Meal {
  id: string;
  name: string;
  time: string;
  foods: (Food & { quantity: number })[];
}

export default function CreateMealPlan() {
  const navigate = useNavigate();
  const params = useParams();
  const { toasts, showSuccess, showError, removeToast } = useToast();
  const { user } = useAuth();
  
  // Pegar patientId da URL se estiver presente
  const patientIdFromUrl = params.patientId;
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMeal, setSelectedMeal] = useState<string>('breakfast');
  const [meals, setMeals] = useState<Meal[]>([
    { id: 'breakfast', name: 'Café da Manhã', time: '08:00', foods: [] },
    { id: 'morning-snack', name: 'Lanche da Manhã', time: '10:30', foods: [] },
    { id: 'lunch', name: 'Almoço', time: '12:30', foods: [] },
    { id: 'afternoon-snack', name: 'Lanche da Tarde', time: '16:00', foods: [] },
    { id: 'dinner', name: 'Jantar', time: '19:30', foods: [] },
    { id: 'supper', name: 'Ceia', time: '21:30', foods: [] }
  ]);
  
  // Estados adicionais para SQLite
  const [selectedPatient, setSelectedPatient] = useState<string>('');
  const [patients, setPatients] = useState<any[]>([]);
  const [foodDatabase, setFoodDatabase] = useState<Food[]>([]);
  const [planName, setPlanName] = useState('');
  const [planDescription, setPlanDescription] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [loading, setLoading] = useState(true);

  // Carregar dados iniciais do banco
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        setLoading(true);
        
        if (!user?.id) {
          showError('Usuário não autenticado');
          navigate('/login');
          return;
        }
        
        // Buscar nutricionista primeiro
        const nutritionist = NutritionistRepository.findByUserId(user.id);
        if (!nutritionist) {
          showError('Nutricionista não encontrado');
          setLoading(false);
          return;
        }
        
        // Carregar pacientes do nutricionista
        const loadedPatients = PatientRepository.findByNutritionistId(nutritionist.id);
        console.log('Pacientes encontrados para criar plano:', loadedPatients.length);
        setPatients(loadedPatients);
        
        // Se houver patientId na URL, definir automaticamente
        if (patientIdFromUrl) {
          console.log('PatientId encontrado na URL:', patientIdFromUrl);
          // Verificar se o paciente existe na lista
          const patientExists = loadedPatients.find((p: any) => p.id === patientIdFromUrl);
          if (patientExists) {
            setSelectedPatient(patientIdFromUrl);
            console.log('Paciente selecionado automaticamente:', patientIdFromUrl);
          } else {
            console.warn('Paciente não encontrado na lista:', patientIdFromUrl);
            showError('Paciente não encontrado');
          }
        }
        
        // Carregar alimentos do banco
        const loadedFoods = FoodRepository.findAll();
        const mappedFoods: Food[] = loadedFoods.map(f => ({
          id: f.id,
          name: f.name,
          portion: `${f.serving_size}${f.unit || 'g'}`,
          calories: f.calories || 0,
          protein: f.protein || 0,
          carbs: f.carbs || 0,
          fat: f.fats || 0
        }));
        setFoodDatabase(mappedFoods);
        
        // Carregar rascunho se existir (apenas se não houver patientId na URL)
        if (!patientIdFromUrl) {
          const draft = localStorage.getItem('meal_plan_draft');
          if (draft) {
            try {
              const parsed = JSON.parse(draft);
              setSelectedPatient(parsed.selectedPatient || '');
              setPlanName(parsed.planName || '');
              setPlanDescription(parsed.planDescription || '');
              setStartDate(parsed.startDate || '');
              setEndDate(parsed.endDate || '');
              if (parsed.meals) {
                setMeals(parsed.meals);
              }
            } catch (error) {
              // Erro ao carregar rascunho - silenciar
            }
          }
        }
        
        setLoading(false);
      } catch (error) {
        showError('Erro ao carregar dados do banco.');
        setLoading(false);
      }
    };
    
    loadInitialData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, patientIdFromUrl]);

  const filteredFoods = searchTerm.trim() === ''
    ? foodDatabase
    : foodDatabase.filter(food =>
        food.name.toLowerCase().includes(searchTerm.toLowerCase())
      );

  const addFoodToMeal = (food: Food) => {
    setMeals(meals.map(meal => {
      if (meal.id === selectedMeal) {
        return {
          ...meal,
          foods: [...meal.foods, { ...food, quantity: 1 }]
        };
      }
      return meal;
    }));
  };

  const removeFoodFromMeal = (mealId: string, foodId: string) => {
    setMeals(meals.map(meal => {
      if (meal.id === mealId) {
        return {
          ...meal,
          foods: meal.foods.filter(f => f.id !== foodId)
        };
      }
      return meal;
    }));
  };

  const updateFoodQuantity = (mealId: string, foodId: string, quantity: number) => {
    setMeals(meals.map(meal => {
      if (meal.id === mealId) {
        return {
          ...meal,
          foods: meal.foods.map(f => f.id === foodId ? { ...f, quantity } : f)
        };
      }
      return meal;
    }));
  };

  const getCurrentMeal = () => meals.find(m => m.id === selectedMeal);

  const calculateTotals = () => {
    const allFoods = meals.flatMap(meal => meal.foods);
    return {
      calories: allFoods.reduce((sum, f) => sum + (f.calories * f.quantity), 0),
      protein: allFoods.reduce((sum, f) => sum + (f.protein * f.quantity), 0),
      carbs: allFoods.reduce((sum, f) => sum + (f.carbs * f.quantity), 0),
      fat: allFoods.reduce((sum, f) => sum + (f.fat * f.quantity), 0)
    };
  };

  const handleSaveDraft = () => {
    try {
      // Salvar estado completo como rascunho no localStorage
      const draft = {
        selectedPatient,
        planName,
        planDescription,
        startDate,
        endDate,
        meals
      };
      localStorage.setItem('meal_plan_draft', JSON.stringify(draft));
      showSuccess('Rascunho salvo com sucesso!');
    } catch (error) {
      showError('Erro ao salvar rascunho. Tente novamente.');
    }
  };

  const handleSendToPatient = () => {
    try {
      // Validações
      if (!selectedPatient) {
        showError('Selecione um paciente antes de enviar o plano.');
        return;
      }
      
      const hasFood = meals.some(meal => meal.foods.length > 0);
      if (!hasFood) {
        showError('Adicione pelo menos um alimento antes de enviar o plano.');
        return;
      }
      
      if (!planName.trim()) {
        showError('Digite um nome para o plano alimentar.');
        return;
      }
      
      // Calcular totais
      const totals = calculateTotals();
      
      // Criar MealPlan no banco de dados
      const mealPlanId = MealPlanRepository.create({
        patient_id: selectedPatient,
        nutritionist_id: user!.id,
        name: planName,
        description: planDescription,
        start_date: startDate || new Date().toISOString().split('T')[0],
        end_date: endDate || '',
        target_calories: Math.round(totals.calories),
        target_protein: parseFloat(totals.protein.toFixed(1)),
        target_carbs: parseFloat(totals.carbs.toFixed(1)),
        target_fats: parseFloat(totals.fat.toFixed(1)),
        status: 'ACTIVE'
      });
      
      // Criar Meals e MealFoods
      meals.forEach((meal, index) => {
        if (meal.foods.length > 0) {
          const mealId = MealRepository.create({
            meal_plan_id: mealPlanId,
            name: meal.name,
            time: meal.time,
            description: '',
            order_index: index,
            meal_type: 'MEAL' // Valor padrão para meal_type caso a coluna exista
          });
          
          // Criar MealFoods
          meal.foods.forEach(food => {
            const portionMatch = food.portion.match(/(\d+)([a-zA-Z]+)/);
            const unit = portionMatch ? portionMatch[2] : 'g';
            
            MealFoodRepository.create({
              meal_id: mealId,
              food_id: food.id,
              quantity: food.quantity,
              unit: unit
            });
          });
        }
      });
      
      // Limpar rascunho
      localStorage.removeItem('meal_plan_draft');
      
      showSuccess('Plano alimentar enviado com sucesso ao paciente! 🎉');
      
      // Redirecionar após 1.5s
      setTimeout(() => {
        navigate('/nutricionista/pacientes');
      }, 1500);
      
    } catch (error) {
      showError('Erro ao enviar plano. Tente novamente.');
    }
  };

  const totals = calculateTotals();
  const currentMeal = getCurrentMeal();

  if (loading) {
    return (
      <div className="create-meal-plan-page">
        <div className="container">
          <div className="loading">Carregando dados...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="create-meal-plan-page">
      <ToastContainer toasts={toasts} removeToast={removeToast} />
      <div className="container">
        <div className="page-header">
          <div>
            <h1>Criar Plano Alimentar</h1>
            <p className="page-subtitle">Monte o plano alimentar do seu paciente</p>
          </div>
          <div className="header-actions">
            <Button variant="outline" icon={<Copy size={18} />}>
              Duplicar Plano
            </Button>
            <Button variant="outline" icon={<Save size={18} />} onClick={handleSaveDraft}>
              Salvar Rascunho
            </Button>
            <Button variant="primary" icon={<Send size={18} />} onClick={handleSendToPatient}>
              Enviar ao Paciente
            </Button>
          </div>
        </div>

        {/* Seleção de Paciente e Informações do Plano */}
        <div className="plan-info-section">
          <div className="card" style={{ marginBottom: '20px', padding: '20px' }}>
            <h3 style={{ marginBottom: '15px' }}>Informações do Plano</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Paciente *</label>
                {patientIdFromUrl && selectedPatient ? (
                  <div style={{ 
                    padding: '10px', 
                    borderRadius: '8px', 
                    border: '1px solid #7ED957',
                    backgroundColor: '#F0FDF4',
                    fontSize: '14px',
                    color: '#166534'
                  }}>
                    ✓ Paciente selecionado: {(() => {
                      const patient = patients.find((p: any) => p.id === selectedPatient);
                      if (patient) {
                        const userData = UserRepository.findById(patient.user_id);
                        return userData?.name || `Paciente ID: ${patient.id.substring(0, 8)}`;
                      }
                      return 'Carregando...';
                    })()}
                  </div>
                ) : (
                  <select
                    value={selectedPatient}
                    onChange={(e) => setSelectedPatient(e.target.value)}
                    style={{ 
                      width: '100%', 
                      padding: '10px', 
                      borderRadius: '8px', 
                      border: '1px solid #e0e0e0',
                      fontSize: '14px'
                    }}
                    required
                  >
                    <option value="">Selecione um paciente</option>
                    {patients.map(patient => {
                      // Buscar dados do usuário para mostrar o nome
                      const userData = UserRepository.findById(patient.user_id);
                      const userName = userData?.name || `Paciente ID: ${patient.id.substring(0, 8)}`;
                      return (
                        <option key={patient.id} value={patient.id}>
                          {userName}
                        </option>
                      );
                    })}
                  </select>
                )}
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Nome do Plano *</label>
                <input
                  type="text"
                  value={planName}
                  onChange={(e) => setPlanName(e.target.value)}
                  placeholder="Ex: Plano de Ganho de Massa"
                  style={{ 
                    width: '100%', 
                    padding: '10px', 
                    borderRadius: '8px', 
                    border: '1px solid #e0e0e0',
                    fontSize: '14px'
                  }}
                  required
                />
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Descrição</label>
                <textarea
                  value={planDescription}
                  onChange={(e) => setPlanDescription(e.target.value)}
                  placeholder="Observações sobre o plano..."
                  style={{ 
                    width: '100%', 
                    padding: '10px', 
                    borderRadius: '8px', 
                    border: '1px solid #e0e0e0',
                    fontSize: '14px',
                    minHeight: '60px',
                    resize: 'vertical'
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Data Início</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  style={{ 
                    width: '100%', 
                    padding: '10px', 
                    borderRadius: '8px', 
                    border: '1px solid #e0e0e0',
                    fontSize: '14px'
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Data Fim</label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  style={{ 
                    width: '100%', 
                    padding: '10px', 
                    borderRadius: '8px', 
                    border: '1px solid #e0e0e0',
                    fontSize: '14px'
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="plan-layout">
          <div className="food-database card">
            <h2>Banco de Alimentos</h2>
            <Input
              placeholder="Buscar alimento..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              icon={<Search size={18} />}
            />
            <div className="foods-list">
              {filteredFoods.map(food => (
                <div key={food.id} className="food-item" draggable>
                  <div className="food-info">
                    <h4>{food.name}</h4>
                    <p>{food.portion}</p>
                    <div className="food-macros">
                      <span>{food.calories} kcal</span>
                      <span>P: {food.protein}g</span>
                      <span>C: {food.carbs}g</span>
                      <span>G: {food.fat}g</span>
                    </div>
                  </div>
                  <button 
                    className="add-food-btn"
                    onClick={() => addFoodToMeal(food)}
                  >
                    <Plus size={20} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="meal-builder">
            <div className="meals-tabs">
              {meals.map(meal => (
                <button
                  key={meal.id}
                  className={`meal-tab ${selectedMeal === meal.id ? 'active' : ''}`}
                  onClick={() => setSelectedMeal(meal.id)}
                >
                  {meal.name}
                  <span className="meal-time">{meal.time}</span>
                </button>
              ))}
            </div>

            <div className="meal-content card">
              <div className="meal-header">
                <h3>{currentMeal?.name}</h3>
                <span className="meal-time-badge">{currentMeal?.time}</span>
              </div>

              {currentMeal && currentMeal.foods.length > 0 ? (
                <div className="meal-foods">
                  {currentMeal.foods.map(food => (
                    <div key={food.id} className="selected-food">
                      <div className="food-details">
                        <h4>{food.name}</h4>
                        <p>{food.portion}</p>
                      </div>
                      <div className="food-quantity">
                        <label>Qtd:</label>
                        <input
                          type="number"
                          min="0.5"
                          step="0.5"
                          value={food.quantity}
                          onChange={(e) => updateFoodQuantity(currentMeal.id, food.id, parseFloat(e.target.value))}
                        />
                      </div>
                      <div className="food-totals">
                        <span>{(food.calories * food.quantity).toFixed(0)} kcal</span>
                        <span>P: {(food.protein * food.quantity).toFixed(1)}g</span>
                        <span>C: {(food.carbs * food.quantity).toFixed(1)}g</span>
                        <span>G: {(food.fat * food.quantity).toFixed(1)}g</span>
                      </div>
                      <button
                        className="remove-food-btn"
                        onClick={() => removeFoodFromMeal(currentMeal.id, food.id)}
                      >
                        <X size={18} />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-meal">
                  <Plus size={48} />
                  <p>Adicione alimentos a esta refeição</p>
                  <span>Selecione alimentos do banco ao lado</span>
                </div>
              )}
            </div>

            <div className="totals-panel card">
              <h3>Resumo Nutricional Diário</h3>
              <div className="totals-grid">
                <div className="total-item">
                  <span className="total-icon">🔥</span>
                  <div>
                    <p className="total-label">Calorias</p>
                    <p className="total-value">{totals.calories.toFixed(0)} kcal</p>
                  </div>
                </div>
                <div className="total-item">
                  <span className="total-icon">💪</span>
                  <div>
                    <p className="total-label">Proteínas</p>
                    <p className="total-value">{totals.protein.toFixed(1)}g</p>
                  </div>
                </div>
                <div className="total-item">
                  <span className="total-icon">🌾</span>
                  <div>
                    <p className="total-label">Carboidratos</p>
                    <p className="total-value">{totals.carbs.toFixed(1)}g</p>
                  </div>
                </div>
                <div className="total-item">
                  <span className="total-icon">🥑</span>
                  <div>
                    <p className="total-label">Gorduras</p>
                    <p className="total-value">{totals.fat.toFixed(1)}g</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
