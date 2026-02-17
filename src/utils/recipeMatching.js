/**
 * Smart recipe matching algorithm
 * Calculates match percentage based on available ingredients
 */
export const calculateMatchScore = (recipe, availableIngredients) => {
  if (!availableIngredients || availableIngredients.length === 0) return 0;
  
  const normalizedAvailable = availableIngredients.map(ing => ing.toLowerCase().trim());
  const recipeIngredients = recipe.ingredients.map(ing => ing.toLowerCase().trim());
  
  let matchCount = 0;
  const matchedIngredients = [];
  const missingIngredients = [];
  
  recipeIngredients.forEach(recipeIng => {
    const isMatch = normalizedAvailable.some(availableIng => 
      recipeIng.includes(availableIng) || availableIng.includes(recipeIng)
    );
    
    if (isMatch) {
      matchCount++;
      matchedIngredients.push(recipeIng);
    } else {
      missingIngredients.push(recipeIng);
    }
  });
  
  const matchPercentage = (matchCount / recipeIngredients.length) * 100;
  
  return {
    score: Math.round(matchPercentage),
    matchedCount: matchCount,
    totalRequired: recipeIngredients.length,
    matchedIngredients,
    missingIngredients
  };
};

/**
 * Get substitution suggestions for missing ingredients
 */
export const getSubstitutions = (recipe, missingIngredients) => {
  const suggestions = [];
  
  missingIngredients.forEach(missing => {
    const normalized = missing.toLowerCase().trim();
    
    // Check if recipe has substitutions for this ingredient
    if (recipe.substitutions) {
      Object.keys(recipe.substitutions).forEach(key => {
        if (key.toLowerCase().includes(normalized) || normalized.includes(key.toLowerCase())) {
          suggestions.push({
            original: missing,
            alternatives: recipe.substitutions[key]
          });
        }
      });
    }
  });
  
  return suggestions;
};

/**
 * Filter recipes based on dietary restrictions
 */
export const filterByDietaryRestrictions = (recipes, restrictions) => {
  if (!restrictions || restrictions.length === 0) return recipes;
  
  return recipes.filter(recipe => {
    return restrictions.every(restriction => 
      recipe.dietaryTags.some(tag => 
        tag.toLowerCase().includes(restriction.toLowerCase())
      )
    );
  });
};

/**
 * Filter recipes by cooking time
 */
export const filterByCookingTime = (recipes, maxTime) => {
  if (!maxTime) return recipes;
  return recipes.filter(recipe => recipe.cookingTime <= maxTime);
};

/**
 * Filter recipes by difficulty
 */
export const filterByDifficulty = (recipes, difficulty) => {
  if (!difficulty || difficulty === 'All') return recipes;
  return recipes.filter(recipe => recipe.difficulty === difficulty);
};

/**
 * Adjust recipe servings and nutritional info
 */
export const adjustServings = (recipe, newServings) => {
  const multiplier = newServings / recipe.servings;
  
  return {
    ...recipe,
    servings: newServings,
    nutrition: {
      calories: Math.round(recipe.nutrition.calories * multiplier),
      protein: Math.round(recipe.nutrition.protein * multiplier),
      carbs: Math.round(recipe.nutrition.carbs * multiplier),
      fat: Math.round(recipe.nutrition.fat * multiplier),
      fiber: Math.round(recipe.nutrition.fiber * multiplier)
    }
  };
};

/**
 * Get personalized recipe recommendations based on user ratings
 */
export const getPersonalizedRecommendations = (recipes, userRatings, userFavorites) => {
  // Score recipes based on similarity to highly rated recipes
  const scoredRecipes = recipes.map(recipe => {
    let score = 0;
    
    // Boost score if recipe is a favorite
    if (userFavorites.includes(recipe.id)) {
      score += 50;
    }
    
    // Boost score based on cuisine preference from ratings
    const ratedRecipes = Object.keys(userRatings).map(id => 
      recipes.find(r => r.id === parseInt(id))
    ).filter(Boolean);
    
    const highlyRatedRecipes = ratedRecipes.filter(r => userRatings[r.id] >= 4);
    
    highlyRatedRecipes.forEach(ratedRecipe => {
      if (ratedRecipe.cuisine === recipe.cuisine) score += 20;
      if (ratedRecipe.difficulty === recipe.difficulty) score += 10;
      
      // Check for common dietary tags
      const commonTags = recipe.dietaryTags.filter(tag => 
        ratedRecipe.dietaryTags.includes(tag)
      );
      score += commonTags.length * 5;
    });
    
    return { ...recipe, recommendationScore: score };
  });
  
  return scoredRecipes
    .filter(r => !userRatings[r.id] || userRatings[r.id] < 5) // Don't recommend already 5-star rated
    .sort((a, b) => b.recommendationScore - a.recommendationScore);
};
