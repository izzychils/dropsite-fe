# dropsite-fe

dropsite - AI-Powered Website Builder

A modern, responsive landing page for an AI-powered website builder platform built with React, TypeScript, and Vite.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Check the live site, or a local address passed as an argument
node scripts/verify-site.mjs
```

The build writes one finished HTML file per page (`scripts/prerender.mjs`), so every page can be
read without JavaScript. Add a page in `src/lib/pages.ts` and give it a route in `src/App.tsx`.

Company details live in `src/lib/site.ts`. What is live and what is planned lives in
`src/lib/products.ts`, which the Products and Company Verification pages both read.

## ✨ Features

- 🎨 Premium, modern design with glassmorphism and refined color palette
- 📱 Fully responsive for mobile, tablet, and desktop
- ⚡ Built with Vite for lightning-fast development
- 🔷 TypeScript for type safety
- 🎭 Smooth animations and transitions
- 🧩 Component-based architecture with organized folder structure

## 🛠️ Tech Stack

- **React 18.2** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Lucide React** - Icon library
- **CSS3** - Styling

## 📁 Project Structure

```
src/
├── components/
│   ├── layout/          # Header and Footer
│   ├── pages/           # Legal and Auth pages
│   ├── sections/        # Landing page sections
│   └── ui/              # Reusable UI primitives
├── App.tsx              # Main app component
├── main.tsx             # Entry point
└── index.css            # Global styles and design system
```

## 🎨 Sections

1. **Header** - Sticky glassmorphic navigation with mobile dropdown
2. **Hero** - AI prompt input box with animated placeholders & suggestions
3. **Features** - 8 planned builder features
4. **How It Will Work** - 3-step creation process
5. **Pricing** - Planned Free, Pro, and Enterprise tiers
6. **Website Types** - 12 website categories
7. **CTA** - Engaging conversion section
9. **Footer** - Brand links, legal policies, and contact info

## 🎯 Key Commands

| Command | Description |
|---------|-------------|
| `npm install` | Install dependencies |
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 📄 License

MIT
