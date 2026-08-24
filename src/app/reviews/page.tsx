'use client';

import { ReviewForm } from '@/components/ReviewForm';
import { useStore } from '@/lib/store';
import { useState } from 'react';

const PRODUCTS = [
  { id: '1', name: 'Elegant Dress' },
  { id: '2', name: 'Silk Scarf' },
  { id: '3', name: 'Designer Handbag' },
  { id: '4', name: 'Classic Blazer' },
];

export default function ReviewsPage() {
  const [selectedProductId, setSelectedProductId] = useState(PRODUCTS[0].id);
  const reviews = useStore((state) => state.getProductReviews(selectedProductId));

  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold mb-8">Product Reviews</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Product Selection */}
        <div className="lg:col-span-1">
          <div className="border rounded-lg p-4">
            <h2 className="text-lg font-semibold mb-4">Select a Product</h2>
            <div className="space-y-2">
              {PRODUCTS.map((product) => (
                <button
                  key={product.id}
                  onClick={() => setSelectedProductId(product.id)}
                  className={`w-full text-left px-4 py-2 rounded transition-colors ${
                    selectedProductId === product.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 hover:bg-gray-200'
                  }`}
                >
                  {product.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Review Form and Display */}
        <div className="lg:col-span-2 space-y-8">
          <ReviewForm productId={selectedProductId} />

          {/* Reviews List */}
          <div>
            <h2 className="text-lg font-semibold mb-4">
              Reviews ({reviews.length})
            </h2>
            {reviews.length === 0 ? (
              <p className="text-gray-600">No reviews yet. Be the first to review!</p>
            ) : (
              <div className="space-y-4">
                {reviews.map((review) => (
                  <div key={review.id} className="border rounded-lg p-4 bg-white">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold">{review.author}</h3>
                      <span className="text-sm text-gray-600">{review.date}</span>
                    </div>
                    <div className="mb-2">
                      <span className="text-yellow-400">
                        {'★'.repeat(review.rating)}
                        {'☆'.repeat(5 - review.rating)}
                      </span>
                    </div>
                    <p className="text-gray-700">{review.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
