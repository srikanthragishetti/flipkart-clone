import { Package } from 'lucide-react';
import { useApp } from '../context/useApp';

export default function Orders() {
  const { orders } = useApp();

  if (orders.length === 0) {
    return (
      <div className="max-w-7xl mx-auto p-4">
        <h1 className="text-3xl font-bold mb-6">My Orders</h1>
        <div className="text-center py-20">
          <Package size={64} className="mx-auto text-gray-400 mb-4" />
          <p className="text-xl text-gray-600">No orders yet</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">My Orders</h1>
      <div className="space-y-4">
        {orders.map(order => (
          <div key={order.id} className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex justify-between mb-4">
              <div>
                <h3 className="font-bold text-lg">Order #{order.id}</h3>
                <p className="text-gray-600">{order.date}</p>
              </div>
              <div className="text-right">
                <p className="text-green-600 font-semibold">{order.status}</p>
                <p className="font-bold text-xl">₹{order.total}</p>
              </div>
            </div>
            <div className="space-y-2">
              {order.items.map(item => (
                <div key={item.id} className="flex items-center gap-4 border-t pt-2">
                  <div className="text-2xl">{item.image}</div>
                  <div className="flex-1">
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}