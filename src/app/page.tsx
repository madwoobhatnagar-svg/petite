'use client';

import { ProductCard } from '@/components/ProductCard';

const SAMPLE_PRODUCTS = [
  {
    id: '1',
    name: 'Elegant Dress',
    price: 89.99,
    description: 'A timeless piece perfect for any occasion',
  },
  {
    id: '2',
    name: 'Silk Scarf',
    price: 49.99,
    description: 'Luxurious silk scarf in multiple colors',
  },
  {
    id: '3',
    name: 'Designer Handbag',
    price: 199.99,
    description: 'Premium leather handbag with elegant design',
  },
  {
    id: '4',
    name: 'Classic Blazer',
    price: 129.99,
    description: 'Professional blazer suitable for work or casual wear',
  },
];

export default function Home() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-8 mt-8">Welcome to Petite</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {SAMPLE_PRODUCTS.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
