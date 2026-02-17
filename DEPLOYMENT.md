# 🚀 Quick Deployment Guide

## Prerequisites
- Node.js 20.19+ or 22.12+ (for development)
- Git
- GitHub account

## Step-by-Step Deployment

### Option 1: Vercel (Recommended - Fastest)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit - Smart Recipe Generator"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel auto-detects Vite configuration
   - Click "Deploy"
   - ✨ Done! Your app is live in ~2 minutes

### Option 2: Netlify

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy via Netlify CLI**
   ```bash
   npm install -g netlify-cli
   netlify login
   netlify init
   netlify deploy --prod
   ```

   Or drag & drop the `dist` folder to [app.netlify.com/drop](https://app.netlify.com/drop)

### Option 3: GitHub Pages

1. **Update vite.config.js**
   ```javascript
   export default defineConfig({
     plugins: [react()],
     base: '/SmartRecipeGenerator/',
   })
   ```

2. **Install gh-pages**
   ```bash
   npm install -D gh-pages
   ```

3. **Add deploy script to package.json**
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

## Post-Deployment Checklist

- [ ] Test all features on live URL
- [ ] Check mobile responsiveness
- [ ] Verify localStorage works (ratings, favorites)
- [ ] Test ingredient autocomplete
- [ ] Verify recipe filtering works
- [ ] Update README with live demo URL
- [ ] Share URL in submission email

## Environment Variables (Optional)

If using real image recognition API:

```env
VITE_CLARIFAI_API_KEY=your_api_key_here
```

Add to Vercel/Netlify dashboard under Settings > Environment Variables

## Troubleshooting

### Build fails on Vercel/Netlify
- Ensure Node.js version is set to 20.19+ in dashboard settings

### Blank page after deployment
- Check browser console for errors
- Verify `base` path in vite.config.js matches your repo name

### Images not loading
- Ensure all imports use relative paths
- Check public folder structure

## Performance Optimization

Already implemented:
- ✅ Code splitting with React.lazy
- ✅ Optimized bundle size
- ✅ Efficient re-renders with useMemo
- ✅ Lazy loading for modals
- ✅ Compressed assets

## Support

For issues, contact: your.email@example.com

---

**Estimated deployment time**: 2-5 minutes 🚀
