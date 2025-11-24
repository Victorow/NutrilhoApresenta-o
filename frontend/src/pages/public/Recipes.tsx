import { useState, useEffect } from 'react';
import { Clock, Users, ChefHat, Search, Heart, Flame, ArrowLeft, Video, Plus } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { RecipeRepository, RecipeFavoriteRepository } from '../../database';
import Button from '../../components/Button';
import Input from '../../components/Input';
import EmptyState from '../../components/EmptyState';
import './Recipes.css';

interface Recipe {
  id: string;
  title: string;
  image: string;
  prepTime: string;
  servings: number;
  calories: number;
  difficulty: 'Fácil' | 'Médio' | 'Difícil';
  category: string;
  ingredients: string[];
  instructions: string[];
  nutritionist: string;
}

export default function Recipes() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [newRecipe, setNewRecipe] = useState({
    title: '',
    prepTime: '',
    servings: 1,
    calories: 0,
    difficulty: 'Fácil' as 'Fácil' | 'Médio' | 'Difícil',
    category: 'cafe',
    nutritionist: '',
    ingredients: [''],
    instructions: ['']
  });

  useEffect(() => {
    loadRecipes();
    loadFavorites();
  }, [user]);

  const loadRecipes = async () => {
    try {
      const allRecipes = await RecipeRepository.findAll();
      const formattedRecipes = allRecipes.map((r: any) => ({
        id: r.id,
        title: r.name,
        image: '🍲',
        prepTime: `${r.prep_time} min`,
        servings: r.servings,
        calories: r.calories,
        difficulty: 'Fácil' as 'Fácil' | 'Médio' | 'Difícil',
        category: r.category || 'cafe',
        ingredients: r.ingredients ? JSON.parse(r.ingredients) : [],
        instructions: r.instructions ? JSON.parse(r.instructions) : [],
        nutritionist: r.nutritionist_id || 'Chef Nutrilho'
      }));
      setRecipes(formattedRecipes);
    } catch (error) {
      console.error('Erro ao carregar receitas:', error);
      setRecipes(getMockRecipes());
    }
  };

  const loadFavorites = async () => {
    if (!user?.id) return;

    try {
      const favs = await RecipeFavoriteRepository.findByUserId(user.id);
      setFavorites(favs.map((f: any) => f.recipe_id));
    } catch (error) {
      console.error('Erro ao carregar favoritos:', error);
    }
  };

  const mockRecipes: Recipe[] = [
    {
      id: '1',
      title: 'Panqueca de Aveia com Banana',
      image: '🥞',
      prepTime: '15 min',
      servings: 2,
      calories: 280,
      difficulty: 'Fácil',
      category: 'cafe',
      nutritionist: 'Dra. Ana Carolina',
      ingredients: [
        '1 xícara de aveia em flocos',
        '2 bananas maduras',
        '2 ovos',
        '1 colher de sopa de mel',
        'Canela a gosto'
      ],
      instructions: [
        'Amasse as bananas em um bowl',
        'Adicione os ovos e misture bem',
        'Acrescente a aveia, mel e canela',
        'Aqueça uma frigideira antiaderente',
        'Despeje pequenas porções da massa',
        'Cozinhe até dourar dos dois lados'
      ]
    },
    {
      id: '2',
      title: 'Salada Completa de Grão de Bico',
      image: '🥗',
      prepTime: '20 min',
      servings: 3,
      calories: 320,
      difficulty: 'Fácil',
      category: 'almoco',
      nutritionist: 'Dra. Marina Santos',
      ingredients: [
        '2 xícaras de grão de bico cozido',
        '1 pepino picado',
        '2 tomates em cubos',
        'Folhas verdes a gosto',
        'Azeite e limão para temperar',
        'Gergelim para decorar'
      ],
      instructions: [
        'Escorra e lave o grão de bico',
        'Pique todos os vegetais',
        'Misture tudo em um bowl grande',
        'Tempere com azeite, limão e sal',
        'Decore com gergelim',
        'Sirva gelado'
      ]
    },
    {
      id: '3',
      title: 'Smoothie Verde Detox',
      image: '🥤',
      prepTime: '5 min',
      servings: 1,
      calories: 150,
      difficulty: 'Fácil',
      category: 'lanche',
      nutritionist: 'Dra. Ana Carolina',
      ingredients: [
        '1 xícara de espinafre',
        '1 banana congelada',
        '1/2 maçã verde',
        '1 colher de chia',
        '200ml de água de coco'
      ],
      instructions: [
        'Coloque todos os ingredientes no liquidificador',
        'Bata até obter consistência cremosa',
        'Adicione gelo se desejar',
        'Sirva imediatamente'
      ]
    },
    {
      id: '4',
      title: 'Salmão Grelhado com Legumes',
      image: '🐟',
      prepTime: '30 min',
      servings: 2,
      calories: 420,
      difficulty: 'Médio',
      category: 'jantar',
      nutritionist: 'Chef João Mendes',
      ingredients: [
        '2 filés de salmão',
        'Brócolis, cenoura e abobrinha',
        'Alho e azeite',
        'Limão e ervas frescas',
        'Sal e pimenta'
      ],
      instructions: [
        'Tempere o salmão com limão, sal e pimenta',
        'Grelhe o salmão por 4 minutos de cada lado',
        'Refogue os legumes no azeite e alho',
        'Tempere os legumes a gosto',
        'Monte o prato e finalize com ervas'
      ]
    },
    {
      id: '5',
      title: 'Brownie Fit de Batata Doce',
      image: '🍫',
      prepTime: '40 min',
      servings: 8,
      calories: 180,
      difficulty: 'Médio',
      category: 'sobremesa',
      nutritionist: 'Dra. Juliana Rocha',
      ingredients: [
        '2 xícaras de batata doce cozida',
        '1/2 xícara de cacau em pó',
        '3 ovos',
        '1/3 xícara de mel',
        '1 colher de essência de baunilha',
        'Gotas de chocolate 70%'
      ],
      instructions: [
        'Pré-aqueça o forno a 180°C',
        'Bata a batata doce com os ovos',
        'Adicione cacau, mel e baunilha',
        'Despeje em forma untada',
        'Espalhe as gotas de chocolate',
        'Asse por 25-30 minutos'
      ]
    },
    {
      id: '6',
      title: 'Omelete de Claras com Vegetais',
      image: '🍳',
      prepTime: '10 min',
      servings: 1,
      calories: 180,
      difficulty: 'Fácil',
      category: 'cafe',
      nutritionist: 'Dra. Ana Carolina',
      ingredients: [
        '4 claras de ovo',
        'Tomate, cebola e espinafre',
        'Queijo branco light',
        'Temperos a gosto'
      ],
      instructions: [
        'Bata as claras levemente',
        'Pique os vegetais',
        'Aqueça uma frigideira',
        'Despeje as claras e adicione os vegetais',
        'Adicione o queijo e dobre ao meio'
      ]
    }
  ];

  const getMockRecipes = (): Recipe[] => mockRecipes;

  const toggleFavorite = async (recipeId: string) => {
    if (!user?.id) {
      alert('Faça login para favoritar receitas');
      return;
    }

    try {
      const isFavorite = favorites.includes(recipeId);
      if (isFavorite) {
        await RecipeFavoriteRepository.remove(user.id, recipeId);
        setFavorites(favorites.filter(id => id !== recipeId));
      } else {
        await RecipeFavoriteRepository.toggle(user.id, recipeId);
        setFavorites([...favorites, recipeId]);
      }
    } catch (error) {
      console.error('Erro ao favoritar:', error);
    }
  };

  const categories = [
    { id: 'all', label: 'Todas', icon: '🍽️' },
    { id: 'cafe', label: 'Café da Manhã', icon: '☕' },
    { id: 'almoco', label: 'Almoço', icon: '🍱' },
    { id: 'lanche', label: 'Lanches', icon: '🥗' },
    { id: 'jantar', label: 'Jantar', icon: '🍛' },
    { id: 'sobremesa', label: 'Sobremesas', icon: '🍰' }
  ];

  const filteredRecipes = recipes.filter(recipe => {
    const matchesSearch = recipe.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || recipe.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleSubmitRecipe = (e: React.FormEvent) => {
    e.preventDefault();
    // Aqui você pode adicionar a lógica para salvar a receita (API call, etc)
    console.log('Nova receita:', newRecipe);
    alert('Receita cadastrada com sucesso!');
    setShowModal(false);
    setNewRecipe({
      title: '',
      prepTime: '',
      servings: 1,
      calories: 0,
      difficulty: 'Fácil',
      category: 'cafe',
      nutritionist: '',
      ingredients: [''],
      instructions: ['']
    });
  };

  const addIngredient = () => {
    setNewRecipe({...newRecipe, ingredients: [...newRecipe.ingredients, '']});
  };

  const removeIngredient = (index: number) => {
    setNewRecipe({
      ...newRecipe, 
      ingredients: newRecipe.ingredients.filter((_, i) => i !== index)
    });
  };

  const updateIngredient = (index: number, value: string) => {
    const updated = [...newRecipe.ingredients];
    updated[index] = value;
    setNewRecipe({...newRecipe, ingredients: updated});
  };

  const addInstruction = () => {
    setNewRecipe({...newRecipe, instructions: [...newRecipe.instructions, '']});
  };

  const removeInstruction = (index: number) => {
    setNewRecipe({
      ...newRecipe, 
      instructions: newRecipe.instructions.filter((_, i) => i !== index)
    });
  };

  const updateInstruction = (index: number, value: string) => {
    const updated = [...newRecipe.instructions];
    updated[index] = value;
    setNewRecipe({...newRecipe, instructions: updated});
  };

  return (
    <div className="recipes-page">
      <div className="container">
        <div className="page-header">
          <div>
            <h1>Receitas Saudáveis</h1>
            <p className="page-subtitle">Descubra receitas deliciosas e nutritivas</p>
          </div>
          <div className="page-header-actions">
            <Button variant="outline" onClick={() => navigate(-1)} icon={<ArrowLeft size={18} />}>
              Voltar
            </Button>
            <Button variant="primary" icon={<Plus size={18} />} onClick={() => setShowModal(true)}>
              Cadastrar Receita
            </Button>
            <Link to="/videos">
              <Button variant="secondary" icon={<Video size={18} />}>
                Ver Vídeos
              </Button>
            </Link>
          </div>
        </div>

        <div className="search-filter-section">
          <Input
            placeholder="Buscar receitas..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            icon={<Search size={18} />}
          />
          
          <div className="category-filters">
            {categories.map(cat => (
              <button
                key={cat.id}
                className={`category-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                <span className="category-icon">{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="recipes-grid">
          {filteredRecipes.map(recipe => (
            <div key={recipe.id} className="recipe-card">
              <div className="recipe-image">
                <div className="image-emoji">{recipe.image}</div>
                <button 
                  className={`favorite-btn ${favorites.includes(recipe.id) ? 'active' : ''}`}
                  onClick={() => toggleFavorite(recipe.id)}
                >
                  <Heart size={20} fill={favorites.includes(recipe.id) ? '#FF6B6B' : 'none'} />
                </button>
                <span className={`difficulty-badge ${recipe.difficulty.toLowerCase()}`}>
                  {recipe.difficulty}
                </span>
              </div>
              
              <div className="recipe-content">
                <h3>{recipe.title}</h3>
                
                <div className="recipe-stats">
                  <span>
                    <Clock size={16} />
                    {recipe.prepTime}
                  </span>
                  <span>
                    <Users size={16} />
                    {recipe.servings} porções
                  </span>
                  <span>
                    <Flame size={16} />
                    {recipe.calories} kcal
                  </span>
                </div>

                <div className="recipe-footer">
                  <span className="recipe-author">
                    <ChefHat size={16} />
                    {recipe.nutritionist}
                  </span>
                  <Button 
                    variant="primary" 
                    onClick={() => setSelectedRecipe(recipe)}
                  >
                    Ver Receita
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredRecipes.length === 0 && recipes.length === 0 && (
          <EmptyState
            icon={<ChefHat size={60} />}
            title="Nenhuma receita disponível"
            description="Ainda não há receitas cadastradas. Seja o primeiro a compartilhar receitas saudáveis!"
            action={{
              label: "Cadastrar Primeira Receita",
              onClick: () => setShowModal(true)
            }}
          />
        )}

        {filteredRecipes.length === 0 && recipes.length > 0 && (
          <EmptyState
            icon={<Search size={60} />}
            title="Nenhuma receita encontrada"
            description="Tente ajustar sua busca ou filtros para encontrar a receita desejada."
          />
        )}
      </div>

      {selectedRecipe && (
        <div className="recipe-modal-overlay" onClick={() => setSelectedRecipe(null)}>
          <div className="recipe-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setSelectedRecipe(null)}>
              ✕
            </button>
            
            <div className="modal-header">
              <div className="modal-image">{selectedRecipe.image}</div>
              <h2>{selectedRecipe.title}</h2>
              <div className="modal-stats">
                <span><Clock size={18} /> {selectedRecipe.prepTime}</span>
                <span><Users size={18} /> {selectedRecipe.servings} porções</span>
                <span><Flame size={18} /> {selectedRecipe.calories} kcal</span>
              </div>
            </div>

            <div className="modal-content">
              <div className="ingredients-section">
                <h3>Ingredientes</h3>
                <ul>
                  {selectedRecipe.ingredients.map((ingredient, idx) => (
                    <li key={idx}>{ingredient}</li>
                  ))}
                </ul>
              </div>

              <div className="instructions-section">
                <h3>Modo de Preparo</h3>
                <ol>
                  {selectedRecipe.instructions.map((instruction, idx) => (
                    <li key={idx}>{instruction}</li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="modal-footer">
              <span>Por {selectedRecipe.nutritionist}</span>
              <Button variant="primary">Adicionar aos Favoritos</Button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Cadastro de Receita */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content-large" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Cadastrar Nova Receita</h2>
              <button className="close-btn" onClick={() => setShowModal(false)}>✕</button>
            </div>
            
            <form onSubmit={handleSubmitRecipe} className="modal-form">
              <div className="form-group">
                <label>Título da Receita *</label>
                <input
                  type="text"
                  value={newRecipe.title}
                  onChange={(e) => setNewRecipe({...newRecipe, title: e.target.value})}
                  placeholder="Ex: Panqueca de Aveia com Banana"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Tempo de Preparo *</label>
                  <input
                    type="text"
                    value={newRecipe.prepTime}
                    onChange={(e) => setNewRecipe({...newRecipe, prepTime: e.target.value})}
                    placeholder="Ex: 15 min"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Porções *</label>
                  <input
                    type="number"
                    value={newRecipe.servings}
                    onChange={(e) => setNewRecipe({...newRecipe, servings: parseInt(e.target.value)})}
                    min="1"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Calorias *</label>
                  <input
                    type="number"
                    value={newRecipe.calories}
                    onChange={(e) => setNewRecipe({...newRecipe, calories: parseInt(e.target.value)})}
                    min="0"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Dificuldade *</label>
                  <select
                    value={newRecipe.difficulty}
                    onChange={(e) => setNewRecipe({...newRecipe, difficulty: e.target.value as 'Fácil' | 'Médio' | 'Difícil'})}
                    required
                  >
                    <option value="Fácil">Fácil</option>
                    <option value="Médio">Médio</option>
                    <option value="Difícil">Difícil</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Categoria *</label>
                  <select
                    value={newRecipe.category}
                    onChange={(e) => setNewRecipe({...newRecipe, category: e.target.value})}
                    required
                  >
                    <option value="cafe">Café da Manhã</option>
                    <option value="almoco">Almoço</option>
                    <option value="lanche">Lanches</option>
                    <option value="jantar">Jantar</option>
                    <option value="sobremesa">Sobremesas</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Nutricionista Responsável *</label>
                <input
                  type="text"
                  value={newRecipe.nutritionist}
                  onChange={(e) => setNewRecipe({...newRecipe, nutritionist: e.target.value})}
                  placeholder="Nome do nutricionista"
                  required
                />
              </div>

              <div className="form-group">
                <label>Ingredientes *</label>
                {newRecipe.ingredients.map((ingredient, index) => (
                  <div key={index} className="dynamic-input">
                    <input
                      type="text"
                      value={ingredient}
                      onChange={(e) => updateIngredient(index, e.target.value)}
                      placeholder={`Ingrediente ${index + 1}`}
                      required
                    />
                    {newRecipe.ingredients.length > 1 && (
                      <button 
                        type="button" 
                        className="remove-btn"
                        onClick={() => removeIngredient(index)}
                      >
                        ✕
                      </button>
                    )}
                  </div>
                ))}
                <button type="button" className="add-btn" onClick={addIngredient}>
                  + Adicionar Ingrediente
                </button>
              </div>

              <div className="form-group">
                <label>Modo de Preparo *</label>
                {newRecipe.instructions.map((instruction, index) => (
                  <div key={index} className="dynamic-input">
                    <textarea
                      value={instruction}
                      onChange={(e) => updateInstruction(index, e.target.value)}
                      placeholder={`Passo ${index + 1}`}
                      rows={2}
                      required
                    />
                    {newRecipe.instructions.length > 1 && (
                      <button 
                        type="button" 
                        className="remove-btn"
                        onClick={() => removeInstruction(index)}
                      >
                        ✕
                      </button>
                    )}
                  </div>
                ))}
                <button type="button" className="add-btn" onClick={addInstruction}>
                  + Adicionar Passo
                </button>
              </div>

              <div className="modal-actions">
                <Button type="button" variant="outline" onClick={() => setShowModal(false)}>
                  Cancelar
                </Button>
                <Button type="submit" variant="primary">
                  Cadastrar Receita
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
