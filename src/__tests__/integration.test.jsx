import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithProviders } from '../test/utils'
import ProductListingPage from '../pages/ProductListingPage'
import FavoritesPage from '../pages/FavoritesPage'

// Mock fetch
global.fetch = vi.fn()

describe('Integration Tests', () => {
  const mockProducts = [
    {
      id: 1,
      title: 'Laptop Computer',
      price: 999.99,
      category: 'electronics',
      image: 'https://example.com/laptop.jpg',
      rating: { rate: 4.5, count: 100 },
    },
    {
      id: 2,
      title: 'T-Shirt',
      price: 19.99,
      category: "men's clothing",
      image: 'https://example.com/tshirt.jpg',
      rating: { rate: 4.0, count: 50 },
    },
    {
      id: 3,
      title: 'Smartphone',
      price: 599.99,
      category: 'electronics',
      image: 'https://example.com/phone.jpg',
      rating: { rate: 4.8, count: 200 },
    },
  ]

  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('Search functionality', () => {
    it('should filter products by search query', async () => {
      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockProducts,
      })

      const user = userEvent.setup({ delay: null })
      renderWithProviders(<ProductListingPage />)

      await waitFor(() => {
        expect(screen.getByText('Laptop Computer')).toBeInTheDocument()
      })

      const searchInput = screen.getByLabelText('Search products')
      await user.type(searchInput, 'laptop')

      // Wait for debounce
      await waitFor(
        () => {
          expect(screen.getByText('Laptop Computer')).toBeInTheDocument()
          expect(screen.queryByText('T-Shirt')).not.toBeInTheDocument()
          expect(screen.queryByText('Smartphone')).not.toBeInTheDocument()
        },
        { timeout: 500 }
      )
    })
  })

  describe('Filter functionality', () => {
    it('should filter products by category', async () => {
      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockProducts,
      })

      const user = userEvent.setup()
      renderWithProviders(<ProductListingPage />)

      await waitFor(() => {
        expect(screen.getByText('Laptop Computer')).toBeInTheDocument()
      })

      const categorySelect = screen.getByLabelText('Filter by category')
      await user.selectOptions(categorySelect, 'electronics')

      await waitFor(() => {
        expect(screen.getByText('Laptop Computer')).toBeInTheDocument()
        expect(screen.getByText('Smartphone')).toBeInTheDocument()
        expect(screen.queryByText('T-Shirt')).not.toBeInTheDocument()
      })
    })

    it('should sort products by price', async () => {
      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockProducts,
      })

      const user = userEvent.setup()
      renderWithProviders(<ProductListingPage />)

      await waitFor(() => {
        expect(screen.getByText('Laptop Computer')).toBeInTheDocument()
      })

      const sortSelect = screen.getByLabelText('Sort by price')
      await user.selectOptions(sortSelect, 'price-asc')

      await waitFor(() => {
        const productCards = screen.getAllByText(/\$\d+\.\d{2}/)
        // Check that prices are in ascending order
        const prices = productCards.map((card) => {
          const text = card.textContent
          return parseFloat(text.replace('$', ''))
        })
        expect(prices[0]).toBeLessThanOrEqual(prices[1])
      })
    })
  })

  describe('Favorites functionality', () => {
    it('should add and remove products from favorites', async () => {
      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockProducts,
      })

      const user = userEvent.setup()
      const { store } = renderWithProviders(<ProductListingPage />)

      await waitFor(() => {
        expect(screen.getByText('Laptop Computer')).toBeInTheDocument()
      })

      // Find and click favorite button for first product
      const favoriteButtons = screen.getAllByLabelText(/Add to favorites|Remove from favorites/)
      await user.click(favoriteButtons[0])

      // Check that product is in favorites
      await waitFor(() => {
        const state = store.getState()
        expect(state.favorites.items.length).toBeGreaterThan(0)
      })

      // Navigate to favorites page
      const favoritesLink = screen.getByText('Favorites')
      await user.click(favoritesLink)

      await waitFor(() => {
        expect(screen.getByText('Favorites')).toBeInTheDocument()
      })

      // Remove from favorites
      const removeButton = screen.getByLabelText(/Remove from favorites/)
      await user.click(removeButton)

      await waitFor(() => {
        const state = store.getState()
        expect(state.favorites.items.length).toBe(0)
      })
    })
  })

  describe('Combined filters', () => {
    it('should apply search, category filter, and sort together', async () => {
      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockProducts,
      })

      const user = userEvent.setup({ delay: null })
      renderWithProviders(<ProductListingPage />)

      await waitFor(() => {
        expect(screen.getByText('Laptop Computer')).toBeInTheDocument()
      })

      // Apply category filter
      const categorySelect = screen.getByLabelText('Filter by category')
      await user.selectOptions(categorySelect, 'electronics')

      // Apply search
      const searchInput = screen.getByLabelText('Search products')
      await user.type(searchInput, 'laptop')

      // Apply sort
      const sortSelect = screen.getByLabelText('Sort by price')
      await user.selectOptions(sortSelect, 'price-desc')

      await waitFor(
        () => {
          // Should only show laptop (matches search and category)
          expect(screen.getByText('Laptop Computer')).toBeInTheDocument()
          expect(screen.queryByText('Smartphone')).not.toBeInTheDocument()
          expect(screen.queryByText('T-Shirt')).not.toBeInTheDocument()
        },
        { timeout: 500 }
      )
    })
  })
})

