// Header Component
const Header = () => {
  const { searchTerm, setSearchTerm, currentSection, setCurrentSection, setSelectedCategory } = useRecipes();

  const handleSectionChange = (section) => {
    setCurrentSection(section);
    if (section !== 'recipes') {
      setSelectedCategory('');
    }
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header__content">
          <a 
            href="#" 
            className="header__brand" 
            onClick={(e) => {
              e.preventDefault();
              handleSectionChange('dashboard');
            }}
          >
            Recipe Collection
          </a>
          <div className="header__search">
            <span className="header__search-icon">🔍</span>
            <input
              type="text"
              className="form-control"
              placeholder="Search recipes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <nav className="header__nav">
            <button
              className={`nav-btn ${currentSection === 'dashboard' ? 'active' : ''}`}
              onClick={() => handleSectionChange('dashboard')}
            >
              Dashboard
            </button>
            <button
              className={`nav-btn ${currentSection === 'recipes' ? 'active' : ''}`}
              onClick={() => handleSectionChange('recipes')}
            >
              Recipes
            </button>
            <button
              className={`nav-btn ${currentSection === 'categories' ? 'active' : ''}`}
              onClick={() => handleSectionChange('categories')}
            >
              Categories
            </button>
            <button
              className={`nav-btn ${currentSection === 'add-recipe' ? 'active' : ''}`}
              onClick={() => handleSectionChange('add-recipe')}
            >
              Add Recipe
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;