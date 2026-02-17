# 🚀 Quick Start Guide

## For Reviewers & Evaluators

### Run Locally (5 minutes)

```bash
# 1. Navigate to project
cd SmartRecipeGenerator

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open browser
# Visit: http://localhost:5173
```

### Test Key Features

#### 1. Ingredient Matching (30 seconds)
1. Type "chicken" in ingredient input
2. Add "tomatoes", "garlic", "onion"
3. See recipes sorted by match percentage
4. Click recipe card to view details

#### 2. Filters (30 seconds)
1. Select "Vegetarian" dietary preference
2. Set difficulty to "Easy"
3. Set max cooking time to 30 minutes
4. See filtered results update instantly

#### 3. Recipe Details (1 minute)
1. Click any recipe card
2. View ingredients tab (green checkmarks show matches)
3. Switch to instructions tab
4. Adjust servings using +/- buttons
5. See nutrition recalculate automatically

#### 4. Rating & Favorites (1 minute)
1. Click heart icon to favorite a recipe
2. Rate recipe with stars (1-5)
3. Close modal
4. Rate 2-3 more recipes
5. Click "For You" button in header
6. See personalized recommendations

#### 5. Image Upload (30 seconds)
1. Click "Choose Image" in scanner section
2. Upload any food image
3. See demo detection add ingredients

#### 6. Mobile Responsiveness (30 seconds)
1. Open browser DevTools (F12)
2. Toggle device toolbar
3. Test on various screen sizes
4. All features work on mobile

### Build for Production

```bash
npm run build
```

Output in `dist/` folder ready for deployment.

### Project Highlights

**✨ 25+ Recipes** across 11 cuisines
**🎯 Smart Matching** with substitution suggestions  
**⭐ Ratings & Favorites** with personalized recommendations
**🎨 Beautiful UI** with mobile-first design
**⚡ Fast Performance** with optimized loading

### File Structure Overview

```
src/
├── components/      # 7 React components
├── data/           # recipes.json (25 recipes)
├── utils/          # Matching algorithms
└── App.jsx         # Main application

Key Files:
- README.md         # Full documentation
- PROJECT_SUMMARY.md # Assessment deliverables
- DEPLOYMENT.md     # Hosting guide
```

### Tech Stack at a Glance

- React 18 + Vite
- Tailwind CSS 3
- localStorage for persistence
- Image recognition ready (demo mode)

### Common Test Scenarios

**Scenario 1: "I have pasta ingredients"**
- Add: pasta, tomato sauce, cheese, basil
- Result: Italian recipes appear (Pizza, Carbonara, etc.)

**Scenario 2: "I'm vegetarian"**
- Select "Vegetarian" filter
- Result: Only vegetarian recipes shown (Buddha Bowl, Tacos, etc.)

**Scenario 3: "Quick weeknight dinner"**
- Set max time: 30 minutes
- Set difficulty: Easy
- Result: Fast, easy recipes (Stir Fry, Tacos, Avocado Toast)

**Scenario 4: "Build my taste profile"**
- Rate 5+ recipes
- Click "For You" button
- Result: Personalized recommendations based on ratings

### Troubleshooting

**Port 5173 in use?**
```bash
# Vite will automatically use port 5174
```

**Node version warning?**
```
# App still works despite warning
# For production, use Node 20.19+ or 22.12+
```

**Styles not loading?**
```bash
# Ensure Tailwind CSS v3 is installed
npm install -D tailwindcss@3.4.1
```

### Contact

Questions? Issues? Feedback?
**Email**: your.email@example.com

---

**Average Testing Time**: 5-10 minutes
**All Features**: Fully functional
**Mobile Ready**: ✅
**Production Ready**: ✅

Enjoy exploring Smart Recipe Generator! 🍳
