import { describe, it, expect } from 'vitest'
import {
  selectFilteredProducts,
  selectIsFavorite,
} from '../selectors'

describe('selectors', () => {
  const mockState = {
    products: {
      items: [
        { id: 1, title: 'Laptop', category: 'electronics', price: 999.99 },
        { id: 2, title: 'T-Shirt', category: "men's clothing", price: 19.99 },
        { id: 3, title: 'Phone', category: 'electronics', price: 599.99 },
        { id: 4, title: 'Jacket', category: "men's clothing", price: 89.99 },
      ],
      currentProduct: null,
      categories: [],
      loading: false,
      error: null,
    },
    filters: {
      searchQuery: '',
      selectedCategory: '',
      sortBy: 'none',
    },
    favorites: {
      items: [1, 3],
    },
  }

  it('should filter products by search query', () => {
    const state = {
      ...mockState,
      filters: { ...mockState.filters, searchQuery: 'laptop' },
    }
    const result = selectFilteredProducts(state)
    expect(result).toHaveLength(1)
    expect(result[0].title).toBe('Laptop')
  })

  it('should filter products by category', () => {
    const state = {
      ...mockState,
      filters: { ...mockState.filters, selectedCategory: 'electronics' },
    }
    const result = selectFilteredProducts(state)
    expect(result).toHaveLength(2)
    expect(result.every((p) => p.category === 'electronics')).toBe(true)
  })

  it('should sort products by price ascending', () => {
    const state = {
      ...mockState,
      filters: { ...mockState.filters, sortBy: 'price-asc' },
    }
    const result = selectFilteredProducts(state)
    expect(result[0].price).toBe(19.99)
    expect(result[result.length - 1].price).toBe(999.99)
  })

  it('should sort products by price descending', () => {
    const state = {
      ...mockState,
      filters: { ...mockState.filters, sortBy: 'price-desc' },
    }
    const result = selectFilteredProducts(state)
    expect(result[0].price).toBe(999.99)
    expect(result[result.length - 1].price).toBe(19.99)
  })

  it('should combine search and category filters', () => {
    const state = {
      ...mockState,
      filters: {
        searchQuery: 'phone',
        selectedCategory: 'electronics',
        sortBy: 'none',
      },
    }
    const result = selectFilteredProducts(state)
    expect(result).toHaveLength(1)
    expect(result[0].title).toBe('Phone')
  })

  it('should check if product is favorite', () => {
    const isFavorite1 = selectIsFavorite(1)(mockState)
    const isFavorite2 = selectIsFavorite(2)(mockState)
    expect(isFavorite1).toBe(true)
    expect(isFavorite2).toBe(false)
  })
})

