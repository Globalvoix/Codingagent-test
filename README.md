# Productivity - SaaS Landing Page

A modern, responsive landing page for a SaaS product built with React and Tailwind CSS.

## Features

- ✨ Responsive design (mobile, tablet, desktop)
- 🎨 Beautiful UI with Tailwind CSS
- ⚡ Modern React components
- 📱 Mobile-first approach
- 🎯 Smooth scrolling navigation
- 💰 Pricing section with tiered plans
- 💬 Customer testimonials
- 📧 Newsletter signup

## Sections

- **Hero** - Eye-catching header with call-to-action
- **Features** - Six key product features
- **Pricing** - Three pricing tiers (Starter, Professional, Enterprise)
- **Testimonials** - Customer reviews and ratings
- **CTA** - Final call-to-action section
- **Footer** - Links and social media

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start the development server
npm start
```

The app will open at `http://localhost:3000` in your browser.

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` directory.

## Customization

### Change the Product Name

Replace "Productivity" with your product name in:
- `public/index.html` - title and favicon
- `src/components/Navigation.js` - logo
- `src/components/Footer.js` - footer branding

### Update Colors

The landing page uses a blue color scheme. To change colors, modify the Tailwind CSS classes:
- Primary color: `blue-600` → change to your preferred Tailwind color

### Modify Content

- **Hero section**: Edit `src/components/Hero.js`
- **Features**: Edit `src/components/Features.js` array
- **Pricing**: Edit `src/components/Pricing.js` array
- **Testimonials**: Edit `src/components/Testimonials.js` array

## Tech Stack

- React 18
- Tailwind CSS
- React Scripts

## License

MIT
