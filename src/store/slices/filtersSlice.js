import { createSlice } from '@reduxjs/toolkit'

const filtersSlice = createSlice({
  name: 'filters',
  initialState: {
    searchQuery: '',
    selectedCategory: '',
    sortBy: 'none', // 'none', 'price-asc', 'price-desc'
  },
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload
    },
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload
    },
    clearFilters: (state) => {
      state.searchQuery = ''
      state.selectedCategory = ''
      state.sortBy = 'none'
    },
  },
})

export const { setSearchQuery, setSelectedCategory, setSortBy, clearFilters } =
  filtersSlice.actions
export default filtersSlice.reducer

