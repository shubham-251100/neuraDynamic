import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithProviders } from '../../test/utils'
import ProductCard from '../ProductCard'

const mockProduct = {
  id: 1,
  title: 'Test Product',
  price: 99.99,
  image: 'https://example.com/image.jpg',
  category: 'electronics',
  rating: { rate: 4.5, count: 100 },
}

describe('ProductCard', () => {
  it('should render product information', () => {
    renderWithProviders(<ProductCard product={mockProduct} />)
    
    expect(screen.getByText('Test Product')).toBeInTheDocument()
    expect(screen.getByText('$99.99')).toBeInTheDocument()
    expect(screen.getByText('electronics')).toBeInTheDocument()
    expect(screen.getByText('4.5 (100)')).toBeInTheDocument()
  })

  it('should have a link to product detail page', () => {
    renderWithProviders(<ProductCard product={mockProduct} />)
    
    const link = screen.getByRole('link')
    expect(link).toHaveAttribute('href', '/product/1')
  })

  it('should toggle favorite when heart button is clicked', async () => {
    const user = userEvent.setup()
    const { store } = renderWithProviders(<ProductCard product={mockProduct} />)
    
    const favoriteButton = screen.getByLabelText('Add to favorites')
    await user.click(favoriteButton)
    
    const state = store.getState()
    expect(state.favorites.items).toContain(1)
    
    await user.click(favoriteButton)
    const updatedState = store.getState()
    expect(updatedState.favorites.items).not.toContain(1)
  })

  it('should show filled heart when product is favorited', () => {
    const preloadedState = {
      favorites: {
        items: [1],
      },
    }
    renderWithProviders(<ProductCard product={mockProduct} />, {
      preloadedState,
    })
    
    const favoriteButton = screen.getByLabelText('Remove from favorites')
    expect(favoriteButton).toBeInTheDocument()
  })
})

