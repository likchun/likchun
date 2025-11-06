# Deployment Guide

This guide will help you deploy your personal website to various hosting platforms and connect your domain `likchunchan.net`.

## Project Overview

- **Framework**: React + Vite + TypeScript
- **Styling**: Tailwind CSS v4
- **Routing**: React Router
- **Build Output**: Static files in `dist/` directory

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment Options

### Option 1: Vercel (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Connect Domain**
   - Go to your Vercel project settings
   - Add `likchunchan.net` as a custom domain
   - Update DNS records at your domain registrar:
     - Type: `A`
     - Name: `@`
     - Value: `76.76.21.21`
     - Type: `CNAME`
     - Name: `www`
     - Value: `cname.vercel-dns.com`

### Option 2: Netlify

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Deploy**
   ```bash
   netlify deploy --prod
   ```

3. **Connect Domain**
   - Go to your Netlify site settings
   - Add `likchunchan.net` as a custom domain
   - Update DNS records at your domain registrar:
     - Type: `A`
     - Name: `@`
     - Value: (provided by Netlify)
     - Type: `CNAME`
     - Name: `www`
     - Value: (provided by Netlify)

### Option 3: GitHub Pages

1. **Install gh-pages**
   ```bash
   npm install -D gh-pages
   ```

2. **Add to package.json**
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

3. **Update vite.config.ts**
   ```typescript
   export default defineConfig({
     base: '/your-repo-name/',
     // ... other config
   })
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

5. **Connect Domain**
   - Add a `CNAME` file in the `public/` directory with content: `likchunchan.net`
   - Update DNS records at your domain registrar:
     - Type: `A`
     - Name: `@`
     - Values: (GitHub Pages IPs)
       - `185.199.108.153`
       - `185.199.109.153`
       - `185.199.110.153`
       - `185.199.111.153`
     - Type: `CNAME`
     - Name: `www`
     - Value: `yourusername.github.io`

## Environment Variables

If you need to use environment variables (e.g., for API keys):

1. Create `.env` file in project root
2. Add variables with `VITE_` prefix:
   ```
   VITE_API_KEY=your_key_here
   ```
3. Access in code:
   ```typescript
   const apiKey = import.meta.env.VITE_API_KEY;
   ```

## CI/CD Setup

### GitHub Actions (for automatic deployment)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2

      - name: Setup Node
        uses: actions/setup-node@v2
        with:
          node-version: '18'

      - name: Install dependencies
        run: npm install

      - name: Build
        run: npm run build

      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

## Customizing Content

### Update Personal Information

1. **Home page**: `src/pages/Home.tsx`
2. **About page**: `src/pages/About.tsx`
3. **Research page**: `src/pages/Research.tsx`
4. **Contact page**: `src/pages/Contact.tsx`

### Update Site Title & Favicon

1. Edit `index.html` to change page title
2. Replace `public/vite.svg` with your favicon

### Add Custom Colors

Edit `tailwind.config.js` to customize the color scheme:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Your custom colors
      },
    },
  },
}
```

## Performance Optimization

The build is already optimized, but you can further improve:

1. **Image optimization**: Use WebP format for images
2. **Lazy loading**: Implement React.lazy() for route-based code splitting
3. **Analytics**: Add Google Analytics or Plausible
4. **SEO**: Add meta tags and Open Graph tags

## Troubleshooting

- **Build fails**: Check for TypeScript errors with `npm run build`
- **Routing issues on deployment**: Ensure your hosting platform is configured for SPA routing
- **Tailwind classes not working**: Make sure `tailwind.config.js` content paths are correct

## Next Steps

1. Customize content with your actual information
2. Add your publications and research details
3. Upload your CV (PDF)
4. Add recipe content
5. Connect social media profiles
6. Set up analytics
7. Configure SEO meta tags
