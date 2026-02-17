export default function Header({ onShowRecommendations, hasRatings }) {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <span className="text-3xl">👨‍🍳</span>
            <h1 className="text-xl font-bold text-gray-900">Smart Recipe Generator</h1>
          </div>
          
          {hasRatings && (
            <button
              onClick={onShowRecommendations}
              className="btn-primary flex items-center space-x-2"
            >
              <span>✨</span>
              <span>For You</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
