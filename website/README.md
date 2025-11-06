# Lik Chun Chan - Personal Website

Professional portfolio website for **likchunchan.net** - A modern, responsive website showcasing academic work, research, and personal interests.

## Overview

This is a professional portfolio website built with modern web technologies, featuring:

- **Portfolio Homepage**: Introduction and research highlights
- **About Page**: Academic background, education, and skills
- **Research Page**: Publications, projects, and collaborations
- **Recipes Page**: Personal recipe collection
- **Contact Page**: Contact information and social links

## Tech Stack

- **React 18** - Modern UI library
- **TypeScript** - Type-safe code
- **Vite** - Fast build tool and dev server
- **Tailwind CSS v4** - Utility-first styling
- **React Router** - Client-side routing

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Start development server (http://localhost:5173)
npm run dev
```

The site will automatically reload when you make changes.

### Building for Production

```bash
# Create production build
npm run build

# Preview production build locally
npm run preview
```

## Project Structure

```
website/
├── src/
│   ├── components/       # Reusable components
│   │   ├── Navigation.tsx
│   │   └── Footer.tsx
│   ├── layouts/          # Layout components
│   │   └── MainLayout.tsx
│   ├── pages/            # Page components
│   │   ├── Home.tsx      # Portfolio homepage
│   │   ├── About.tsx     # About page
│   │   ├── Research.tsx  # Research page
│   │   ├── Recipes.tsx   # Recipes page
│   │   └── Contact.tsx   # Contact page
│   ├── App.tsx           # Main app with routing
│   ├── main.tsx          # Entry point
│   └── index.css         # Global styles (Tailwind)
├── public/               # Static assets
├── dist/                 # Production build output
└── index.html            # HTML template
```

## Customization Guide

### 1. Update Personal Information

Replace placeholder text with your actual information:

- **Name**: Update in `Navigation.tsx` and all pages
- **Title**: Update in `Home.tsx` and `About.tsx`
- **Bio**: Edit in `About.tsx`
- **Research interests**: Edit in `Home.tsx` and `Research.tsx`
- **Education**: Update in `About.tsx`
- **Publications**: Add your publications in `Research.tsx`
- **Contact info**: Update in `Contact.tsx`

### 2. Customize Colors

Edit `tailwind.config.js` to change the color scheme:

```javascript
colors: {
  primary: {
    50: '#f0f9ff',   // Lightest
    100: '#e0f2fe',
    // ... customize to your preference
    900: '#0c4a6e',  // Darkest
  },
}
```

### 3. Add Your CV

1. Place your CV PDF in `public/` folder
2. Update the download link in `About.tsx`:

```tsx
<a href="/your-cv.pdf" download>
  Download CV
</a>
```

### 4. Add Social Media Links

Update social links in `Contact.tsx` with your actual profiles:

- LinkedIn
- Google Scholar
- GitHub
- ORCID
- Twitter/X
- etc.

### 5. Add Recipe Content

Create individual recipe components or a recipe data structure in `Recipes.tsx`.

### 6. Customize SEO

Update `index.html` with proper meta tags:

```html
<title>Lik Chun Chan - Neurobiology PhD Student</title>
<meta name="description" content="Your description">
<meta property="og:title" content="Your name">
<meta property="og:description" content="Your description">
```

## Features

### Responsive Design
- Mobile-first approach
- Tablet and desktop optimized
- Hamburger menu for mobile

### Professional Academic Theme
- Clean, minimalist design
- Easy to read typography
- Academic-appropriate color scheme

### Fast Performance
- Optimized production builds
- Code splitting with React Router
- Minimal bundle size

### Easy to Extend
- Component-based architecture
- Well-organized code structure
- TypeScript for type safety

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions for:

- Vercel (recommended)
- Netlify
- GitHub Pages
- Custom servers

Quick deploy to Vercel:

```bash
npm install -g vercel
vercel
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Browser Support

- Chrome/Edge (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Mobile browsers

## License

This is a personal portfolio website. Feel free to use as a template for your own site.

## Support

For questions or issues, please refer to the main repository documentation.
