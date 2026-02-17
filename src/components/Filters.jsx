export default function Filters({ filters, onFilterChange, dietaryOptions, difficultyLevels }) {
  const handleDietaryChange = (value) => {
    const current = filters.dietaryRestrictions;
    const updated = current.includes(value)
      ? current.filter(v => v !== value)
      : [...current, value];
    
    onFilterChange({ ...filters, dietaryRestrictions: updated });
  };

  const handleDifficultyChange = (e) => {
    onFilterChange({ ...filters, difficulty: e.target.value });
  };

  const handleTimeChange = (e) => {
    const value = e.target.value ? parseInt(e.target.value) : null;
    onFilterChange({ ...filters, maxCookingTime: value });
  };

  const clearFilters = () => {
    onFilterChange({
      dietaryRestrictions: [],
      difficulty: 'All',
      maxCookingTime: null
    });
  };

  const hasActiveFilters = 
    filters.dietaryRestrictions.length > 0 || 
    filters.difficulty !== 'All' || 
    filters.maxCookingTime !== null;

  return (
    <div className="card p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-900">
          🔧 Filters & Customization
        </h2>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-sm text-primary-600 hover:text-primary-700 font-semibold"
          >
            Clear All
          </button>
        )}
      </div>

      <div className="space-y-6">
        {/* Dietary Restrictions */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Dietary Preferences
          </label>
          <div className="flex flex-wrap gap-2">
            {dietaryOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => handleDietaryChange(option.value)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filters.dietaryRestrictions.includes(option.value)
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {/* Difficulty */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Difficulty Level
            </label>
            <select
              value={filters.difficulty}
              onChange={handleDifficultyChange}
              className="input-field"
            >
              <option value="All">All Levels</option>
              {difficultyLevels.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          </div>

          {/* Cooking Time */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Max Cooking Time (minutes)
            </label>
            <input
              type="number"
              value={filters.maxCookingTime || ''}
              onChange={handleTimeChange}
              placeholder="No limit"
              min="5"
              step="5"
              className="input-field"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
