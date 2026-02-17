import { useState, useEffect, useMemo } from 'react';
import recipes from './data/recipes.json';
import { commonIngredients, dietaryOptions, difficultyLevels } from './data/constants';
import { 
  calculateMatchScore, 
  filterByDietaryRestrictions,
  filterByCookingTime,
  filterByDifficulty,
  getPersonalizedRecommendations 
} from './utils/recipeMatching';
import { storage } from './utils/storage';
import Header from './components/Header';
import IngredientInput from './components/IngredientInput';
import ImageIngredientScanner from './components/ImageIngredientScanner';
import Filters from './components/Filters';
import RecipeList from './components/RecipeList';
import RecipeDetail from './components/RecipeDetail';
import RecommendationsModal from './components/RecommendationsModal';

function App() {
  // State management
  const [availableIngredients, setAvailableIngredients] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [filters, setFilters] = useState({
    dietaryRestrictions: [],
    difficulty: 'All',
    maxCookingTime: null
  });
  const [userRatings, setUserRatings] = useState({});
  const [userFavorites, setUserFavorites] = useState([]);
  const [showRecommendations, setShowRecommendations] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Load user data from localStorage
  useEffect(() => {
    setUserRatings(storage.getRatings());
    setUserFavorites(storage.getFavorites());
    const prefs = storage.getPreferences();
    if (prefs.dietaryRestrictions.length > 0) {
      setFilters(prev => ({
        ...prev,
        dietaryRestrictions: prefs.dietaryRestrictions
      }));
    }
  }, []);

  // Calculate and filter recipes
  const filteredRecipes = useMemo(() => {
    setIsLoading(true);
    
    try {
      let filtered = [...recipes];
      
      // Apply dietary restrictions
      if (filters.dietaryRestrictions.length > 0) {
        filtered = filterByDietaryRestrictions(filtered, filters.dietaryRestrictions);
      }
      
      // Apply difficulty filter
      filtered = filterByDifficulty(filtered, filters.difficulty);
      
      // Apply cooking time filter
      if (filters.maxCookingTime) {
        filtered = filterByCookingTime(filtered, filters.maxCookingTime);
      }
      
      // Calculate match scores if ingredients are provided
      if (availableIngredients.length > 0) {
        filtered = filtered.map(recipe => ({
          ...recipe,
          matchData: calculateMatchScore(recipe, availableIngredients)
        })).filter(recipe => recipe.matchData.score > 0)
          .sort((a, b) => b.matchData.score - a.matchData.score);
      } else {
        // Show all recipes sorted by name
        filtered = filtered.sort((a, b) => a.name.localeCompare(b.name));
      }
      
      return filtered;
    } finally {
      setTimeout(() => setIsLoading(false), 300);
    }
  }, [availableIngredients, filters]);

  // Get personalized recommendations
  const recommendations = useMemo(() => {
    return getPersonalizedRecommendations(recipes, userRatings, userFavorites);
  }, [userRatings, userFavorites]);

  // Handlers
  const handleAddIngredient = (ingredient) => {
    if (ingredient && !availableIngredients.includes(ingredient)) {
      setAvailableIngredients([...availableIngredients, ingredient]);
    }
  };

  const handleAddMultipleIngredients = (ingredients) => {
    const uniqueNew = ingredients.filter(ing => !availableIngredients.includes(ing));
    setAvailableIngredients([...availableIngredients, ...uniqueNew]);
  };

  const handleRemoveIngredient = (ingredient) => {
    setAvailableIngredients(availableIngredients.filter(ing => ing !== ingredient));
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleRecipeSelect = (recipe) => {
    setSelectedRecipe(recipe);
  };

  const handleCloseDetail = () => {
    setSelectedRecipe(null);
  };

  const handleRating = (recipeId, rating) => {
    storage.saveRating(recipeId, rating);
    setUserRatings(storage.getRatings());
  };

  const handleToggleFavorite = (recipeId) => {
    const newFavorites = storage.toggleFavorite(recipeId);
    setUserFavorites(newFavorites);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        onShowRecommendations={() => setShowRecommendations(true)}
        hasRatings={Object.keys(userRatings).length > 0}
      />
      
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Smart Recipe Generator 🍳
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover delicious recipes based on ingredients you have. 
            Get smart substitution suggestions and personalized recommendations.
          </p>
        </div>

        {/* Ingredient Input Section */}
        <div className="mb-8">
          <ImageIngredientScanner onIngredientsDetected={handleAddMultipleIngredients} />
          
          <IngredientInput
            availableIngredients={availableIngredients}
            onAddIngredient={handleAddIngredient}
            onRemoveIngredient={handleRemoveIngredient}
            suggestions={commonIngredients}
          />
        </div>

        {/* Filters Section */}
        <div className="mb-8">
          <Filters
            filters={filters}
            onFilterChange={handleFilterChange}
            dietaryOptions={dietaryOptions}
            difficultyLevels={difficultyLevels}
          />
        </div>

        {/* Results Section */}
        <div className="mb-8">
          {isLoading ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary-600"></div>
            </div>
          ) : (
            <>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  {availableIngredients.length > 0 
                    ? `Found ${filteredRecipes.length} matching recipes`
                    : `Browse ${filteredRecipes.length} recipes`
                  }
                </h2>
              </div>

              {filteredRecipes.length === 0 ? (
                <div className="text-center py-20">
                  <div className="text-6xl mb-4">🔍</div>
                  <h3 className="text-xl font-semibold text-gray-700 mb-2">
                    No recipes found
                  </h3>
                  <p className="text-gray-600">
                    Try adjusting your filters or adding different ingredients
                  </p>
                </div>
              ) : (
                <RecipeList
                  recipes={filteredRecipes}
                  onRecipeSelect={handleRecipeSelect}
                  userRatings={userRatings}
                  userFavorites={userFavorites}
                  onToggleFavorite={handleToggleFavorite}
                  showMatchScore={availableIngredients.length > 0}
                />
              )}
            </>
          )}
        </div>
      </main>

      {/* Recipe Detail Modal */}
      {selectedRecipe && (
        <RecipeDetail
          recipe={selectedRecipe}
          onClose={handleCloseDetail}
          onRate={handleRating}
          onToggleFavorite={handleToggleFavorite}
          currentRating={userRatings[selectedRecipe.id]}
          isFavorite={userFavorites.includes(selectedRecipe.id)}
          availableIngredients={availableIngredients}
        />
      )}

      {/* Recommendations Modal */}
      {showRecommendations && (
        <RecommendationsModal
          recommendations={recommendations.slice(0, 10)}
          onClose={() => setShowRecommendations(false)}
          onRecipeSelect={handleRecipeSelect}
          userFavorites={userFavorites}
        />
      )}
    </div>
  );
}

export default App;
