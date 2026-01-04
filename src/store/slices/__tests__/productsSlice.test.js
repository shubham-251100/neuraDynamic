import { describe, it, expect, vi, beforeEach } from 'vitest'
import productsReducer, {
  fetchProducts,
  fetchProductById,
  fetchCategories,
  clearCurrentProduct,
} from '../productsSlice'

// Mock fetch
global.fetch = vi.fn()

describe('productsSlice', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  const initialState = {
    items: [],
    currentProduct: null,
    categories: [],
    loading: false,
    error: null,
  }

  it('should return the initial state', () => {
    expect(productsReducer(undefined, { type: 'unknown' })).toEqual(initialState)
  })

  it('should handle clearCurrentProduct', () => {
    const state = {
      ...initialState,
      currentProduct: { id: 1, title: 'Test Product' },
    }
    const action = clearCurrentProduct()
    const result = productsReducer(state, action)
    expect(result.currentProduct).toBeNull()
  })

  it('should handle fetchProducts.pending', () => {
    const action = { type: fetchProducts.pending.type }
    const state = productsReducer(initialState, action)
    expect(state.loading).toBe(true)
    expect(state.error).toBeNull()
  })

  it('should handle fetchProducts.fulfilled', () => {
    const mockProducts = [
      { id: 1, title: 'Product 1' },
      { id: 2, title: 'Product 2' },
    ]
    const action = { type: fetchProducts.fulfilled.type, payload: mockProducts }
    const state = productsReducer(initialState, action)
    expect(state.loading).toBe(false)
    expect(state.items).toEqual(mockProducts)
  })

  it('should handle fetchProducts.rejected', () => {
    const errorMessage = 'Failed to fetch products'
    const action = {
      type: fetchProducts.rejected.type,
      error: { message: errorMessage },
    }
    const state = productsReducer(initialState, action)
    expect(state.loading).toBe(false)
    expect(state.error).toBe(errorMessage)
  })

  it('should handle fetchProductById.fulfilled', () => {
    const mockProduct = { id: 1, title: 'Test Product' }
    const action = {
      type: fetchProductById.fulfilled.type,
      payload: mockProduct,
    }
    const state = productsReducer(initialState, action)
    expect(state.loading).toBe(false)
    expect(state.currentProduct).toEqual(mockProduct)
  })

  it('should handle fetchCategories.fulfilled', () => {
    const mockCategories = ['electronics', 'jewelry', 'clothing']
    const action = {
      type: fetchCategories.fulfilled.type,
      payload: mockCategories,
    }
    const state = productsReducer(initialState, action)
    expect(state.categories).toEqual(mockCategories)
  })
})

describe('fetchProducts async thunk', () => {
  it('should fetch products successfully', async () => {
    const mockProducts = [
      { id: 1, title: 'Product 1' },
      { id: 2, title: 'Product 2' },
    ]
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockProducts,
    })

    const dispatch = vi.fn()
    const getState = vi.fn()

    await fetchProducts()(dispatch, getState, undefined)

    expect(global.fetch).toHaveBeenCalledWith(
      'https://fakestoreapi.com/products'
    )
  })

  it('should handle fetch error', async () => {
    global.fetch.mockRejectedValueOnce(new Error('Network error'))

    const dispatch = vi.fn()
    const getState = vi.fn()

    try {
      await fetchProducts()(dispatch, getState, undefined)
    } catch (error) {
      expect(error.message).toBe('Network error')
    }
  })
})

