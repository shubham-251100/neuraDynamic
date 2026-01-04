import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { fetchProductById, clearCurrentProduct } from '../store/slices/productsSlice'
import { addToFavorites, removeFromFavorites } from '../store/slices/favoritesSlice'
import { selectCurrentProduct, selectProductsLoading, selectProductsError, selectIsFavorite } from '../store/selectors'

function ProductDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const product = useAppSelector(selectCurrentProduct)
  const loading = useAppSelector(selectProductsLoading)
  const error = useAppSelector(selectProductsError)
  const isFavorite = useAppSelector(selectIsFavorite(parseInt(id)))

  useEffect(() => {
    if (id) {
      dispatch(fetchProductById(id))
    }
    return () => {
      dispatch(clearCurrentProduct())
    }
  }, [id, dispatch])

  const handleFavoriteToggle = () => {
    if (isFavorite) {
      dispatch(removeFromFavorites(product.id))
    } else {
      dispatch(addToFavorites(product.id))
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="text-xl text-gray-600">Loading product...</div>
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[400px]">
        <div className="text-xl text-red-600 mb-4">
          {error || 'Product not found'}
        </div>
        <button
          onClick={() => navigate('/')}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Back to Products
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <button
        onClick={() => navigate('/')}
        className="mb-4 text-blue-600 hover:text-blue-800 flex items-center gap-2"
      >
        ← Back to Products
      </button>
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="md:flex">
          <div className="md:w-1/2 bg-gray-100 p-8 flex items-center justify-center">
            <img
              src={product.image}
              alt={product.title}
              className="max-w-full max-h-96 object-contain"
            />
          </div>
          <div className="md:w-1/2 p-8">
            <h1 className="text-3xl font-bold mb-4">{product.title}</h1>
            <p className="text-gray-600 mb-4 capitalize">{product.category}</p>
            <div className="mb-4">
              <span className="text-4xl font-bold text-blue-600">
                ${product.price.toFixed(2)}
              </span>
            </div>
            <div className="mb-4 flex items-center">
              <span className="text-yellow-500 text-xl">★</span>
              <span className="ml-2 text-gray-600">
                {product.rating?.rate || 'N/A'} ({product.rating?.count || 0} reviews)
              </span>
            </div>
            <p className="text-gray-700 mb-6 leading-relaxed">{product.description}</p>
            <button
              onClick={handleFavoriteToggle}
              className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors ${
                isFavorite
                  ? 'bg-red-500 text-white hover:bg-red-600'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetailPage

