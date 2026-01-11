# GoViral Agency - Next.js Website

A modern, premium digital agency website built with Next.js, featuring dark theme design, smooth animations with Framer Motion, and 3D effects with React Three Fiber.

## Features

- **Hero Section**: Animated gradient background with 3D floating orbs
- **About/Team Section**: 3D tilt effect team cards with hover animations
- **Services Section**: Interactive 3D service cards with rotating geometric shapes
- **Portfolio Section**: 3D hover effect project cards
- **Contact Section**: Email-based contact form
- **Footer**: Newsletter subscription and site links

## Tech Stack

- Next.js 14
- React 18
- Tailwind CSS
- Framer Motion
- React Three Fiber / Three.js

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

```bash
# Navigate to project directory
cd goviral-agency

# Install dependencies
npm install

# Start development server
npm run dev
```

The site will be available at `http://localhost:3000`

### Build for Production

```bash
npm run build
npm start
```

## Customization

### Update Email Address

In `components/Contact.js`, replace the placeholder email:

```javascript
// Line ~65
window.open(`mailto:your-email@example.com?subject=${subject}&body=${body}`);
// Change to:
window.open(`mailto:hello@goviral.agency?subject=${subject}&body=${body}`);
```

### Update Agency Name

In `components/Hero.js`:
- Line 97: Change "GoViral Agency" to your preferred name

### Add Your Own Images

Replace placeholder images in `/public/images/`:
- Team member photos
- Portfolio project screenshots

To use actual images, update the components to use Next.js Image component:

```javascript
import Image from 'next/image';

// In your component:
<Image
  src="/images/your-image.jpg"
  alt="Description"
  width={400}
  height={300}
/>
```

### Customize Colors

Edit `tailwind.config.js` to change the color scheme:

```javascript
colors: {
  accent: {
    purple: '#8b5cf6',  // Change to your purple
    pink: '#ec4899',    // Change to your pink
    cyan: '#06b6d4',    // Change to your cyan
    gold: '#f59e0b',    // Change to your gold
  }
}
```

### Change Services

Edit `components/Services.js` to customize the services:

```javascript
const services = [
  {
    title: 'Your Service Name',
    original: 'Original Category',
    description: 'Your description here',
    color: '#your-color',
    gradient: 'from-color1 to-color2',
    shape: 'cube', // cube, sphere, torus, cone, octahedron, icosahedron
  },
  // Add more services...
];
```

## Project Structure

```
goviral-agency/
├── components/
│   ├── Hero.js          # Hero section with 3D background
│   ├── About.js         # Team section with 3D cards
│   ├── Services.js      # Services with 3D icons
│   ├── Portfolio.js     # Portfolio grid with 3D effects
│   ├── Contact.js       # Contact form
│   └── Footer.js        # Footer with links
├── pages/
│   ├── _app.js          # App wrapper
│   └── index.js         # Main page
├── public/
│   └── images/          # Image assets
├── styles/
│   └── globals.css      # Global styles
├── tailwind.config.js   # Tailwind configuration
└── package.json
```

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import in Vercel: https://vercel.com
3. Deploy automatically

### Netlify

1. Build: `npm run build`
2. Output directory: `.next`
3. Deploy

## License

MIT License - feel free to use for your agency!
