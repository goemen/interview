# Product Store - Coding Interview Project

A React + TypeScript product store application with mock API backend, designed as a coding interview assessment.

## 🎯 For Interviewees

**👉 Start here: [INTERVIEW_GUIDE.md](INTERVIEW_GUIDE.md)**

This project contains 2 main TODOs for you to complete:
1. **TODO 1**: Implement data fetching logic in the `useProducts` hook
2. **TODO 2**: Build the product list UI with filters, sorting, pagination, and cart integration

**Time Estimate:** 60-90 minutes

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Visit http://localhost:5173/ in your browser.

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.tsx           # Cart button header (pre-built)
│   └── ProductList.tsx      # TODO 2: Build product list UI here
├── contexts/
│   └── CartContext.tsx      # Cart state management (pre-built)
├── hooks/
│   └── useProducts.ts       # TODO 1: Implement data fetching here
├── mocks/
│   ├── browser.ts           # MSW browser worker
│   ├── handlers.ts          # API request handlers
│   └── data/
│       └── products.ts      # 20 mock products
├── types/
│   └── product.ts           # TypeScript interfaces
├── App.tsx                  # Main app component
└── main.tsx                 # Entry point with MSW setup
```

## 🛠️ Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **MSW (Mock Service Worker)** - API mocking
- **Context API** - Cart state management

## 📚 Available Documentation

- **[INTERVIEW_GUIDE.md](INTERVIEW_GUIDE.md)** - Complete implementation guide with requirements and examples
- **[CART_API.md](CART_API.md)** - Cart context API reference and usage examples

## 🔌 Mock API

The application includes a fully functional mock API powered by MSW.

**Endpoint:** `/api/products`

**Features:**
- 20 mock products across 3 categories (electronics, furniture, stationery)
- Filtering by category, price range, stock status
- Sorting by name, price, or rating
- Pagination (default: 5 items per page)

**Example Requests:**
```javascript
// Get all products
fetch('/api/products').then(r => r.json())

// Filter by category
fetch('/api/products?category=electronics').then(r => r.json())

// Sort by price (descending)
fetch('/api/products?sortBy=price&order=desc').then(r => r.json())

// Pagination
fetch('/api/products?page=2&limit=5').then(r => r.json())
```

## ✅ Completion Checklist

- [ ] TODO 1: Data fetching implemented in `useProducts` hook
- [ ] TODO 2: Product list UI with all features
- [ ] Filters working (category, price, stock)
- [ ] Sorting working (name, price, rating)
- [ ] Pagination working
- [ ] Cart integration working
- [ ] No TypeScript errors
- [ ] No console errors

## 🧪 Testing

```bash
# Run development server
npm run dev

# Lint code
npm run lint

# Build for production
npm run build
```

**Manual Testing:**
1. Load the application - products should display
2. Test category filter
3. Test price range filter
4. Test stock status filter
5. Test sorting options
6. Test pagination
7. Test "Add to Cart" functionality
8. Verify cart count updates in header

## 📝 For Interviewers

### Setup Instructions

1. Clone or download this repository
2. Run `npm install` to install dependencies
3. Share the repository with the candidate
4. Direct them to read [INTERVIEW_GUIDE.md](INTERVIEW_GUIDE.md)

### Evaluation Criteria

- **Functionality**: All features work correctly
- **Code Quality**: Clean, readable, well-structured code
- **TypeScript**: Proper type usage
- **UX**: Good loading states, error handling, intuitive UI
- **Best Practices**: Proper React hooks usage, state management

### What's Pre-built

✅ Mock API with MSW (20 products, filtering, sorting, pagination)  
✅ Cart context with full state management  
✅ Header component with cart button  
✅ TypeScript types and interfaces  
✅ Project structure and configuration  

### What Candidates Build

🔨 `useProducts` hook - Data fetching logic with filters  
🔨 `ProductList` component - Complete UI with filters, sorting, pagination  
🔨 Cart integration - "Add to Cart" buttons  

---

## React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
