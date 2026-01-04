import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { renderWithProviders } from '../../test/utils'
import FavoritesPage from '../FavoritesPage'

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

describe('FavoritesPage', () => {
  it('should display empty state when no favorites', () => {
    const preloadedState = {
      products: {
        items: mockProducts,
        currentProduct: null,
        categories: [],
        loading: false,
        error: null,
      },
      favorites: {
        items: [],
      },
    }

    renderWithProviders(<FavoritesPage />, { preloadedState })

    expect(screen.getByText('Favorites')).toBeInTheDocument()
    expect(screen.getByText(/No favorite products yet/)).toBeInTheDocument()
  })

  it('should display favorite products', () => {
    const preloadedState = {
      products: {
        items: mockProducts,
        currentProduct: null,
        categories: [],
        loading: false,
        error: null,
      },
      favorites: {
        items: [1, 2],
      },
    }

    renderWithProviders(<FavoritesPage />, { preloadedState })

    expect(screen.getByText('Favorites (2)')).toBeInTheDocument()
    expect(screen.getByText('Laptop')).toBeInTheDocument()
    expect(screen.getByText('T-Shirt')).toBeInTheDocument()
  })

  it('should only display favorited products', () => {
    const preloadedState = {
      products: {
        items: mockProducts,
        currentProduct: null,
        categories: [],
        loading: false,
        error: null,
      },
      favorites: {
        items: [1],
      },
    }

    renderWithProviders(<FavoritesPage />, { preloadedState })

    expect(screen.getByText('Laptop')).toBeInTheDocument()
    expect(screen.queryByText('T-Shirt')).not.toBeInTheDocument()
  })
})

