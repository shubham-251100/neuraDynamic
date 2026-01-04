import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithProviders } from '../../test/utils'
import SearchBar from '../SearchBar'

describe('SearchBar', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('should render search input', () => {
    renderWithProviders(<SearchBar />)
    
    const input = screen.getByLabelText('Search products')
    expect(input).toBeInTheDocument()
    expect(input).toHaveAttribute('placeholder', 'Search products by title...')
  })

  it('should debounce search query', async () => {
    const user = userEvent.setup({ delay: null })
    const { store } = renderWithProviders(<SearchBar />)
    
    const input = screen.getByLabelText('Search products')
    await user.type(input, 'laptop')
    
    // Before debounce timeout
    expect(store.getState().filters.searchQuery).toBe('')
    
    // Fast-forward time
    vi.advanceTimersByTime(300)
    
    await waitFor(() => {
      expect(store.getState().filters.searchQuery).toBe('laptop')
    })
  })
})

