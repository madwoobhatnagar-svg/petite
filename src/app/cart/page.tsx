'use client';

import { Cart } from '@/components/Cart';

export default function CartPage() {
  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
      <Cart />
    </div>
  );
}
