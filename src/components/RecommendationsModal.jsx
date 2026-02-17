export default function RecommendationsModal({ 
  recommendations, 
  onClose, 
  onRecipeSelect,
  userFavorites 
}) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto my-8">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center rounded-t-2xl z-10">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">✨ Recommended For You</h2>
            <p className="text-gray-600 text-sm mt-1">
              Based on your ratings and preferences
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-3xl"
          >
            ×
          </button>
        </div>

        <div className="p-6">
          {recommendations.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🍽️</div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                No recommendations yet
              </h3>
              <p className="text-gray-600">
                Rate some recipes to get personalized recommendations!
              </p>
            </div>
          ) : (
            <div className="grid gap-4">
              {recommendations.map((recipe, index) => (
                <button
                  key={recipe.id}
                  onClick={() => {
                    onRecipeSelect(recipe);
                    onClose();
                  }}
                  className="card p-4 text-left hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start space-x-4">
                    <div className="text-4xl">{recipe.image}</div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-bold text-gray-900 mb-1">{recipe.name}</h3>
                          <p className="text-sm text-gray-600 mb-2">
                            {recipe.cuisine} • {recipe.difficulty} • {recipe.cookingTime} min
                          </p>
                          <div className="flex flex-wrap gap-1">
                            {recipe.dietaryTags.slice(0, 3).map((tag, i) => (
                              <span
                                key={i}
                                className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="text-right">
                          {userFavorites.includes(recipe.id) && (
                            <div className="text-xl mb-1">❤️</div>
                          )}
                          <div className="text-xs text-gray-500">
                            #{index + 1}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
