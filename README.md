# 🍳 Smart Recipe Generator

[![Live Demo](https://img.shields.io/badge/demo-live-success)](YOUR_DEPLOYMENT_URL)
[![React](https://img.shields.io/badge/React-18-blue)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5-purple)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-cyan)](https://tailwindcss.com/)

> An intelligent recipe discovery application that suggests recipes based on available ingredients with smart substitution suggestions and personalized recommendations.

## ✨ Features

### Core Functionality
- **🔍 Ingredient-Based Search**: Input available ingredients and get matching recipes
- **📸 Image Recognition**: Upload ingredient photos for automatic detection (demo mode)
- **🎯 Smart Matching Algorithm**: Calculates match percentage based on available ingredients
- **💡 Substitution Suggestions**: Provides alternative ingredients for missing items
- **⚙️ Advanced Filters**: Filter by dietary restrictions, difficulty, and cooking time
- **📏 Serving Adjustment**: Dynamically adjust servings with automatic nutrition recalculation

### User Experience
- **⭐ Rating System**: Rate recipes to build your taste profile
- **❤️ Favorites**: Save recipes for quick access
- **✨ Personalized Recommendations**: Get recipe suggestions based on your ratings
- **📱 Mobile Responsive**: Optimized for all device sizes
- **🎨 Modern UI**: Clean, intuitive interface with loading states

### Database
- **25+ Curated Recipes** across multiple cuisines (Italian, Asian, Mexican, American, etc.)
- Complete nutritional information (calories, protein, carbs, fat, fiber)
- Detailed cooking instructions
- Dietary tags (vegetarian, vegan, gluten-free, keto, etc.)

## 🚀 Technical Approach (200 words)

**Architecture**: Built with React 18 and Vite for optimal performance and fast refresh. Tailwind CSS provides utility-first styling with custom components.

**Recipe Matching**: Implements a percentage-based algorithm that compares user ingredients against recipe requirements. Uses fuzzy matching to handle variations (e.g., "chicken" matches "chicken breast"). Calculates match scores and identifies missing ingredients for substitution suggestions.

**Data Persistence**: Utilizes localStorage for offline-first user data (ratings, favorites, preferences). No backend required, making deployment simple and fast.

**State Management**: React hooks (useState, useEffect, useMemo) manage application state efficiently. useMemo optimizes recipe filtering and matching calculations.

**Image Recognition**: Designed to integrate with Clarifai's Food Recognition API (free tier). Currently runs in demo mode with simulated detection for testing without API keys.

**Responsive Design**: Mobile-first approach with Tailwind breakpoints. Components adapt seamlessly from 320px to 4K displays.

**Error Handling**: Comprehensive try-catch blocks, user-friendly error messages, and graceful fallbacks ensure robust operation.

**Performance**: Lazy rendering, optimistic updates, and efficient filtering provide snappy user experience even with large recipe databases.

## 🛠️ Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS 3
- **State Management**: React Hooks
- **Storage**: localStorage API
- **Image Processing**: Clarifai API (Food Recognition Model)

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/SmartRecipeGenerator.git
cd SmartRecipeGenerator

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:5173` to see the application.

## 🚀 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### Netlify

```bash
# Build the project
npm run build

# Deploy dist folder to Netlify
# Or use Netlify CLI:
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### GitHub Pages

Add to `vite.config.js`:
```javascript
export default {
  base: '/SmartRecipeGenerator/',
}
```

Then deploy:
```bash
npm run build
gh-pages -d dist
```

## 📖 Usage

1. **Add Ingredients**: 
   - Type ingredients manually with autocomplete
   - Or upload a photo for automatic detection

2. **Set Filters** (Optional):
   - Choose dietary preferences
   - Set difficulty level
   - Limit cooking time

3. **Browse Results**:
   - Recipes sorted by match percentage
   - View match scores and missing ingredients

4. **View Recipe Details**:
   - Click any recipe card
   - See ingredients, instructions, nutrition
   - Adjust servings dynamically
   - Get substitution suggestions

5. **Rate & Save**:
   - Rate recipes 1-5 stars
   - Add to favorites
   - Get personalized recommendations

## 📁 Project Structure

```
SmartRecipeGenerator/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── IngredientInput.jsx
│   │   ├── ImageIngredientScanner.jsx
│   │   ├── Filters.jsx
│   │   ├── RecipeList.jsx
│   │   ├── RecipeCard.jsx
│   │   ├── RecipeDetail.jsx
│   │   └── RecommendationsModal.jsx
│   ├── data/
│   │   ├── recipes.json           # Recipe database
│   │   └── constants.js           # App constants
│   ├── utils/
│   │   ├── recipeMatching.js      # Matching algorithm
│   │   └── storage.js             # localStorage utilities
│   ├── App.jsx                    # Main application
│   ├── main.jsx                   # Entry point
│   └── index.css                  # Tailwind imports
├── public/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 🎯 Key Features Explained

### Recipe Matching Algorithm
```javascript
// Calculates percentage match based on available ingredients
// Returns match score, matched/missing ingredients, and substitutions
calculateMatchScore(recipe, availableIngredients)
```

### Personalized Recommendations
```javascript
// Analyzes user ratings and favorites
// Recommends similar recipes by cuisine, difficulty, and dietary tags
getPersonalizedRecommendations(recipes, ratings, favorites)
```

### Dynamic Serving Adjustment
```javascript
// Recalculates all nutritional values based on new serving size
adjustServings(recipe, newServings)
```

## 🔧 Configuration

### Image Recognition API (Optional)
To enable real image recognition:

1. Sign up for [Clarifai](https://clarifai.com/) free account
2. Get your API key
3. Update `ImageIngredientScanner.jsx`:
```javascript
const PAT = 'YOUR_CLARIFAI_API_KEY';
```

Or use environment variables (recommended):
```bash
# .env
VITE_CLARIFAI_API_KEY=your_api_key_here
```

## 🧪 Testing

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📊 Recipe Database

Database includes 25+ recipes with:
- Multiple cuisines (Italian, Asian, Mexican, Thai, Indian, etc.)
- All difficulty levels (Easy, Medium, Hard)
- Complete nutritional information
- Dietary classifications
- Ingredient substitutions
- Step-by-step instructions

## 🤝 Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📝 License

MIT License - feel free to use this project for your portfolio or learning purposes.

## 👤 Author

**Your Name**
- GitHub: [@YOUR_USERNAME](https://github.com/YOUR_USERNAME)
- Live Demo: [Smart Recipe Generator](YOUR_DEPLOYMENT_URL)

## 🙏 Acknowledgments

- Recipe data compiled from public sources
- Icons from emoji sets
- Clarifai for Food Recognition API

---

Built with ❤️ for the [Company Name] Software Engineering position technical assessment.
