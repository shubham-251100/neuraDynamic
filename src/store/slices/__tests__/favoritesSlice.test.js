import { describe, it, expect } from 'vitest'
import favoritesReducer, {
  addToFavorites,
  removeFromFavorites,
  clearFavorites,
} from '../favoritesSlice'

describe('favoritesSlice', () => {
  const initialState = {
    items: [],
  }

  it('should return the initial state', () => {
    expect(favoritesReducer(undefined, { type: 'unknown' })).toEqual(initialState)
  })

  it('should handle addToFavorites', () => {
    const action = addToFavorites(1)
    const state = favoritesReducer(initialState, action)
    expect(state.items).toContain(1)
  })

  it('should not add duplicate favorites', () => {
    const stateWithFavorite = { items: [1] }
    const action = addToFavorites(1)
    const state = favoritesReducer(stateWithFavorite, action)
    expect(state.items).toEqual([1])
    expect(state.items.length).toBe(1)
  })

  it('should handle removeFromFavorites', () => {
    const stateWithFavorites = { items: [1, 2, 3] }
    const action = removeFromFavorites(2)
    const state = favoritesReducer(stateWithFavorites, action)
    expect(state.items).not.toContain(2)
    expect(state.items).toEqual([1, 3])
  })

  it('should handle clearFavorites', () => {
    const stateWithFavorites = { items: [1, 2, 3] }
    const action = clearFavorites()
    const state = favoritesReducer(stateWithFavorites, action)
    expect(state.items).toEqual([])
  })
})

