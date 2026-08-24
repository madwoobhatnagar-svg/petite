'use client';

import { useStore } from '@/lib/store';
import Link from 'next/link';

export function Cart() {
  const items = useStore((state) => state.items);
  const removeFromCart = useStore((state) => state.removeFromCart);
  const updateQuantity = useStore((state) => state.updateQuantity);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (items.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600 mb-4">Your cart is empty</p>
        <Link href="/" className="text-blue-600 hover:underline">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div key={item.id} className="border rounded-lg p-4 flex justify-between items-center">
          <div>
            <h3 className="font-semibold">{item.name}</h3>
            <p className="text-gray-600">${item.price.toFixed(2)}</p>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="number"
              min="1"
              value={item.quantity}
              onChange={(e) =>
                updateQuantity(item.id, Math.max(1, parseInt(e.target.value) || 1))
              }
              className="w-16 px-2 py-1 border rounded"
            />
            <span className="w-20 text-right">${(item.price * item.quantity).toFixed(2)}</span>
            <button
              onClick={() => removeFromCart(item.id)}
              className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
            >
              Remove
            </button>
          </div>
        </div>
      ))}
      <div className="border-t pt-4">
        <div className="flex justify-between items-center text-lg font-bold">
          <span>Total:</span>
          <span className="text-green-600">${total.toFixed(2)}</span>
        </div>
        <button className="w-full mt-4 bg-green-600 text-white py-2 rounded hover:bg-green-700 transition-colors">
          Checkout
        </button>
      </div>
    </div>
  );
}
