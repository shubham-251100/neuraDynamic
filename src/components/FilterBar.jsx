import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { setSelectedCategory, setSortBy, clearFilters } from '../store/slices/filtersSlice'
import { fetchCategories } from '../store/slices/productsSlice'
import { selectCategories } from '../store/selectors'

function FilterBar() {
  const dispatch = useAppDispatch()
  const categories = useAppSelector(selectCategories)
  const selectedCategory = useAppSelector((state) => state.filters.selectedCategory)
  const sortBy = useAppSelector((state) => state.filters.sortBy)

  useEffect(() => {
    dispatch(fetchCategories())
  }, [dispatch])

  return (
    <div className="mb-6 flex flex-wrap gap-4 items-center">
      <div className="flex-1 min-w-[200px]">
        <label htmlFor="category-filter" className="block text-sm font-medium text-gray-700 mb-1">
          Category
        </label>
        <select
          id="category-filter"
          value={selectedCategory}
          onChange={(e) => dispatch(setSelectedCategory(e.target.value))}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          aria-label="Filter by category"
        >
          <option value="">All Categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </option>
          ))}
        </select>
      </div>
      <div className="flex-1 min-w-[200px]">
        <label htmlFor="sort-filter" className="block text-sm font-medium text-gray-700 mb-1">
          Sort By Price
        </label>
        <select
          id="sort-filter"
          value={sortBy}
          onChange={(e) => dispatch(setSortBy(e.target.value))}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          aria-label="Sort by price"
        >
          <option value="none">None</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>
      <div className="flex items-end">
        <button
          onClick={() => dispatch(clearFilters())}
          className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
          aria-label="Clear filters"
        >
          Clear Filters
        </button>
      </div>
    </div>
  )
}

export default FilterBar

