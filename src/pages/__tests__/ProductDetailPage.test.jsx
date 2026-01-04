import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithProviders } from '../../test/utils'
import ProductDetailPage from '../ProductDetailPage'

// Mock useParams and useNavigate
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useParams: () => ({ id: '1' }),
    useNavigate: () => vi.fn(),
  }
})

// Mock fetch
global.fetch = vi.fn()

describe('ProductDetailPage', () => {
  const mockProduct = {
    id: 1,
    title: 'Test Product',
    price: 99.99,
    description: 'This is a test product description',
    image: 'https://example.com/image.jpg',
    category: 'electronics',
    rating: { rate: 4.5, count: 100 },
  }

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should display loading state initially', () => {
    global.fetch.mockImplementation(() => new Promise(() => {})) // Never resolves

    renderWithProviders(<ProductDetailPage />)
    expect(screen.getByText('Loading product...')).toBeInTheDocument()
  })

  it('should display product details after loading', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockProduct,
    })

    renderWithProviders(<ProductDetailPage />)

    await waitFor(() => {
      expect(screen.getByText('Test Product')).toBeInTheDocument()
      expect(screen.getByText('$99.99')).toBeInTheDocument()
      expect(screen.getByText('This is a test product description')).toBeInTheDocument()
      expect(screen.getByText('electronics')).toBeInTheDocument()
    })
  })

  it('should display error message on fetch failure', async () => {
    global.fetch.mockRejectedValueOnce(new Error('Network error'))

    renderWithProviders(<ProductDetailPage />)

    await waitFor(() => {
      expect(screen.getByText(/Error:/)).toBeInTheDocument()
    })
  })

  it('should toggle favorite when button is clicked', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockProduct,
    })

    const user = userEvent.setup()
    const { store } = renderWithProviders(<ProductDetailPage />)

    await waitFor(() => {
      expect(screen.getByText('Test Product')).toBeInTheDocument()
    })

    const favoriteButton = screen.getByText('Add to Favorites')
    await user.click(favoriteButton)

    await waitFor(() => {
      const state = store.getState()
      expect(state.favorites.items).toContain(1)
    })

    // Click again to remove
    const removeButton = screen.getByText('Remove from Favorites')
    await user.click(removeButton)

    await waitFor(() => {
      const state = store.getState()
      expect(state.favorites.items).not.toContain(1)
    })
  })
})

