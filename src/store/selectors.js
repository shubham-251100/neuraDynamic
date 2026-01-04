import { createSelector } from '@reduxjs/toolkit'

// Select all products
export const selectAllProducts = (state) => state.products.items

// Select current product
export const selectCurrentProduct = (state) => state.products.currentProduct

// Select categories
export const selectCategories = (state) => state.products.categories

// Select loading state
export const selectProductsLoading = (state) => state.products.loading

// Select error state
export const selectProductsError = (state) => state.products.error

// Select filters
export const selectSearchQuery = (state) => state.filters.searchQuery
export const selectSelectedCategory = (state) => state.filters.selectedCategory
export const selectSortBy = (state) => state.filters.sortBy

// Select favorites
export const selectFavorites = (state) => state.favorites.items

// Memoized selector for filtered and sorted products
export const selectFilteredProducts = createSelector(
  [selectAllProducts, selectSearchQuery, selectSelectedCategory, selectSortBy],
  (products, searchQuery, selectedCategory, sortBy) => {
    let filtered = [...products]

    // Filter by search query (title)
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter((product) =>
        product.title.toLowerCase().includes(query)
      )
    }

    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter(
        (product) => product.category === selectedCategory
      )
    }

    // Sort by price
    if (sortBy === 'price-asc') {
      filtered.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-desc') {
      filtered.sort((a, b) => b.price - a.price)
    }

    return filtered
  }
)

// Selector to check if a product is favorited
export const selectIsFavorite = (productId) => (state) =>
  state.favorites.items.includes(productId)

