import { createSlice } from '@reduxjs/toolkit'

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: {
    items: [], // Array of product IDs
  },
  reducers: {
    addToFavorites: (state, action) => {
      const productId = action.payload
      if (!state.items.includes(productId)) {
        state.items.push(productId)
      }
    },
    removeFromFavorites: (state, action) => {
      const productId = action.payload
      state.items = state.items.filter((id) => id !== productId)
    },
    clearFavorites: (state) => {
      state.items = []
    },
  },
})

export const { addToFavorites, removeFromFavorites, clearFavorites } =
  favoritesSlice.actions
export default favoritesSlice.reducer

