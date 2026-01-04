import { Link } from 'react-router-dom'
import { useAppSelector } from '../store/hooks'
import { selectFavorites } from '../store/selectors'

function Layout({ children }) {
  const favorites = useAppSelector(selectFavorites)

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Link to="/" className="text-2xl font-bold text-blue-600">
              Product Dashboard
            </Link>
            <Link
              to="/favorites"
              className="text-lg text-gray-700 hover:text-blue-600 flex items-center gap-2"
            >
              <span>Favorites</span>
              {favorites.length > 0 && (
                <span className="bg-blue-600 text-white rounded-full px-2 py-1 text-sm">
                  {favorites.length}
                </span>
              )}
            </Link>
          </div>
        </div>
      </nav>
      <main className="container mx-auto px-4 py-8">{children}</main>
    </div>
  )
}

export default Layout

