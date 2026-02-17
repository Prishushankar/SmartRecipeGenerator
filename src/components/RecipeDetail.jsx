import { useState } from 'react';
import { getSubstitutions, adjustServings } from '../utils/recipeMatching';

export default function RecipeDetail({ 
  recipe, 
  onClose, 
  onRate, 
  onToggleFavorite,
  currentRating,
  isFavorite,
  availableIngredients 
}) {
  const [servings, setServings] = useState(recipe.servings);
  const [activeTab, setActiveTab] = useState('ingredients');

  const adjustedRecipe = servings !== recipe.servings 
    ? adjustServings(recipe, servings)
    : recipe;

  const matchData = recipe.matchData || null;
  const substitutions = matchData?.missingIngredients 
    ? getSubstitutions(recipe, matchData.missingIngredients)
    : [];

  const handleRatingClick = (rating) => {
    onRate(recipe.id, rating);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto my-8">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-start rounded-t-2xl z-10">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <span className="text-5xl">{recipe.image}</span>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{recipe.name}</h2>
                <p className="text-gray-600">{recipe.cuisine} • {recipe.difficulty}</p>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => onToggleFavorite(recipe.id)}
              className="text-3xl transition-transform hover:scale-110"
            >
              {isFavorite ? '❤️' : '🤍'}
            </button>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 text-3xl"
            >
              ×
            </button>
          </div>
        </div>

        <div className="p-6">
          {/* Quick Info */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <div className="text-2xl mb-1">⏱️</div>
              <div className="text-sm text-gray-600">Cook Time</div>
              <div className="font-semibold">{recipe.cookingTime} min</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <div className="text-2xl mb-1">🍽️</div>
              <div className="text-sm text-gray-600">Servings</div>
              <div className="flex items-center justify-center space-x-2">
                <button
                  onClick={() => setServings(Math.max(1, servings - 1))}
                  className="text-primary-600 hover:text-primary-700 font-bold text-xl"
                >
                  -
                </button>
                <span className="font-semibold w-8 text-center">{servings}</span>
                <button
                  onClick={() => setServings(servings + 1)}
                  className="text-primary-600 hover:text-primary-700 font-bold text-xl"
                >
                  +
                </button>
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <div className="text-2xl mb-1">🔥</div>
              <div className="text-sm text-gray-600">Calories</div>
              <div className="font-semibold">{adjustedRecipe.nutrition.calories}</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <div className="text-2xl mb-1">💪</div>
              <div className="text-sm text-gray-600">Protein</div>
              <div className="font-semibold">{adjustedRecipe.nutrition.protein}g</div>
            </div>
          </div>

          {/* Match Score */}
          {matchData && (
            <div className="bg-gradient-to-r from-primary-50 to-primary-100 rounded-lg p-4 mb-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Ingredient Match</h3>
                  <p className="text-sm text-gray-600">
                    You have {matchData.matchedCount} of {matchData.totalRequired} ingredients
                  </p>
                </div>
                <div className="text-3xl font-bold text-primary-600">
                  {matchData.score}%
                </div>
              </div>
            </div>
          )}

          {/* Tabs */}
          <div className="border-b border-gray-200 mb-6">
            <div className="flex space-x-6">
              {['ingredients', 'instructions', 'nutrition'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-3 font-semibold capitalize transition-colors ${
                    activeTab === tab
                      ? 'text-primary-600 border-b-2 border-primary-600'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          {activeTab === 'ingredients' && (
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Ingredients</h3>
              <ul className="space-y-2">
                {recipe.ingredients.map((ingredient, index) => {
                  const isAvailable = matchData?.matchedIngredients.some(matched =>
                    matched.includes(ingredient.toLowerCase())
                  );
                  return (
                    <li
                      key={index}
                      className={`flex items-start space-x-2 ${
                        isAvailable ? 'text-green-700' : 'text-gray-700'
                      }`}
                    >
                      <span>{isAvailable ? '✓' : '○'}</span>
                      <span className="capitalize">{ingredient}</span>
                    </li>
                  );
                })}
              </ul>

              {substitutions.length > 0 && (
                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-semibold text-blue-900 mb-3">💡 Substitution Suggestions</h4>
                  {substitutions.map((sub, index) => (
                    <div key={index} className="mb-2">
                      <span className="font-medium capitalize">{sub.original}</span>
                      <span className="text-gray-600"> → </span>
                      <span className="text-blue-700">{sub.alternatives.join(' or ')}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'instructions' && (
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Cooking Instructions</h3>
              <ol className="space-y-4">
                {recipe.steps.map((step, index) => (
                  <li key={index} className="flex space-x-4">
                    <span className="flex-shrink-0 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-semibold">
                      {index + 1}
                    </span>
                    <p className="text-gray-700 pt-1">{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {activeTab === 'nutrition' && (
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Nutritional Information</h3>
              <p className="text-sm text-gray-600 mb-4">Per serving ({servings} servings total)</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {Object.entries(adjustedRecipe.nutrition).map(([key, value]) => (
                  <div key={key} className="bg-gray-50 rounded-lg p-4">
                    <div className="text-sm text-gray-600 capitalize mb-1">{key}</div>
                    <div className="text-2xl font-bold text-gray-900">
                      {value}{key === 'calories' ? '' : 'g'}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-green-50 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-2">Dietary Information</h4>
                <div className="flex flex-wrap gap-2">
                  {recipe.dietaryTags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Rating Section */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h3 className="font-semibold text-lg mb-3">Rate this recipe</h3>
            <div className="flex space-x-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => handleRatingClick(star)}
                  className="text-3xl transition-transform hover:scale-110"
                >
                  {star <= (currentRating || 0) ? '★' : '☆'}
                </button>
              ))}
            </div>
            {currentRating && (
              <p className="text-sm text-gray-600 mt-2">
                You rated this recipe {currentRating} star{currentRating !== 1 ? 's' : ''}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
