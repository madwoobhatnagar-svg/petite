'use client';

import { useStore } from '@/lib/store';
import { useState } from 'react';

export function ReviewForm({ productId }: { productId: string }) {
  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const addReview = useStore((state) => state.addReview);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !comment.trim()) {
      alert('Please fill in all fields');
      return;
    }

    addReview({
      id: `${productId}-${Date.now()}`,
      productId,
      author,
      rating,
      comment,
      date: new Date().toLocaleDateString(),
    });

    setAuthor('');
    setRating(5);
    setComment('');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <form onSubmit={handleSubmit} className="border rounded-lg p-6 bg-gray-50">
      <h3 className="text-lg font-semibold mb-4">Leave a Review</h3>
      {submitted && (
        <div className="mb-4 p-3 bg-green-100 text-green-800 rounded">
          Thank you! Your review has been posted.
        </div>
      )}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Name</label>
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className="w-full px-3 py-2 border rounded"
            placeholder="Your name"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Rating</label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                className={`text-2xl ${
                  star <= rating ? 'text-yellow-400' : 'text-gray-300'
                }`}
              >
                ★
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Comment</label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full px-3 py-2 border rounded"
            rows={4}
            placeholder="Share your thoughts about this product"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition-colors"
        >
          Submit Review
        </button>
      </div>
    </form>
  );
}
