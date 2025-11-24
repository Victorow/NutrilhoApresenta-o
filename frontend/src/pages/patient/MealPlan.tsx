import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Calendar, Clock, TrendingUp, ArrowLeft, UtensilsCrossed } from 'lucide-react';
import Button from '../../components/Button';
import EmptyState from '../../components/EmptyState';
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
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [meals, setMeals] = useState<Meal[]>([
    {
      id: '1',
      name: 'Café da Manhã',
      time: '08:00',
      isExpanded: true,
      foods: [
        { name: 'Aveia em flocos', quantity: '50g', calories: 185, protein: 7, carbs: 33, fats: 3.5 },
        { name: 'Leite desnatado', quantity: '200ml', calories: 70, protein: 7, carbs: 10, fats: 0.4 },
        { name: 'Banana', quantity: '1 unidade média', calories: 105, protein: 1.3, carbs: 27, fats: 0.4 },
        { name: 'Mel', quantity: '1 colher de sopa', calories: 64, protein: 0.1, carbs: 17, fats: 0 },
      ]
    },
    {
      id: '2',
      name: 'Lanche da Manhã',
      time: '10:30',
      isExpanded: false,
      foods: [
        { name: 'Iogurte natural', quantity: '150g', calories: 90, protein: 5, carbs: 7, fats: 4.5 },
        { name: 'Castanha de caju', quantity: '30g', calories: 165, protein: 5, carbs: 9, fats: 13 },
      ]
    },
    {
      id: '3',
      name: 'Almoço',
      time: '12:30',
      isExpanded: false,
      foods: [
        { name: 'Arroz integral', quantity: '4 colheres de sopa', calories: 124, protein: 2.6, carbs: 26, fats: 1 },
        { name: 'Feijão preto', quantity: '2 conchas', calories: 154, protein: 9, carbs: 26, fats: 0.5 },
        { name: 'Peito de frango grelhado', quantity: '120g', calories: 198, protein: 36, carbs: 0, fats: 4.8 },
        { name: 'Brócolis cozido', quantity: '100g', calories: 35, protein: 2.4, carbs: 7, fats: 0.4 },
        { name: 'Salada verde', quantity: '1 prato', calories: 25, protein: 1, carbs: 5, fats: 0.2 },
        { name: 'Azeite extra virgem', quantity: '1 colher de sopa', calories: 119, protein: 0, carbs: 0, fats: 13.5 },
      ]
    },
    {
      id: '4',
      name: 'Lanche da Tarde',
      time: '16:00',
      isExpanded: false,
      foods: [
        { name: 'Pão integral', quantity: '2 fatias', calories: 138, protein: 6, carbs: 26, fats: 1.8 },
        { name: 'Pasta de amendoim', quantity: '1 colher de sopa', calories: 94, protein: 4, carbs: 3.5, fats: 8 },
        { name: 'Maçã', quantity: '1 unidade', calories: 95, protein: 0.5, carbs: 25, fats: 0.3 },
      ]
    },
    {
      id: '5',
      name: 'Jantar',
      time: '19:30',
      isExpanded: false,
      foods: [
        { name: 'Batata doce', quantity: '150g', calories: 129, protein: 2.3, carbs: 30, fats: 0.2 },
        { name: 'Salmão grelhado', quantity: '150g', calories: 280, protein: 33, carbs: 0, fats: 16 },
        { name: 'Aspargos', quantity: '100g', calories: 20, protein: 2.2, carbs: 4, fats: 0.2 },
        { name: 'Salada mista', quantity: '1 prato', calories: 30, protein: 1.5, carbs: 6, fats: 0.3 },
      ]
    },
    {
      id: '6',
      name: 'Ceia',
      time: '21:30',
      isExpanded: false,
      foods: [
        { name: 'Chá de camomila', quantity: '1 xícara', calories: 2, protein: 0, carbs: 0.5, fats: 0 },
        { name: 'Biscoito integral', quantity: '3 unidades', calories: 90, protein: 2, carbs: 15, fats: 2.5 },
      ]
    },
  ]);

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
          {meals.map(meal => {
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
          })}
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
                <span className="goal-values">{totals.totalCalories.toFixed(0)} / 2000 kcal</span>
              </div>
              <div className="goal-bar">
                <div 
                  className="goal-progress" 
                  style={{ width: `${Math.min((totals.totalCalories / 2000) * 100, 100)}%` }}
                />
              </div>
            </div>

            <div className="goal-item">
              <div className="goal-info">
                <span className="goal-label">Meta de Proteínas</span>
                <span className="goal-values">{totals.totalProtein.toFixed(1)} / 150g</span>
              </div>
              <div className="goal-bar">
                <div 
                  className="goal-progress protein" 
                  style={{ width: `${Math.min((totals.totalProtein / 150) * 100, 100)}%` }}
                />
              </div>
            </div>

            <div className="goal-item">
              <div className="goal-info">
                <span className="goal-label">Meta de Carboidratos</span>
                <span className="goal-values">{totals.totalCarbs.toFixed(1)} / 250g</span>
              </div>
              <div className="goal-bar">
                <div 
                  className="goal-progress carbs" 
                  style={{ width: `${Math.min((totals.totalCarbs / 250) * 100, 100)}%` }}
                />
              </div>
            </div>

            <div className="goal-item">
              <div className="goal-info">
                <span className="goal-label">Meta de Gorduras</span>
                <span className="goal-values">{totals.totalFats.toFixed(1)} / 67g</span>
              </div>
              <div className="goal-bar">
                <div 
                  className="goal-progress fats" 
                  style={{ width: `${Math.min((totals.totalFats / 67) * 100, 100)}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
