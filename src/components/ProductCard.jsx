import { Heart, Star } from 'lucide-react';
import { useApp } from '../context/useApp';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, wishlist } = useApp();

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden">
      <div className="relative">
        <div className="h-48 bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center text-6xl">
          {product.image}
        </div>
        {product.discount > 0 && (
          <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded-full text-sm font-bold">
            {product.discount}% OFF
          </div>
        )}
        <button
          onClick={() => toggleWishlist(product)}
          className="absolute top-2 right-2 bg-white rounded-full p-2 shadow-lg hover:scale-110 transition-transform"
        >
          <Heart 
            size={20} 
            fill={wishlist.find(item => item.id === product.id) ? '#ef4444' : 'none'} 
            className="text-red-500" 
          />
        </button>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-lg mb-2 truncate">{product.name}</h3>
        <p className="text-sm text-gray-600 mb-2 truncate">{product.description}</p>
        <div className="flex items-center gap-2 mb-2">
          <div className="flex items-center gap-1 bg-green-500 text-white px-2 py-1 rounded text-sm">
            <Star size={14} fill="currentColor" />
            <span>{product.rating}</span>
          </div>
          <span className="text-sm text-gray-500">({product.reviews})</span>
        </div>
        <div className="flex items-center justify-between mb-3">
          <div>
            <span className="text-2xl font-bold text-gray-800">
              ₹{Math.round(product.price - (product.price * product.discount / 100))}
            </span>
            {product.discount > 0 && (
              <span className="text-sm text-gray-500 line-through ml-2">₹{product.price}</span>
            )}
          </div>
        </div>
        <button
          onClick={() => addToCart(product)}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}