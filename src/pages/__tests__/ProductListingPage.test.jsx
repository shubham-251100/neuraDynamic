import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { renderWithProviders } from '../../test/utils'
import ProductListingPage from '../ProductListingPage'

// Mock fetch
global.fetch = vi.fn()

describe('ProductListingPage', () => {
  const mockProducts = [
    {
      id: 1,
      title: 'Laptop',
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
  ]

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should display loading state initially', () => {
    global.fetch.mockImplementation(() => new Promise(() => {})) // Never resolves
    
    renderWithProviders(<ProductListingPage />)
    expect(screen.getByText('Loading products...')).toBeInTheDocument()
  })

  it('should display products after loading', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockProducts,
    })

    renderWithProviders(<ProductListingPage />)

    await waitFor(() => {
      expect(screen.getByText('Laptop')).toBeInTheDocument()
      expect(screen.getByText('T-Shirt')).toBeInTheDocument()
    })
  })

  it('should display error message on fetch failure', async () => {
    global.fetch.mockRejectedValueOnce(new Error('Network error'))

    renderWithProviders(<ProductListingPage />)

    await waitFor(() => {
      expect(screen.getByText(/Error:/)).toBeInTheDocument()
    })
  })

  it('should display no products message when filtered results are empty', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockProducts,
    })

    const preloadedState = {
      filters: {
        searchQuery: 'nonexistent',
        selectedCategory: '',
        sortBy: 'none',
      },
    }

    renderWithProviders(<ProductListingPage />, { preloadedState })

    await waitFor(() => {
      expect(
        screen.getByText(/No products found/)
      ).toBeInTheDocument()
    })
  })
})

