import { Heart, Trash2 } from 'lucide-react';
import { useApp } from '../context/useApp';

export default function Wishlist() {
  const { wishlist, addToCart, toggleWishlist } = useApp();

  if (wishlist.length === 0) {
    return (
      <div className="max-w-7xl mx-auto p-4">
        <h1 className="text-3xl font-bold mb-6">My Wishlist (0 items)</h1>
        <div className="text-center py-20">
          <Heart size={64} className="mx-auto text-gray-400 mb-4" />
          <p className="text-xl text-gray-600">Your wishlist is empty</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">My Wishlist ({wishlist.length} items)</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {wishlist.map(product => (
          <div key={product.id} className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="h-48 bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center text-6xl">
              {product.image}
            </div>
            <div className="p-4">
              <h3 className="font-bold text-lg mb-2">{product.name}</h3>
              <p className="text-2xl font-bold mb-4">
                ₹{Math.round(product.price - (product.price * product.discount / 100))}
              </p>
              <div className="flex gap-2">
                <button 
                  onClick={() => addToCart(product)} 
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition-all"
                >
                  Add to Cart
                </button>
                <button 
                  onClick={() => toggleWishlist(product)} 
                  className="px-3 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-all"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}