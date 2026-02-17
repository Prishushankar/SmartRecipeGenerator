import { useState, useRef, useEffect } from 'react';

export default function IngredientInput({ 
  availableIngredients, 
  onAddIngredient, 
  onRemoveIngredient,
  suggestions 
}) {
  const [inputValue, setInputValue] = useState('');
  const [filteredSuggestions, setFilteredSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (inputValue.trim()) {
      const filtered = suggestions.filter(ing => 
        ing.toLowerCase().includes(inputValue.toLowerCase()) &&
        !availableIngredients.includes(ing)
      ).slice(0, 8);
      setFilteredSuggestions(filtered);
      setShowSuggestions(filtered.length > 0);
    } else {
      setShowSuggestions(false);
    }
  }, [inputValue, suggestions, availableIngredients]);

  const handleAddClick = () => {
    if (inputValue.trim()) {
      onAddIngredient(inputValue.trim());
      setInputValue('');
      setShowSuggestions(false);
      inputRef.current?.focus();
    }
  };

  const handleSuggestionClick = (suggestion) => {
    onAddIngredient(suggestion);
    setInputValue('');
    setShowSuggestions(false);
    inputRef.current?.focus();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleAddClick();
    }
  };

  return (
    <div className="card p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">
        📝 Available Ingredients
      </h2>
      
      <div className="relative mb-4">
        <div className="flex space-x-2">
          <div className="relative flex-1">
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type an ingredient (e.g., chicken, tomatoes)..."
              className="input-field"
            />
            {showSuggestions && (
              <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                {filteredSuggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="w-full text-left px-4 py-2 hover:bg-primary-50 transition-colors"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button
            onClick={handleAddClick}
            className="btn-primary px-6"
          >
            Add
          </button>
        </div>
      </div>

      {availableIngredients.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {availableIngredients.map((ingredient, index) => (
            <div
              key={index}
              className="bg-primary-100 text-primary-800 px-4 py-2 rounded-full flex items-center space-x-2"
            >
              <span>{ingredient}</span>
              <button
                onClick={() => onRemoveIngredient(ingredient)}
                className="hover:text-primary-900 font-bold"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500 text-center py-4">
          No ingredients added yet. Start typing to add ingredients!
        </p>
      )}
    </div>
  );
}
