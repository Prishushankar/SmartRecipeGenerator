/**
 * localStorage utilities for persisting user data
 */

const STORAGE_KEYS = {
  RATINGS: 'recipe_ratings',
  FAVORITES: 'recipe_favorites',
  PREFERENCES: 'user_preferences'
};

export const storage = {
  // Ratings
  getRatings: () => {
    try {
      const ratings = localStorage.getItem(STORAGE_KEYS.RATINGS);
      return ratings ? JSON.parse(ratings) : {};
    } catch (error) {
      console.error('Error reading ratings:', error);
      return {};
    }
  },
  
  saveRating: (recipeId, rating) => {
    try {
      const ratings = storage.getRatings();
      ratings[recipeId] = rating;
      localStorage.setItem(STORAGE_KEYS.RATINGS, JSON.stringify(ratings));
      return true;
    } catch (error) {
      console.error('Error saving rating:', error);
      return false;
    }
  },
  
  // Favorites
  getFavorites: () => {
    try {
      const favorites = localStorage.getItem(STORAGE_KEYS.FAVORITES);
      return favorites ? JSON.parse(favorites) : [];
    } catch (error) {
      console.error('Error reading favorites:', error);
      return [];
    }
  },
  
  toggleFavorite: (recipeId) => {
    try {
      const favorites = storage.getFavorites();
      const index = favorites.indexOf(recipeId);
      
      if (index > -1) {
        favorites.splice(index, 1);
      } else {
        favorites.push(recipeId);
      }
      
      localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
      return favorites;
    } catch (error) {
      console.error('Error toggling favorite:', error);
      return storage.getFavorites();
    }
  },
  
  isFavorite: (recipeId) => {
    const favorites = storage.getFavorites();
    return favorites.includes(recipeId);
  },
  
  // User preferences
  getPreferences: () => {
    try {
      const prefs = localStorage.getItem(STORAGE_KEYS.PREFERENCES);
      return prefs ? JSON.parse(prefs) : {
        dietaryRestrictions: [],
        preferredCuisines: [],
        maxCookingTime: null
      };
    } catch (error) {
      console.error('Error reading preferences:', error);
      return {
        dietaryRestrictions: [],
        preferredCuisines: [],
        maxCookingTime: null
      };
    }
  },
  
  savePreferences: (preferences) => {
    try {
      localStorage.setItem(STORAGE_KEYS.PREFERENCES, JSON.stringify(preferences));
      return true;
    } catch (error) {
      console.error('Error saving preferences:', error);
      return false;
    }
  },
  
  // Clear all data
  clearAll: () => {
    try {
      Object.values(STORAGE_KEYS).forEach(key => {
        localStorage.removeItem(key);
      });
      return true;
    } catch (error) {
      console.error('Error clearing storage:', error);
      return false;
    }
  }
};
