# Petite - Private Shopping Boutique

A modern e-commerce platform with Add to Cart and Product Reviews functionality.

## Features

- 🛒 **Add to Cart** - Add products to your shopping cart with quantity controls
- ⭐ **Product Reviews** - View and submit reviews with ratings
- 📱 **Responsive Design** - Works seamlessly on mobile and desktop
- ⚡ **Fast Performance** - Built with Next.js for optimal speed

## Tech Stack

- **Frontend**: Next.js 14, React 18, Tailwind CSS
- **State Management**: Zustand (lightweight cart management)
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
git clone https://github.com/madwoobhatnagar-svg/petite.git
cd petite
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your application.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Home page
│   ├── layout.tsx         # Root layout
│   ├── globals.css        # Global styles
│   ├── cart/              # Shopping cart page
│   └── reviews/           # Reviews page
├── components/            # Reusable React components
│   ├── ProductCard.tsx    # Product display component
│   ├── Cart.tsx           # Cart component
│   └── ReviewForm.tsx     # Review submission form
└── lib/
    └── store.ts           # Zustand store for cart state
```

## Deployment

This project is configured for Vercel deployment:

```bash
vercel deploy
```

## License

MIT
