import { useState } from 'react';
import { Search, Plus, Edit2, Trash2, X } from 'lucide-react';
import Button from '../../components/Button';
import Input from '../../components/Input';
import './FoodDatabase.css';

interface Food {
  id: string;
  name: string;
  category: string;
  portion: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
}

export default function FoodDatabase() {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [editingFood, setEditingFood] = useState<Food | null>(null);
  const [formData, setFormData] = useState<Omit<Food, 'id'>>({
    name: '',
    category: '',
    portion: '',
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
    fiber: 0
  });

  const [foods, setFoods] = useState<Food[]>([
    { id: '1', name: 'Arroz Integral', category: 'Cereais', portion: '100g', calories: 123, protein: 2.6, carbs: 25.8, fat: 1.0, fiber: 1.8 },
    { id: '2', name: 'Peito de Frango', category: 'Proteínas', portion: '100g', calories: 165, protein: 31.0, carbs: 0, fat: 3.6, fiber: 0 },
    { id: '3', name: 'Batata Doce', category: 'Tubérculos', portion: '100g', calories: 86, protein: 1.6, carbs: 20.1, fat: 0.1, fiber: 3.0 },
    { id: '4', name: 'Ovo Cozido', category: 'Proteínas', portion: '1 unidade', calories: 78, protein: 6.3, carbs: 0.6, fat: 5.3, fiber: 0 },
    { id: '5', name: 'Aveia', category: 'Cereais', portion: '30g', calories: 117, protein: 4.1, carbs: 20.7, fat: 2.3, fiber: 3.0 },
    { id: '6', name: 'Banana', category: 'Frutas', portion: '1 unidade', calories: 89, protein: 1.1, carbs: 22.8, fat: 0.3, fiber: 2.6 },
    { id: '7', name: 'Brócolis', category: 'Vegetais', portion: '100g', calories: 34, protein: 2.8, carbs: 7.0, fat: 0.4, fiber: 2.6 },
    { id: '8', name: 'Salmão', category: 'Proteínas', portion: '100g', calories: 208, protein: 20.0, carbs: 0, fat: 13.0, fiber: 0 },
    { id: '9', name: 'Abacate', category: 'Frutas', portion: '50g', calories: 80, protein: 1.0, carbs: 4.3, fat: 7.3, fiber: 3.4 },
    { id: '10', name: 'Iogurte Natural', category: 'Laticínios', portion: '100ml', calories: 61, protein: 3.5, carbs: 4.7, fat: 3.3, fiber: 0 }
  ]);

  const categories = ['all', 'Cereais', 'Proteínas', 'Frutas', 'Vegetais', 'Tubérculos', 'Laticínios', 'Oleaginosas'];

  const filteredFoods = foods.filter(food => {
    const matchesSearch = food.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || food.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const handleOpenModal = (food?: Food) => {
    if (food) {
      setEditingFood(food);
      setFormData(food);
    } else {
      setEditingFood(null);
      setFormData({
        name: '',
        category: 'Cereais',
        portion: '',
        calories: 0,
        protein: 0,
        carbs: 0,
        fat: 0,
        fiber: 0
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingFood(null);
  };

  const handleSave = () => {
    if (editingFood) {
      setFoods(foods.map(f => f.id === editingFood.id ? { ...formData, id: editingFood.id } : f));
    } else {
      const newFood: Food = {
        ...formData,
        id: Date.now().toString()
      };
      setFoods([...foods, newFood]);
    }
    handleCloseModal();
  };

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja excluir este alimento?')) {
      setFoods(foods.filter(f => f.id !== id));
    }
  };

  return (
    <div className="food-database-page">
      <div className="container">
        <div className="page-header">
          <div>
            <h1>Banco de Alimentos</h1>
            <p className="page-subtitle">Gerencie seu banco de alimentos e informações nutricionais</p>
          </div>
          <Button variant="primary" icon={<Plus size={18} />} onClick={() => handleOpenModal()}>
            Novo Alimento
          </Button>
        </div>

        <div className="filters-section card">
          <Input
            placeholder="Buscar alimento..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            icon={<Search size={18} />}
          />
          <div className="category-filters">
            {categories.map(cat => (
              <button
                key={cat}
                className={`category-btn ${categoryFilter === cat ? 'active' : ''}`}
                onClick={() => setCategoryFilter(cat)}
              >
                {cat === 'all' ? 'Todos' : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="foods-table card">
          <table>
            <thead>
              <tr>
                <th>Alimento</th>
                <th>Categoria</th>
                <th>Porção</th>
                <th>Calorias</th>
                <th>Proteínas</th>
                <th>Carboidratos</th>
                <th>Gorduras</th>
                <th>Fibras</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {filteredFoods.map(food => (
                <tr key={food.id}>
                  <td className="food-name">{food.name}</td>
                  <td><span className="category-badge">{food.category}</span></td>
                  <td>{food.portion}</td>
                  <td><strong>{food.calories}</strong> kcal</td>
                  <td>{food.protein}g</td>
                  <td>{food.carbs}g</td>
                  <td>{food.fat}g</td>
                  <td>{food.fiber}g</td>
                  <td>
                    <div className="action-buttons">
                      <button className="edit-btn" onClick={() => handleOpenModal(food)}>
                        <Edit2 size={16} />
                      </button>
                      <button className="delete-btn" onClick={() => handleDelete(food.id)}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredFoods.length === 0 && (
            <div className="empty-state">
              <Search size={48} />
              <p>Nenhum alimento encontrado</p>
            </div>
          )}
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingFood ? 'Editar Alimento' : 'Novo Alimento'}</h2>
              <button className="close-btn" onClick={handleCloseModal}>
                <X size={24} />
              </button>
            </div>
            <div className="modal-body">
              <div className="form-grid">
                <Input
                  label="Nome do Alimento"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
                <div className="form-group">
                  <label>Categoria</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  >
                    {categories.filter(c => c !== 'all').map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <Input
                  label="Porção"
                  placeholder="Ex: 100g, 1 unidade"
                  value={formData.portion}
                  onChange={(e) => setFormData({ ...formData, portion: e.target.value })}
                />
                <Input
                  label="Calorias (kcal)"
                  type="number"
                  value={formData.calories}
                  onChange={(e) => setFormData({ ...formData, calories: parseFloat(e.target.value) })}
                />
                <Input
                  label="Proteínas (g)"
                  type="number"
                  step="0.1"
                  value={formData.protein}
                  onChange={(e) => setFormData({ ...formData, protein: parseFloat(e.target.value) })}
                />
                <Input
                  label="Carboidratos (g)"
                  type="number"
                  step="0.1"
                  value={formData.carbs}
                  onChange={(e) => setFormData({ ...formData, carbs: parseFloat(e.target.value) })}
                />
                <Input
                  label="Gorduras (g)"
                  type="number"
                  step="0.1"
                  value={formData.fat}
                  onChange={(e) => setFormData({ ...formData, fat: parseFloat(e.target.value) })}
                />
                <Input
                  label="Fibras (g)"
                  type="number"
                  step="0.1"
                  value={formData.fiber}
                  onChange={(e) => setFormData({ ...formData, fiber: parseFloat(e.target.value) })}
                />
              </div>
            </div>
            <div className="modal-footer">
              <Button variant="outline" onClick={handleCloseModal}>
                Cancelar
              </Button>
              <Button variant="primary" onClick={handleSave}>
                {editingFood ? 'Salvar Alterações' : 'Adicionar Alimento'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
