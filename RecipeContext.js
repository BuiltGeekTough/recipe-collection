
// Recipe Context
const RecipeContext = createContext();

const RecipeProvider = ({ children }) => {
  const [recipes, setRecipes] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [currentSection, setCurrentSection] = useState('dashboard');

  useEffect(() => {
    const savedRecipes = localStorage.getItem('recipes');
    if (savedRecipes) {
      setRecipes(JSON.parse(savedRecipes));
    } else {
      setRecipes([INITIAL_RECIPE]);
      localStorage.setItem('recipes', JSON.stringify([INITIAL_RECIPE]));
    }
  }, []);

  const addRecipe = (recipe) => {
    const newRecipe = {
      ...recipe,
      id: recipe.name.toLowerCase().replace(/\s+/g, '-'),
      dateAdded: new Date().toISOString()
    };
    const updatedRecipes = [...recipes, newRecipe];
    setRecipes(updatedRecipes);
    localStorage.setItem('recipes', JSON.stringify(updatedRecipes));
  };

  const filteredRecipes = recipes.filter(recipe => {
    const matchesSearch = recipe.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         recipe.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         recipe.ingredients.some(ing => ing.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = !selectedCategory || recipe.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const value = {
    recipes,
    filteredRecipes,
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    currentSection,
    setCurrentSection,
    addRecipe
  };

  return (
    <RecipeContext.Provider value={value}>
      {children}
    </RecipeContext.Provider>
  );
};

const useRecipes = () => {
  const context = useContext(RecipeContext);
  if (!context) {
    throw new Error('useRecipes must be used within a RecipeProvider');
  }
  return context;
};

export default RecipeContext;