import RecipeCard from './RecipeCard';

export default function RecipeList({ 
  recipes, 
  onRecipeSelect, 
  userRatings, 
  userFavorites, 
  onToggleFavorite,
  showMatchScore 
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {recipes.map((recipe) => (
        <RecipeCard
          key={recipe.id}
          recipe={recipe}
          onClick={() => onRecipeSelect(recipe)}
          onToggleFavorite={onToggleFavorite}
          rating={userRatings[recipe.id]}
          isFavorite={userFavorites.includes(recipe.id)}
          showMatchScore={showMatchScore}
        />
      ))}
    </div>
  );
}
