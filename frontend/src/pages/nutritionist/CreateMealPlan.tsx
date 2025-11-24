import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, X, Copy, Save, Send } from 'lucide-react';
import Button from '../../components/Button';
import Input from '../../components/Input';
import ToastContainer from '../../components/ToastContainer';
import { useToast } from '../../hooks/useToast';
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
  const { toasts, showSuccess, showError, removeToast } = useToast();
  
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

  const foodDatabase: Food[] = [
    { id: '1', name: 'Arroz Integral', portion: '100g', calories: 123, protein: 2.6, carbs: 25.8, fat: 1.0 },
    { id: '2', name: 'Peito de Frango', portion: '100g', calories: 165, protein: 31.0, carbs: 0, fat: 3.6 },
    { id: '3', name: 'Batata Doce', portion: '100g', calories: 86, protein: 1.6, carbs: 20.1, fat: 0.1 },
    { id: '4', name: 'Ovo Cozido', portion: '1 unidade', calories: 78, protein: 6.3, carbs: 0.6, fat: 5.3 },
    { id: '5', name: 'Aveia', portion: '30g', calories: 117, protein: 4.1, carbs: 20.7, fat: 2.3 },
    { id: '6', name: 'Banana', portion: '1 unidade', calories: 89, protein: 1.1, carbs: 22.8, fat: 0.3 },
    { id: '7', name: 'Brócolis', portion: '100g', calories: 34, protein: 2.8, carbs: 7.0, fat: 0.4 },
    { id: '8', name: 'Salmão', portion: '100g', calories: 208, protein: 20.0, carbs: 0, fat: 13.0 },
    { id: '9', name: 'Abacate', portion: '50g', calories: 80, protein: 1.0, carbs: 4.3, fat: 7.3 },
    { id: '10', name: 'Iogurte Natural', portion: '100ml', calories: 61, protein: 3.5, carbs: 4.7, fat: 3.3 }
  ];

  const filteredFoods = foodDatabase.filter(food =>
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
      // Salvar rascunho no localStorage
      localStorage.setItem('meal_plan_draft', JSON.stringify(meals));
      showSuccess('Rascunho salvo com sucesso!');
    } catch (error) {
      showError('Erro ao salvar rascunho. Tente novamente.');
    }
  };

  const handleSendToPatient = () => {
    try {
      // Validar se há pelo menos uma refeição com alimentos
      const hasFood = meals.some(meal => meal.foods.length > 0);
      
      if (!hasFood) {
        showError('Adicione pelo menos um alimento antes de enviar o plano.');
        return;
      }

      // Aqui você pode adicionar a lógica para enviar ao backend
      // const response = await api.post('/meal-plans', { meals, patientId: selectedPatient });
      
      // Salvar no localStorage por enquanto
      const savedPlans = JSON.parse(localStorage.getItem('meal_plans') || '[]');
      savedPlans.push({
        id: Date.now().toString(),
        meals,
        createdAt: new Date().toISOString(),
        totals: calculateTotals()
      });
      localStorage.setItem('meal_plans', JSON.stringify(savedPlans));

      // Mostrar toast de sucesso
      showSuccess('Plano alimentar enviado com sucesso ao paciente! 🎉');

      // Redirecionar para home após 1.5 segundos
      setTimeout(() => {
        navigate('/home');
      }, 1500);
    } catch (error) {
      showError('Erro ao enviar plano. Tente novamente.');
    }
  };

  const totals = calculateTotals();
  const currentMeal = getCurrentMeal();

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
