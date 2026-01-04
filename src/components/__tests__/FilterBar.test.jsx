import { describe, it, expect, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithProviders } from '../../test/utils'
import FilterBar from '../FilterBar'

// Mock fetch
global.fetch = vi.fn()

describe('FilterBar', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    global.fetch.mockResolvedValue({
      ok: true,
      json: async () => ['electronics', "men's clothing", "women's clothing"],
    })
  })

  it('should render category and sort filters', async () => {
    renderWithProviders(<FilterBar />)
    
    await waitFor(() => {
      expect(screen.getByLabelText('Filter by category')).toBeInTheDocument()
      expect(screen.getByLabelText('Sort by price')).toBeInTheDocument()
    })
  })

  it('should update selected category', async () => {
    const user = userEvent.setup()
    const { store } = renderWithProviders(<FilterBar />)
    
    await waitFor(() => {
      const categorySelect = screen.getByLabelText('Filter by category')
      expect(categorySelect).toBeInTheDocument()
    })
    
    const categorySelect = screen.getByLabelText('Filter by category')
    await user.selectOptions(categorySelect, 'electronics')
    
    expect(store.getState().filters.selectedCategory).toBe('electronics')
  })

  it('should update sort option', async () => {
    const user = userEvent.setup()
    const { store } = renderWithProviders(<FilterBar />)
    
    await waitFor(() => {
      const sortSelect = screen.getByLabelText('Sort by price')
      expect(sortSelect).toBeInTheDocument()
    })
    
    const sortSelect = screen.getByLabelText('Sort by price')
    await user.selectOptions(sortSelect, 'price-asc')
    
    expect(store.getState().filters.sortBy).toBe('price-asc')
  })

  it('should clear filters when clear button is clicked', async () => {
    const user = userEvent.setup()
    const preloadedState = {
      filters: {
        searchQuery: 'test',
        selectedCategory: 'electronics',
        sortBy: 'price-asc',
      },
    }
    const { store } = renderWithProviders(<FilterBar />, { preloadedState })
    
    await waitFor(() => {
      const clearButton = screen.getByLabelText('Clear filters')
      expect(clearButton).toBeInTheDocument()
    })
    
    const clearButton = screen.getByLabelText('Clear filters')
    await user.click(clearButton)
    
    const state = store.getState().filters
    expect(state.selectedCategory).toBe('')
    expect(state.sortBy).toBe('none')
  })
})

