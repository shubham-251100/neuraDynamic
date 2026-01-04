import { useState, useEffect } from 'react'
import { useAppDispatch } from '../store/hooks'
import { setSearchQuery } from '../store/slices/filtersSlice'

function SearchBar() {
  const dispatch = useAppDispatch()
  const [localQuery, setLocalQuery] = useState('')

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(setSearchQuery(localQuery))
    }, 300)

    return () => clearTimeout(timer)
  }, [localQuery, dispatch])

  return (
    <div className="mb-6">
      <input
        type="text"
        placeholder="Search products by title..."
        value={localQuery}
        onChange={(e) => setLocalQuery(e.target.value)}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        aria-label="Search products"
      />
    </div>
  )
}

export default SearchBar

