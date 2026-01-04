# Product Dashboard

A modern React application built with Redux Toolkit for managing and browsing products from the Fake Store API.

## Features

- **Product Listing Page**: Browse products in a responsive grid layout
- **Search & Filter**: 
  - Debounced search by product title
  - Filter by category
  - Sort by price (ascending/descending)
- **Product Detail Page**: View complete product information and add to favorites
- **Favorites Page**: Manage your favorite products
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Accessible UI**: Built with accessibility best practices

## Tech Stack

- **React 18** - UI library with functional components and hooks
- **Redux Toolkit** - State management with thunks and selectors
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Vitest** - Testing framework
- **Testing Library** - Component and integration testing

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

### Running Tests

```bash
# Run all tests
npm test

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout.jsx
│   ├── ProductCard.jsx
│   ├── SearchBar.jsx
│   └── FilterBar.jsx
├── pages/              # Page components
│   ├── ProductListingPage.jsx
│   ├── ProductDetailPage.jsx
│   └── FavoritesPage.jsx
├── store/              # Redux store configuration
│   ├── store.js
│   ├── slices/         # Redux slices
│   │   ├── productsSlice.js
│   │   ├── filtersSlice.js
│   │   └── favoritesSlice.js
│   ├── selectors.js    # Memoized selectors
│   └── hooks.js        # Typed hooks
├── test/               # Test utilities
│   ├── setup.js
│   └── utils.jsx
└── __tests__/          # Integration tests
```

## Redux State Management

The application uses Redux Toolkit with three main slices:

1. **productsSlice**: Manages product data, loading states, and API calls
2. **filtersSlice**: Handles search query, category filter, and sort options
3. **favoritesSlice**: Manages favorite product IDs

### Async Operations

- `fetchProducts()`: Fetches all products from the API
- `fetchProductById(id)`: Fetches a single product by ID
- `fetchCategories()`: Fetches all available categories

### Selectors

- `selectFilteredProducts`: Memoized selector that combines search, category filter, and sorting
- `selectIsFavorite(productId)`: Checks if a product is in favorites

## Testing

The project includes comprehensive tests:

- **Unit Tests**: Test Redux slices, selectors, and individual components
- **Integration Tests**: Test end-to-end user flows (search, filter, favorites)

Test files are located alongside their source files in `__tests__` directories.

## API

The application uses the [Fake Store API](https://fakestoreapi.com) for product data.

## License

MIT

