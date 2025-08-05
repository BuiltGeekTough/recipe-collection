const { useState, useEffect, useContext, createContext } = React;

// Initial data
const INITIAL_RECIPE = {
  "id": "garam-masala",
  "name": "Garam Masala",
  "description": "The garam masala spice blend is the backbone of Indian cuisine - an important mix that is used for nearly all savory preparations. A combination of warm spices, it is warm and fragrant, and just a pinch will take your dish to the next level. This is my mother's special blend.",
  "category": "Spice Blends",
  "cuisine": "Indian",
  "yield": "Makes 225g/8oz",
  "prep_time": "30 minutes",
  "cook_time": "15 minutes",
  "total_time": "45 minutes",
  "ingredients": [
    "4-5 whole dried Kashmiri red chillies",
    "5 star anise",
    "1/2 nutmeg",
    "2 cinnamon sticks",
    "5 black cardamom pods",
    "1 1/2 tbsp green cardamom pods",
    "2 1/2 tbsp cumin seeds",
    "1 1/2 tbsp black cumin seeds",
    "1 1/2 tbsp coriander seeds",
    "1 1/2 tbsp cloves",
    "1 1/2 tbsp black peppercorns",
    "1 1/2 tbsp black stone flower",
    "1 tbsp fennel seeds",
    "1/2 tsp fenugreek seeds",
    "2-3 mace blades",
    "4 bay leaves"
  ],
  "instructions": [
    "Heat a heavy, dry frying pan over a low-medium heat and slowly roast each spice individually until it releases its aroma and is hot to touch.",
    "Transfer to a large plate and leave to cool.",
    "When cool, grind the roasted spices (in batches) to a fine powder in a spice grinder.",
    "Sift the ground spices to remove any large, coarse pieces, and grind those again.",
    "Mix the resulting powder together well.",
    "Store in an airtight glass jar for up to 6-8 weeks."
  ],
  "notes": [
    "Roast spices separately for best results",
    "Allow spices to cool completely before grinding",
    "Store in airtight container away from light and heat",
    "Use within 6-8 weeks for best flavor"
  ],
  "tags": ["spice blend", "indian", "homemade", "aromatic", "essential"],
  "dateAdded": "2025-08-01T22:00:00.000Z"
};

const CATEGORIES = [
  { "name": "Spice Blends", "icon": "🌶️" },
  { "name": "Main Dishes", "icon": "🍽️" },
  { "name": "Appetizers", "icon": "🥗" },
  { "name": "Desserts", "icon": "🧁" },
  { "name": "Beverages", "icon": "🥤" },
  { "name": "Sides", "icon": "🥖" },
  { "name": "Soups", "icon": "🍲" },
  { "name": "Salads", "icon": "🥙" },
  { "name": "Breakfast", "icon": "🥞" }
];

// Recipe Card Component
const RecipeCard = ({ recipe, onClick }) => {
  return (
    <div className="recipe-card" onClick={() => onClick && onClick(recipe)}>
      <div className="recipe-card__header">
        <h3 className="recipe-card__title">{recipe.name}</h3>
        <div className="recipe-card__meta">
          <span className="recipe-card__meta-item">⏱️ {recipe.total_time}</span>
          <span className="recipe-card__meta-item">🍽️ {recipe.yield}</span>
        </div>
        <span className="recipe-card__category">{recipe.category}</span>
      </div>
      <div className="recipe-card__body">
        <p className="recipe-card__description">
          {recipe.description.length > 150 
            ? `${recipe.description.substring(0, 150)}...` 
            : recipe.description}
        </p>
      </div>
    </div>
  );
};

// Recipe Modal Component
const RecipeModal = ({ recipe, isOpen, onClose }) => {
  if (!isOpen || !recipe) return null;

  return (
    <div className="modal" onClick={onClose}>
      <div className="modal__content" onClick={(e) => e.stopPropagation()}>
        <div className="modal__header">
          <h2 className="modal__title">{recipe.name}</h2>
          <button className="modal__close" onClick={onClose}>×</button>
        </div>
        <div className="modal__body">
          <div className="recipe-detail__meta">
            <div className="recipe-detail__meta-item">
              <div className="recipe-detail__meta-label">Prep Time</div>
              <div className="recipe-detail__meta-value">{recipe.prep_time}</div>
            </div>
            <div className="recipe-detail__meta-item">
              <div className="recipe-detail__meta-label">Cook Time</div>
              <div className="recipe-detail__meta-value">{recipe.cook_time}</div>
            </div>
            <div className="recipe-detail__meta-item">
              <div className="recipe-detail__meta-label">Total Time</div>
              <div className="recipe-detail__meta-value">{recipe.total_time}</div>
            </div>
            <div className="recipe-detail__meta-item">
              <div className="recipe-detail__meta-label">Yield</div>
              <div className="recipe-detail__meta-value">{recipe.yield}</div>
            </div>
          </div>

          <div className="recipe-detail__section">
            <p style={{color: 'var(--color-text-secondary)', margin: '0 0 var(--space-24) 0'}}>
              {recipe.description}
            </p>
          </div>

          <div className="recipe-detail__section">
            <h3 className="recipe-detail__section-title">Ingredients</h3>
            <ul className="recipe-detail__ingredients">
              {recipe.ingredients.map((ingredient, index) => (
                <li key={index}>{ingredient}</li>
              ))}
            </ul>
          </div>

          <div className="recipe-detail__section">
            <h3 className="recipe-detail__section-title">Instructions</h3>
            <ol className="recipe-detail__instructions">
              {recipe.instructions.map((instruction, index) => (
                <li key={index}>{instruction}</li>
              ))}
            </ol>
          </div>

          {recipe.notes && recipe.notes.length > 0 && (
            <div className="recipe-detail__section">
              <h3 className="recipe-detail__section-title">Notes</h3>
              <ul className="recipe-detail__ingredients">
                {recipe.notes.map((note, index) => (
                  <li key={index}>{note}</li>
                ))}
              </ul>
            </div>
          )}

          {recipe.tags && recipe.tags.length > 0 && (
            <div className="recipe-detail__tags">
              {recipe.tags.map((tag, index) => (
                <span key={index} className="recipe-detail__tag">#{tag}</span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Dashboard Component
const Dashboard = () => {
  const { recipes } = useRecipes();
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const featuredRecipe = recipes[0];
  const totalRecipes = recipes.length;
  const categoryCounts = CATEGORIES.reduce((acc, category) => {
    acc[category.name] = recipes.filter(recipe => recipe.category === category.name).length;
    return acc;
  }, {});
  const totalCategories = Object.values(categoryCounts).filter(count => count > 0).length;

  const handleRecipeClick = (recipe) => {
    setSelectedRecipe(recipe);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedRecipe(null);
  };

  return (
    <div className="dashboard">
      <div className="dashboard__welcome">
        <h1>Welcome to your Recipe Collection</h1>
        <p>Discover, organize, and create delicious recipes</p>
      </div>
      
      <div className="dashboard__stats">
        <div className="stat-card">
          <div className="stat-card__number">{totalRecipes}</div>
          <div className="stat-card__label">Total Recipes</div>
        </div>
        <div className="stat-card">
          <div className="stat-card__number">{totalCategories}</div>
          <div className="stat-card__label">Categories</div>
        </div>
        <div className="stat-card">
          <div className="stat-card__number">{recipes.filter(r => r.cuisine).length}</div>
          <div className="stat-card__label">Cuisines</div>
        </div>
      </div>

      {featuredRecipe && (
        <div className="dashboard__featured">
          <div className="dashboard__featured-header">
            <h2>Featured Recipe</h2>
          </div>
          <div className="dashboard__featured-content">
            <RecipeCard recipe={featuredRecipe} onClick={handleRecipeClick} />
          </div>
        </div>
      )}

      <RecipeModal 
        recipe={selectedRecipe}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </div>
  );
};

// Recipes Component
const Recipes = () => {
  const { filteredRecipes, selectedCategory, setSelectedCategory } = useRecipes();
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleRecipeClick = (recipe) => {
    setSelectedRecipe(recipe);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedRecipe(null);
  };

  return (
    <div className="recipes">
      <div className="recipes__filters">
        <select
          className="form-control"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          {CATEGORIES.map(category => (
            <option key={category.name} value={category.name}>
              {category.icon} {category.name}
            </option>
          ))}
        </select>
      </div>

      {filteredRecipes.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state__icon">🍽️</div>
          <p className="empty-state__text">No recipes found</p>
        </div>
      ) : (
        <div className="recipes__grid">
          {filteredRecipes.map(recipe => (
            <RecipeCard 
              key={recipe.id} 
              recipe={recipe} 
              onClick={handleRecipeClick}
            />
          ))}
        </div>
      )}

      <RecipeModal 
        recipe={selectedRecipe}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </div>
  );
};

// Categories Component
const Categories = () => {
  const { recipes, setCurrentSection, setSelectedCategory } = useRecipes();

  const handleCategoryClick = (categoryName) => {
    setSelectedCategory(categoryName);
    setCurrentSection('recipes');
  };

  return (
    <div className="categories">
      <div className="categories__grid">
        {CATEGORIES.map(category => {
          const count = recipes.filter(recipe => recipe.category === category.name).length;
          return (
            <div 
              key={category.name} 
              className="category-card"
              onClick={() => handleCategoryClick(category.name)}
            >
              <div className="category-card__icon">{category.icon}</div>
              <h3 className="category-card__name">{category.name}</h3>
              <p className="category-card__count">{count} recipe{count !== 1 ? 's' : ''}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Add Recipe Component
const AddRecipe = () => {
  const { addRecipe, setCurrentSection } = useRecipes();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    cuisine: '',
    yield: '',
    prep_time: '',
    cook_time: '',
    total_time: '',
    ingredients: [''],
    instructions: [''],
    notes: [''],
    tags: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleArrayChange = (field, index, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].map((item, i) => i === index ? value : item)
    }));
  };

  const addArrayItem = (field) => {
    setFormData(prev => ({
      ...prev,
      [field]: [...prev[field], '']
    }));
  };

  const removeArrayItem = (field, index) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const recipe = {
      ...formData,
      ingredients: formData.ingredients.filter(ing => ing.trim()),
      instructions: formData.instructions.filter(inst => inst.trim()),
      notes: formData.notes.filter(note => note.trim()),
      tags: formData.tags ? formData.tags.split(',').map(tag => tag.trim()) : []
    };

    addRecipe(recipe);
    
    // Reset form
    setFormData({
      name: '',
      description: '',
      category: '',
      cuisine: '',
      yield: '',
      prep_time: '',
      cook_time: '',
      total_time: '',
      ingredients: [''],
      instructions: [''],
      notes: [''],
      tags: ''
    });

    // Navigate to recipes
    setCurrentSection('recipes');
  };

  return (
    <div className="add-recipe">
      <form className="add-recipe__form" onSubmit={handleSubmit}>
        <div className="form-section">
          <h2 className="form-section__title">Basic Information</h2>
          
          <div className="form-group">
            <label className="form-label">Recipe Name *</label>
            <input
              type="text"
              name="name"
              className="form-control"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              name="description"
              className="form-control"
              rows="3"
              value={formData.description}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Category</label>
              <select
                name="category"
                className="form-control"
                value={formData.category}
                onChange={handleInputChange}
              >
                <option value="">Select Category</option>
                {CATEGORIES.map(category => (
                  <option key={category.name} value={category.name}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Cuisine</label>
              <input
                type="text"
                name="cuisine"
                className="form-control"
                value={formData.cuisine}
                onChange={handleInputChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Yield</label>
              <input
                type="text"
                name="yield"
                className="form-control"
                placeholder="e.g., Serves 4"
                value={formData.yield}
                onChange={handleInputChange}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Prep Time</label>
              <input
                type="text"
                name="prep_time"
                className="form-control"
                placeholder="e.g., 30 minutes"
                value={formData.prep_time}
                onChange={handleInputChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Cook Time</label>
              <input
                type="text"
                name="cook_time"
                className="form-control"
                placeholder="e.g., 15 minutes"
                value={formData.cook_time}
                onChange={handleInputChange}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Total Time</label>
              <input
                type="text"
                name="total_time"
                className="form-control"
                placeholder="e.g., 45 minutes"
                value={formData.total_time}
                onChange={handleInputChange}
              />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h2 className="form-section__title">Ingredients</h2>
          <div className="dynamic-list">
            {formData.ingredients.map((ingredient, index) => (
              <div key={index} className="dynamic-item">
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g., 1 cup flour"
                  value={ingredient}
                  onChange={(e) => handleArrayChange('ingredients', index, e.target.value)}
                />
                {formData.ingredients.length > 1 && (
                  <button
                    type="button"
                    className="btn-remove"
                    onClick={() => removeArrayItem('ingredients', index)}
                  >
                    ×
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              className="btn-add"
              onClick={() => addArrayItem('ingredients')}
            >
              + Add Ingredient
            </button>
          </div>
        </div>

        <div className="form-section">
          <h2 className="form-section__title">Instructions</h2>
          <div className="dynamic-list">
            {formData.instructions.map((instruction, index) => (
              <div key={index} className="dynamic-item">
                <textarea
                  className="form-control"
                  rows="2"
                  placeholder={`Step ${index + 1}...`}
                  value={instruction}
                  onChange={(e) => handleArrayChange('instructions', index, e.target.value)}
                />
                {formData.instructions.length > 1 && (
                  <button
                    type="button"
                    className="btn-remove"
                    onClick={() => removeArrayItem('instructions', index)}
                  >
                    ×
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              className="btn-add"
              onClick={() => addArrayItem('instructions')}
            >
              + Add Step
            </button>
          </div>
        </div>

        <div className="form-section">
          <h2 className="form-section__title">Additional Information</h2>
          
          <div className="form-group">
            <label className="form-label">Notes</label>
            <div className="dynamic-list">
              {formData.notes.map((note, index) => (
                <div key={index} className="dynamic-item">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Add a helpful note..."
                    value={note}
                    onChange={(e) => handleArrayChange('notes', index, e.target.value)}
                  />
                  {formData.notes.length > 1 && (
                    <button
                      type="button"
                      className="btn-remove"
                      onClick={() => removeArrayItem('notes', index)}
                    >
                      ×
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                className="btn-add"
                onClick={() => addArrayItem('notes')}
              >
                + Add Note
              </button>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Tags</label>
            <input
              type="text"
              name="tags"
              className="form-control"
              placeholder="e.g., quick, vegetarian, spicy (comma separated)"
              value={formData.tags}
              onChange={handleInputChange}
            />
          </div>
        </div>

        <button type="submit" className="btn btn--primary btn--full-width">
          Add Recipe
        </button>
      </form>
    </div>
  );
};

// Main App Component
const App = () => {
  const { currentSection } = useRecipes();

  const renderSection = () => {
    switch (currentSection) {
      case 'dashboard':
        return <Dashboard />;
      case 'recipes':
        return <Recipes />;
      case 'categories':
        return <Categories />;
      case 'add-recipe':
        return <AddRecipe />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="app">
      <Header />
      <main className="main">
        <div className="container">
          {renderSection()}
        </div>
      </main>
    </div>
  );
};

// Render App
const AppWithProvider = () => (
  <RecipeProvider>
    <App />
  </RecipeProvider>
);

ReactDOM.render(<AppWithProvider />, document.getElementById('root'));