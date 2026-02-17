export default function RecipeCard({ 
  recipe, 
  onClick, 
  onToggleFavorite, 
  rating, 
  isFavorite,
  showMatchScore 
}) {
  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    onToggleFavorite(recipe.id);
  };

  return (
    <div
      onClick={onClick}
      className="card p-0 cursor-pointer overflow-hidden transform transition-transform hover:scale-105"
    >
      {/* Header with match score */}
      {showMatchScore && recipe.matchData && (
        <div className="bg-gradient-to-r from-primary-600 to-primary-500 text-white px-4 py-3">
          <div className="flex justify-between items-center">
            <span className="font-semibold">Match Score</span>
            <span className="text-2xl font-bold">{recipe.matchData.score}%</span>
          </div>
          <div className="text-sm mt-1 opacity-90">
            {recipe.matchData.matchedCount} of {recipe.matchData.totalRequired} ingredients
          </div>
        </div>
      )}

      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
          <div className="text-4xl mb-2">{recipe.image}</div>
          <button
            onClick={handleFavoriteClick}
            className="text-2xl transition-transform hover:scale-110"
          >
            {isFavorite ? '❤️' : '🤍'}
          </button>
        </div>

        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
          {recipe.name}
        </h3>

        <div className="flex items-center space-x-2 mb-3">
          <span className="text-sm font-medium text-gray-600">
            {recipe.cuisine}
          </span>
          <span className="text-gray-400">•</span>
          <span className="text-sm text-gray-600">
            {recipe.difficulty}
          </span>
        </div>

        <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
          <div className="flex items-center space-x-1">
            <span>⏱️</span>
            <span>{recipe.cookingTime} min</span>
          </div>
          <div className="flex items-center space-x-1">
            <span>🍽️</span>
            <span>{recipe.servings} servings</span>
          </div>
        </div>

        {/* Rating */}
        {rating && (
          <div className="flex items-center space-x-1 mb-3">
            {[1, 2, 3, 4, 5].map((star) => (
              <span key={star} className="text-yellow-400">
                {star <= rating ? '★' : '☆'}
              </span>
            ))}
          </div>
        )}

        {/* Dietary Tags */}
        <div className="flex flex-wrap gap-1">
          {recipe.dietaryTags.slice(0, 3).map((tag, index) => (
            <span
              key={index}
              className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Nutrition Preview */}
        <div className="mt-3 pt-3 border-t border-gray-200">
          <div className="flex justify-between text-xs text-gray-600">
            <div>
              <span className="font-semibold">{recipe.nutrition.calories}</span> cal
            </div>
            <div>
              <span className="font-semibold">{recipe.nutrition.protein}g</span> protein
            </div>
            <div>
              <span className="font-semibold">{recipe.nutrition.carbs}g</span> carbs
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
