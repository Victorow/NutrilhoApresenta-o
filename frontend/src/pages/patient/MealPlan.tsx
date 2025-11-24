import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Calendar, Clock, TrendingUp, ArrowLeft } from 'lucide-react';
import Button from '../../components/Button';
import { useAuth } from '../../contexts/AuthContext';
import { PatientRepository, MealPlanRepository, MealRepository, MealFoodRepository, FoodRepository } from '../../database';
import './MealPlan.css';

interface Food {
  name: string;
  quantity: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}

interface Meal {
  id: string;
  name: string;
  time: string;
  foods: Food[];
  isExpanded: boolean;
}

export default function MealPlan() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [meals, setMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(true);
  const [planName, setPlanName] = useState('Plano Alimentar');
  const [dailyGoals, setDailyGoals] = useState({
    calories: 2000,
    protein: 150,
    carbs: 250,
    fats: 67
  });

  useEffect(() => {
    if (user?.id) {
      loadMealPlan();
    }
  }, [user]);

  const loadMealPlan = () => {
    try {
      setLoading(true);
      const patient = PatientRepository.findByUserId(user!.id);
      console.log('Paciente encontrado:', patient);
      
      if (patient) {
        // Buscar planos ativos - retorna array
        const activePlans = MealPlanRepository.findActive(patient.id);
        console.log('Planos ativos encontrados:', activePlans);
        
        if (activePlans && activePlans.length > 0) {
          // Pegar o primeiro plano ativo (mais recente)
          const activePlan = activePlans[0];
          
          setPlanName(activePlan.name || 'Plano Alimentar');
          
          // Definir metas diárias do plano
          const targetCalories = activePlan.target_calories || activePlan.total_calories || 2000;
          if (targetCalories) {
            setDailyGoals({
              calories: targetCalories,
              protein: Math.round(targetCalories * 0.3 / 4), // 30% de proteínas
              carbs: Math.round(targetCalories * 0.5 / 4), // 50% de carboidratos
              fats: Math.round(targetCalories * 0.2 / 9) // 20% de gorduras
            });
          }
          
          // Buscar refeições do plano
          console.log('Buscando refeições para o plano ID:', activePlan.id);
          const dbMeals = MealRepository.findByMealPlanId(activePlan.id);
          console.log('Refeições encontradas:', dbMeals);
          console.log('Quantidade de refeições:', dbMeals ? dbMeals.length : 0);
          
          // Se não encontrou refeições, verificar se o problema é o ID
          if (!dbMeals || dbMeals.length === 0) {
            console.warn(`⚠️ Nenhuma refeição encontrada para o plano ${activePlan.id}`);
            console.log('Detalhes do plano:', {
              id: activePlan.id,
              name: activePlan.name,
              patient_id: activePlan.patient_id
            });
          }
          
          // Mapear refeições e seus alimentos
          const mappedMeals: Meal[] = (dbMeals || []).map(meal => {
            // Usar findByMealIdWithFoodDetails que já traz os dados do alimento
            const mealFoods = MealFoodRepository.findByMealIdWithFoodDetails(meal.id);
            
            const foods: Food[] = mealFoods.map(mf => {
              // Os dados do alimento já vêm no join, mas pode buscar também
              const food = FoodRepository.findById(mf.food_id);
              const foodData = food || {
                name: mf.name || 'Alimento',
                calories: mf.calories || 0,
                protein: mf.protein || 0,
                carbs: mf.carbs || 0,
                fats: mf.fats || 0
              };
              
              const quantity = mf.quantity || 1;
              
              return {
                name: foodData.name || mf.name || 'Alimento',
                quantity: `${quantity}${mf.unit || 'g'}`,
                calories: (foodData.calories || 0) * quantity,
                protein: (foodData.protein || 0) * quantity,
                carbs: (foodData.carbs || 0) * quantity,
                fats: (foodData.fats || 0) * quantity
              };
            });
            
            console.log(`Refeição ${meal.name}: ${foods.length} alimentos mapeados`);
            
            return {
              id: meal.id,
              name: meal.name || 'Refeição',
              time: meal.time || '00:00',
              foods,
              isExpanded: false
            };
          });
          
          console.log('Refeições mapeadas:', mappedMeals);
          setMeals(mappedMeals);
        } else {
          // Se não tem plano ativo, tentar buscar qualquer plano
          console.log('Nenhum plano ativo encontrado, buscando todos os planos...');
          const allPlans = MealPlanRepository.findByPatientId(patient.id);
          console.log('Todos os planos encontrados:', allPlans);
          if (allPlans && allPlans.length > 0) {
            const latestPlan = allPlans[0]; // Mais recente
            
            setPlanName(latestPlan.name || 'Plano Alimentar');
            
            const targetCalories = latestPlan.target_calories || latestPlan.total_calories || 2000;
            setDailyGoals({
              calories: targetCalories,
              protein: Math.round(targetCalories * 0.3 / 4),
              carbs: Math.round(targetCalories * 0.5 / 4),
              fats: Math.round(targetCalories * 0.2 / 9)
            });
            
            const dbMeals = MealRepository.findByMealPlanId(latestPlan.id);
            const mappedMeals: Meal[] = dbMeals.map(meal => {
              const mealFoods = MealFoodRepository.findByMealIdWithFoodDetails(meal.id);
              
              const foods: Food[] = mealFoods.map(mf => {
                const food = FoodRepository.findById(mf.food_id);
                const foodData = food || {
                  name: mf.name || 'Alimento',
                  calories: mf.calories || 0,
                  protein: mf.protein || 0,
                  carbs: mf.carbs || 0,
                  fats: mf.fats || 0
                };
                
                return {
                  name: foodData.name || mf.name || 'Alimento',
                  quantity: `${mf.quantity}${mf.unit || 'g'}`,
                  calories: (foodData.calories || 0) * (mf.quantity || 0),
                  protein: (foodData.protein || 0) * (mf.quantity || 0),
                  carbs: (foodData.carbs || 0) * (mf.quantity || 0),
                  fats: (foodData.fats || 0) * (mf.quantity || 0)
                };
              });
              
              return {
                id: meal.id,
                name: meal.name || 'Refeição',
                time: meal.time || '00:00',
                foods,
                isExpanded: false
              };
            });
            
            setMeals(mappedMeals);
          } else {
            setMeals([]);
          }
        }
      }
      setLoading(false);
    } catch (error) {
      console.error('Erro ao carregar plano alimentar:', error);
      setMeals([]);
      setLoading(false);
    }
  };

  const weekDays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  
  const getWeekDates = () => {
    const week = [];
    const start = new Date(selectedDate);
    start.setDate(start.getDate() - start.getDay());
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(start);
      date.setDate(start.getDate() + i);
      week.push(date);
    }
    return week;
  };

  const toggleMeal = (mealId: string) => {
    setMeals(meals.map(meal => 
      meal.id === mealId ? { ...meal, isExpanded: !meal.isExpanded } : meal
    ));
  };

  const getTotals = () => {
    let totalCalories = 0;
    let totalProtein = 0;
    let totalCarbs = 0;
    let totalFats = 0;

    meals.forEach(meal => {
      meal.foods.forEach(food => {
        totalCalories += food.calories;
        totalProtein += food.protein;
        totalCarbs += food.carbs;
        totalFats += food.fats;
      });
    });

    return { totalCalories, totalProtein, totalCarbs, totalFats };
  };

  const totals = getTotals();
  const weekDates = getWeekDates();

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isSameDay = (date1: Date, date2: Date) => {
    return date1.toDateString() === date2.toDateString();
  };

  const previousWeek = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() - 7);
    setSelectedDate(newDate);
  };

  const nextWeek = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + 7);
    setSelectedDate(newDate);
  };

  return (
    <div className="meal-plan-page">
      <div className="container">
        <div className="page-header">
          <div>
            <h1>Plano Alimentar</h1>
            <p className="page-subtitle">Visualize suas refeições planejadas e informações nutricionais</p>
          </div>
          <Button variant="outline" onClick={() => navigate(-1)} icon={<ArrowLeft size={18} />}>
            Voltar
          </Button>
        </div>

        <div className="calendar-section card">
          <div className="calendar-header">
            <button className="nav-btn" onClick={previousWeek}>
              <ChevronLeft size={20} />
            </button>
            <div className="current-month">
              <Calendar size={20} />
              <span>{formatDate(selectedDate)}</span>
            </div>
            <button className="nav-btn" onClick={nextWeek}>
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="week-days">
            {weekDates.map((date, index) => (
              <button
                key={index}
                className={`day-btn ${isSameDay(date, selectedDate) ? 'active' : ''} ${isToday(date) ? 'today' : ''}`}
                onClick={() => setSelectedDate(date)}
              >
                <span className="day-name">{weekDays[index]}</span>
                <span className="day-number">{date.getDate()}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="nutrition-summary">
          <div className="summary-card">
            <div className="summary-icon calories">🔥</div>
            <div className="summary-info">
              <span className="summary-label">Calorias</span>
              <span className="summary-value">{totals.totalCalories.toFixed(0)} kcal</span>
            </div>
          </div>

          <div className="summary-card">
            <div className="summary-icon protein">💪</div>
            <div className="summary-info">
              <span className="summary-label">Proteínas</span>
              <span className="summary-value">{totals.totalProtein.toFixed(1)}g</span>
            </div>
          </div>

          <div className="summary-card">
            <div className="summary-icon carbs">🌾</div>
            <div className="summary-info">
              <span className="summary-label">Carboidratos</span>
              <span className="summary-value">{totals.totalCarbs.toFixed(1)}g</span>
            </div>
          </div>

          <div className="summary-card">
            <div className="summary-icon fats">🥑</div>
            <div className="summary-info">
              <span className="summary-label">Gorduras</span>
              <span className="summary-value">{totals.totalFats.toFixed(1)}g</span>
            </div>
          </div>
        </div>

        <div className="meals-list">
          {loading ? (
            <div className="card" style={{ padding: '40px', textAlign: 'center' }}>
              <p>Carregando plano alimentar...</p>
            </div>
          ) : meals.length === 0 ? (
            <div className="card" style={{ padding: '40px', textAlign: 'center' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>🍽️</div>
              <h3 style={{ marginBottom: '8px' }}>
                {planName && planName !== 'Plano Alimentar' 
                  ? `Plano "${planName}" sem refeições`
                  : 'Nenhuma refeição encontrada'
                }
              </h3>
              <p style={{ color: '#64748B' }}>
                {planName && planName !== 'Plano Alimentar' 
                  ? `O plano existe mas ainda não possui refeições cadastradas.`
                  : 'Seu plano alimentar ainda não possui refeições cadastradas.'
                }
                <br />
                Entre em contato com seu nutricionista para mais informações.
              </p>
            </div>
          ) : (
            meals.map(meal => {
              const mealTotals = meal.foods.reduce(
                (acc, food) => ({
                  calories: acc.calories + food.calories,
                  protein: acc.protein + food.protein,
                  carbs: acc.carbs + food.carbs,
                  fats: acc.fats + food.fats,
                }),
                { calories: 0, protein: 0, carbs: 0, fats: 0 }
              );

              return (
                <div key={meal.id} className={`meal-item card ${meal.isExpanded ? 'expanded' : ''}`}>
                  <div className="meal-header-row" onClick={() => toggleMeal(meal.id)}>
                    <div className="meal-info">
                    <h3>{meal.name}</h3>
                    <div className="meal-time">
                      <Clock size={16} />
                      <span>{meal.time}</span>
                    </div>
                  </div>
                  <div className="meal-summary">
                    <span className="meal-calories">{mealTotals.calories.toFixed(0)} kcal</span>
                    <span className="meal-foods-count">{meal.foods.length} alimentos</span>
                  </div>
                  <button className="expand-btn">
                    <ChevronRight className={meal.isExpanded ? 'rotated' : ''} size={20} />
                  </button>
                </div>

                {meal.isExpanded && (
                  <div className="meal-details">
                    <div className="meal-macros">
                      <div className="macro-item">
                        <span className="macro-label">Proteínas</span>
                        <span className="macro-value">{mealTotals.protein.toFixed(1)}g</span>
                      </div>
                      <div className="macro-item">
                        <span className="macro-label">Carboidratos</span>
                        <span className="macro-value">{mealTotals.carbs.toFixed(1)}g</span>
                      </div>
                      <div className="macro-item">
                        <span className="macro-label">Gorduras</span>
                        <span className="macro-value">{mealTotals.fats.toFixed(1)}g</span>
                      </div>
                    </div>

                    <div className="foods-table">
                      <table>
                        <thead>
                          <tr>
                            <th>Alimento</th>
                            <th>Quantidade</th>
                            <th>Calorias</th>
                            <th>Proteínas</th>
                            <th>Carboidratos</th>
                            <th>Gorduras</th>
                          </tr>
                        </thead>
                        <tbody>
                          {meal.foods.map((food, index) => (
                            <tr key={index}>
                              <td className="food-name">{food.name}</td>
                              <td>{food.quantity}</td>
                              <td>{food.calories} kcal</td>
                              <td>{food.protein.toFixed(1)}g</td>
                              <td>{food.carbs.toFixed(1)}g</td>
                              <td>{food.fats.toFixed(1)}g</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
        </div>

        <div className="daily-goals card">
          <div className="goals-header">
            <TrendingUp size={24} />
            <h3>Metas Diárias</h3>
          </div>
          <div className="goals-content">
            <div className="goal-item">
              <div className="goal-info">
                <span className="goal-label">Meta de Calorias</span>
                <span className="goal-values">{totals.totalCalories.toFixed(0)} / {dailyGoals.calories} kcal</span>
              </div>
              <div className="goal-bar">
                <div 
                  className="goal-progress" 
                  style={{ width: `${Math.min((totals.totalCalories / dailyGoals.calories) * 100, 100)}%` }}
                />
              </div>
            </div>

            <div className="goal-item">
              <div className="goal-info">
                <span className="goal-label">Meta de Proteínas</span>
                <span className="goal-values">{totals.totalProtein.toFixed(1)} / {dailyGoals.protein}g</span>
              </div>
              <div className="goal-bar">
                <div 
                  className="goal-progress protein" 
                  style={{ width: `${Math.min((totals.totalProtein / dailyGoals.protein) * 100, 100)}%` }}
                />
              </div>
            </div>

            <div className="goal-item">
              <div className="goal-info">
                <span className="goal-label">Meta de Carboidratos</span>
                <span className="goal-values">{totals.totalCarbs.toFixed(1)} / {dailyGoals.carbs}g</span>
              </div>
              <div className="goal-bar">
                <div 
                  className="goal-progress carbs" 
                  style={{ width: `${Math.min((totals.totalCarbs / dailyGoals.carbs) * 100, 100)}%` }}
                />
              </div>
            </div>

            <div className="goal-item">
              <div className="goal-info">
                <span className="goal-label">Meta de Gorduras</span>
                <span className="goal-values">{totals.totalFats.toFixed(1)} / {dailyGoals.fats}g</span>
              </div>
              <div className="goal-bar">
                <div 
                  className="goal-progress fats" 
                  style={{ width: `${Math.min((totals.totalFats / dailyGoals.fats) * 100, 100)}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
