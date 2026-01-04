import { useAppSelector, useAppDispatch } from '../store/hooks'
import { selectFavorites, selectAllProducts } from '../store/selectors'
import { removeFromFavorites } from '../store/slices/favoritesSlice'
import ProductCard from '../components/ProductCard'

function FavoritesPage() {
  const dispatch = useAppDispatch()
  const favoriteIds = useAppSelector(selectFavorites)
  const allProducts = useAppSelector(selectAllProducts)
  
  const favoriteProducts = allProducts.filter((product) =>
    favoriteIds.includes(product.id)
  )

  if (favoriteProducts.length === 0) {
    return (
      <div>
        <h1 className="text-3xl font-bold mb-6">Favorites</h1>
        <div className="text-center py-12 text-gray-600">
          <p className="text-xl mb-4">No favorite products yet.</p>
          <p>Start adding products to your favorites!</p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        Favorites ({favoriteProducts.length})
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {favoriteProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}

export default FavoritesPage

