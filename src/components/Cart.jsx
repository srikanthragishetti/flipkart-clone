import { ShoppingCart, Plus, Minus, Trash2 } from 'lucide-react';
import { useApp } from '../context/useApp';

export default function Cart() {
  const { 
    cart, 
    updateQuantity, 
    removeFromCart, 
    calculateTotal, 
    calculateDiscount,
    setCurrentPage 
  } = useApp();

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto p-4">
        <h1 className="text-3xl font-bold mb-6">Shopping Cart (0 items)</h1>
        <div className="text-center py-20">
          <ShoppingCart size={64} className="mx-auto text-gray-400 mb-4" />
          <p className="text-xl text-gray-600 mb-4">Your cart is empty</p>
          <button 
            onClick={() => setCurrentPage('home')} 
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Shopping Cart ({cart.length} items)</h1>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-4">
          {cart.map(item => (
            <div key={item.id} className="bg-white rounded-xl shadow-lg p-4 flex gap-4">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg flex items-center justify-center text-4xl">
                {item.image}
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg mb-2">{item.name}</h3>
                <p className="text-gray-600 text-sm mb-2">{item.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => updateQuantity(item.id, -1)} 
                      className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="font-semibold">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, 1)} 
                      className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-xl">
                      ₹{Math.round((item.price - (item.price * item.discount / 100)) * item.quantity)}
                    </p>
                    {item.discount > 0 && (
                      <p className="text-sm text-gray-500 line-through">₹{item.price * item.quantity}</p>
                    )}
                  </div>
                </div>
              </div>
              <button 
                onClick={() => removeFromCart(item.id)} 
                className="text-red-500 hover:text-red-700"
              >
                <Trash2 size={20} />
              </button>
            </div>
          ))}
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-6 h-fit">
          <h2 className="text-xl font-bold mb-4">Price Details</h2>
          <div className="space-y-3 border-b pb-4 mb-4">
            <div className="flex justify-between">
              <span>Price</span>
              <span>₹{calculateTotal()}</span>
            </div>
            <div className="flex justify-between text-green-600">
              <span>Discount</span>
              <span>-₹{Math.round(calculateDiscount())}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery</span>
              <span className="text-green-600">FREE</span>
            </div>
          </div>
          <div className="flex justify-between text-xl font-bold mb-6">
            <span>Total</span>
            <span>₹{Math.round(calculateTotal() - calculateDiscount())}</span>
          </div>
          <button 
            onClick={() => setCurrentPage('checkout')} 
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}