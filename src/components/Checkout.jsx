import { useState } from 'react';
import { useApp } from '../context/useApp';

export default function Checkout() {
  const [checkoutStep, setCheckoutStep] = useState(1);
  const { cart, calculateTotal, calculateDiscount, setCart, orders, setOrders, setCurrentPage } = useApp();

  const handleCheckout = () => {
    if (checkoutStep === 3) {
      const order = {
        id: Date.now(),
        items: cart,
        total: calculateTotal() - calculateDiscount(),
        date: new Date().toLocaleDateString(),
        status: 'Processing'
      };
      setOrders([...orders, order]);
      setCart([]);
      setCheckoutStep(1);
      setCurrentPage('orders');
      alert('Order placed successfully!');
    } else {
      setCheckoutStep(checkoutStep + 1);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="flex items-center justify-center mb-8">
        {[1, 2, 3].map(step => (
          <div key={step} className="flex items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
              checkoutStep >= step ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-600'
            }`}>
              {step}
            </div>
            {step < 3 && (
              <div className={`w-20 h-1 ${checkoutStep > step ? 'bg-blue-600' : 'bg-gray-300'}`} />
            )}
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        {checkoutStep === 1 && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Shipping Address</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <input type="text" placeholder="Full Name" className="w-full px-4 py-3 border-2 rounded-lg focus:border-blue-600 focus:outline-none" />
              <input type="tel" placeholder="Phone" className="w-full px-4 py-3 border-2 rounded-lg focus:border-blue-600 focus:outline-none" />
              <input type="text" placeholder="Address" className="md:col-span-2 w-full px-4 py-3 border-2 rounded-lg focus:border-blue-600 focus:outline-none" />
              <input type="text" placeholder="City" className="w-full px-4 py-3 border-2 rounded-lg focus:border-blue-600 focus:outline-none" />
              <input type="text" placeholder="Zip Code" className="w-full px-4 py-3 border-2 rounded-lg focus:border-blue-600 focus:outline-none" />
            </div>
          </div>
        )}

        {checkoutStep === 2 && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
            {cart.map(item => (
              <div key={item.id} className="flex items-center gap-4 mb-4 pb-4 border-b">
                <div className="text-3xl">{item.image}</div>
                <div className="flex-1">
                  <h3 className="font-bold">{item.name}</h3>
                  <p className="text-gray-600">Qty: {item.quantity}</p>
                </div>
                <p className="font-bold">₹{Math.round((item.price - (item.price * item.discount / 100)) * item.quantity)}</p>
              </div>
            ))}
            <div className="text-xl font-bold mt-4">Total: ₹{Math.round(calculateTotal() - calculateDiscount())}</div>
          </div>
        )}

        {checkoutStep === 3 && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Payment Details</h2>
            <div className="space-y-4">
              <input type="text" placeholder="Card Number" className="w-full px-4 py-3 border-2 rounded-lg focus:border-blue-600 focus:outline-none" />
              <input type="text" placeholder="Cardholder Name" className="w-full px-4 py-3 border-2 rounded-lg focus:border-blue-600 focus:outline-none" />
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="MM/YY" className="w-full px-4 py-3 border-2 rounded-lg focus:border-blue-600 focus:outline-none" />
                <input type="text" placeholder="CVV" className="w-full px-4 py-3 border-2 rounded-lg focus:border-blue-600 focus:outline-none" />
              </div>
            </div>
          </div>
        )}

        <div className="flex gap-4 mt-6">
          {checkoutStep > 1 && (
            <button 
              onClick={() => setCheckoutStep(checkoutStep - 1)} 
              className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-all"
            >
              Back
            </button>
          )}
          <button 
            onClick={handleCheckout} 
            className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all"
          >
            {checkoutStep === 3 ? 'Place Order' : 'Continue'}
          </button>
        </div>
      </div>
    </div>
  );
}