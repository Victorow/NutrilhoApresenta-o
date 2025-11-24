import { useState, useEffect } from 'react';
import { Search, Plus, Edit2, Trash2, X, Download, ExternalLink, AlertCircle } from 'lucide-react';
import Button from '../../components/Button';
import Input from '../../components/Input';
import { FoodRepository, type Food as DBFood } from '../../database';
import { tacoApi, convertToLocalFood, type TacoFood } from '../../services/tacoApi';
import { useToast } from '../../hooks/useToast';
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
  const { showToast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [confirmDelete, setConfirmDelete] = useState<{id: string} | null>(null);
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

  const [foods, setFoods] = useState<Food[]>([]);
  const [showTacoModal, setShowTacoModal] = useState(false);
  const [tacoSearchTerm, setTacoSearchTerm] = useState('');
  const [tacoFoods, setTacoFoods] = useState<TacoFood[]>([]);
  const [loadingTaco, setLoadingTaco] = useState(false);
  const [tacoServerAvailable, setTacoServerAvailable] = useState(false);
  const [selectedTacoFoods, setSelectedTacoFoods] = useState<Set<string>>(new Set());

  // Carregar alimentos do banco ao montar componente
  useEffect(() => {
    loadFoods();
    checkTacoServer();
  }, []);

  const checkTacoServer = async () => {
    const isAvailable = await tacoApi.checkServer();
    setTacoServerAvailable(isAvailable);
  };

  const loadFoods = () => {
    try {
      const dbFoods = FoodRepository.findAll();
      const mappedFoods: Food[] = dbFoods.map((f: DBFood) => ({
        id: f.id,
        name: f.name,
        category: f.category || '',
        portion: `${f.serving_size}${f.unit}`,
        calories: f.calories || 0,
        protein: f.protein || 0,
        carbs: f.carbs || 0,
        fat: f.fats || 0,
        fiber: f.fiber || 0
      }));
      setFoods(mappedFoods);
    } catch (error) {
      showToast('Erro ao carregar alimentos', 'error');
    }
  };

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
    try {
      const [servingSize, unit] = formData.portion.match(/(\d+)([a-zA-Z]+)/)?.slice(1, 3) || ['100', 'g'];
      
      if (editingFood) {
        // Atualizar alimento existente
        FoodRepository.update(editingFood.id, {
          name: formData.name,
          category: formData.category,
          serving_size: parseFloat(servingSize),
          unit: unit,
          calories: formData.calories,
          protein: formData.protein,
          carbs: formData.carbs,
          fats: formData.fat,
          fiber: formData.fiber
        });
      } else {
        // Criar novo alimento
        FoodRepository.create({
          name: formData.name,
          category: formData.category,
          serving_size: parseFloat(servingSize),
          unit: unit,
          calories: formData.calories,
          protein: formData.protein,
          carbs: formData.carbs,
          fats: formData.fat,
          fiber: formData.fiber,
          is_local: 1
        });
      }
      loadFoods(); // Recarregar lista
      handleCloseModal();
    } catch (error) {
      showToast('Erro ao salvar alimento', 'error');
    }
  };

  const handleSearchTaco = async () => {
    if (!tacoSearchTerm.trim()) {
      showToast('Digite um termo de busca', 'error');
      return;
    }

    setLoadingTaco(true);
    try {
      const results = await tacoApi.searchFoods(tacoSearchTerm);
      setTacoFoods(results);
      
      if (results.length === 0) {
        showToast('Nenhum alimento encontrado na TACO API', 'error');
      }
    } catch (error: any) {
      showToast(error.message || 'Erro ao buscar alimentos. Verifique se o servidor TACO está rodando.', 'error');
    } finally {
      setLoadingTaco(false);
    }
  };

  const handleToggleTacoFood = (foodId: string) => {
    const newSelected = new Set(selectedTacoFoods);
    if (newSelected.has(foodId)) {
      newSelected.delete(foodId);
    } else {
      newSelected.add(foodId);
    }
    setSelectedTacoFoods(newSelected);
  };

  const handleImportSelectedFoods = async () => {
    if (selectedTacoFoods.size === 0) {
      showToast('Selecione pelo menos um alimento para importar', 'error');
      return;
    }

    try {
      let imported = 0;
      const selectedFoodsArray = tacoFoods.filter(f => selectedTacoFoods.has(f.id));

      for (const tacoFood of selectedFoodsArray) {
        const localFood = convertToLocalFood(tacoFood);
        
        // Verificar se já existe (por nome)
        const existing = FoodRepository.findAll().find(f => 
          f.name.toLowerCase() === localFood.name.toLowerCase()
        );

        if (!existing) {
          FoodRepository.create({
            ...localFood,
            is_local: 0 // Marcado como importado da TACO
          });
          imported++;
        }
      }

      showToast(`${imported} alimento(s) importado(s) com sucesso!`, 'success');
      loadFoods();
      setShowTacoModal(false);
      setSelectedTacoFoods(new Set());
      setTacoFoods([]);
      setTacoSearchTerm('');
    } catch (error) {
      showToast('Erro ao importar alimentos', 'error');
    }
  };

  const handleDelete = (id: string) => {
    setConfirmDelete({ id });
  };

  const executeDelete = (id: string) => {
    try {
      FoodRepository.delete(id);
      loadFoods();
      showToast('Alimento deletado com sucesso', 'success');
      setConfirmDelete(null);
    } catch (error) {
      showToast('Erro ao deletar alimento', 'error');
      setConfirmDelete(null);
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
          <div style={{ display: 'flex', gap: '10px' }}>
            {tacoServerAvailable && (
              <Button 
                variant="outline" 
                icon={<Download size={18} />} 
                onClick={() => setShowTacoModal(true)}
              >
                Importar da TACO
              </Button>
            )}
            {!tacoServerAvailable && (
              <Button 
                variant="outline" 
                icon={<ExternalLink size={18} />}
                onClick={() => window.open('https://github.com/lvieirajr/taco-api', '_blank')}
                title="TACO API não disponível. Clique para ver instruções."
              >
                TACO API Offline
              </Button>
            )}
            <Button variant="primary" icon={<Plus size={18} />} onClick={() => handleOpenModal()}>
              Novo Alimento
            </Button>
          </div>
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

      {/* Modal TACO API */}
      {showTacoModal && (
        <div className="modal-overlay" onClick={() => setShowTacoModal(false)}>
          <div className="modal-content taco-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Importar da TACO API</h2>
              <button className="close-btn" onClick={() => setShowTacoModal(false)}>
                <X size={24} />
              </button>
            </div>
            <div className="modal-body">
              <div className="taco-info">
                <AlertCircle size={20} />
                <p>
                  <strong>Tabela Brasileira de Composição de Alimentos</strong><br />
                  Base de dados oficial com informações nutricionais de alimentos brasileiros.
                </p>
              </div>

              <div className="taco-search">
                <Input
                  placeholder="Buscar alimento na TACO (ex: arroz, feijão, frango)..."
                  value={tacoSearchTerm}
                  onChange={(e) => setTacoSearchTerm(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearchTaco()}
                  icon={<Search size={18} />}
                />
                <Button 
                  variant="primary" 
                  onClick={handleSearchTaco}
                  disabled={loadingTaco}
                >
                  {loadingTaco ? 'Buscando...' : 'Buscar'}
                </Button>
              </div>

              {tacoFoods.length > 0 && (
                <>
                  <div className="taco-results-header">
                    <p>{tacoFoods.length} alimento(s) encontrado(s)</p>
                    <p className="selected-count">
                      {selectedTacoFoods.size} selecionado(s)
                    </p>
                  </div>

                  <div className="taco-results">
                    {tacoFoods.map((food) => (
                      <div 
                        key={food.id} 
                        className={`taco-food-item ${selectedTacoFoods.has(food.id) ? 'selected' : ''}`}
                        onClick={() => handleToggleTacoFood(food.id)}
                      >
                        <input
                          type="checkbox"
                          checked={selectedTacoFoods.has(food.id)}
                          onChange={() => handleToggleTacoFood(food.id)}
                          onClick={(e) => e.stopPropagation()}
                        />
                        <div className="taco-food-info">
                          <h4>{food.name}</h4>
                          <span className="taco-category">{food.category}</span>
                          <div className="taco-nutrients">
                            <span>🔥 {Math.round(food.energy_kcal)} kcal</span>
                            <span>🥩 {food.protein_g}g proteína</span>
                            <span>🌾 {food.carbs_g}g carbo</span>
                            <span>🧈 {food.fats_g}g gordura</span>
                            {food.fiber_g > 0 && <span>🌿 {food.fiber_g}g fibra</span>}
                          </div>
                          <span className="taco-portion">
                            Base: 100g (TACO)
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {loadingTaco && (
                <div className="taco-loading">
                  <p>Buscando alimentos na TACO API...</p>
                </div>
              )}

              {!loadingTaco && tacoFoods.length === 0 && tacoSearchTerm && (
                <div className="taco-empty">
                  <p>Nenhum alimento encontrado. Tente outro termo de busca.</p>
                </div>
              )}
            </div>
            <div className="modal-footer">
              <Button variant="outline" onClick={() => setShowTacoModal(false)}>
                Cancelar
              </Button>
              <Button 
                variant="primary" 
                onClick={handleImportSelectedFoods}
                disabled={selectedTacoFoods.size === 0}
              >
                Importar {selectedTacoFoods.size > 0 ? `(${selectedTacoFoods.size})` : ''}
              </Button>
            </div>
          </div>
        </div>
      )}

      {confirmDelete && (
        <div className="confirm-modal-overlay">
          <div className="confirm-modal">
            <p>Tem certeza que deseja excluir este alimento?</p>
            <div className="confirm-buttons">
              <Button onClick={() => executeDelete(confirmDelete.id)}>Confirmar</Button>
              <Button variant="outline" onClick={() => setConfirmDelete(null)}>Cancelar</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
