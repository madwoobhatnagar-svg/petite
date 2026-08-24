import { create } from 'zustand';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

interface CartStore {
  items: CartItem[];
  reviews: Review[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  addReview: (review: Review) => void;
  getProductReviews: (productId: string) => Review[];
}

export const useStore = create<CartStore>((set, get) => ({
  items: [],
  reviews: [],

  addToCart: (item: CartItem) => {
    const items = get().items;
    const existingItem = items.find((i) => i.id === item.id);

    if (existingItem) {
      set({
        items: items.map((i) =>
          i.id === item.id
            ? { ...i, quantity: i.quantity + item.quantity }
            : i
        ),
      });
    } else {
      set({ items: [...items, item] });
    }
  },

  removeFromCart: (id: string) => {
    set({ items: get().items.filter((item) => item.id !== id) });
  },

  updateQuantity: (id: string, quantity: number) => {
    if (quantity <= 0) {
      get().removeFromCart(id);
    } else {
      set({
        items: get().items.map((item) =>
          item.id === id ? { ...item, quantity } : item
        ),
      });
    }
  },

  clearCart: () => {
    set({ items: [] });
  },

  addReview: (review: Review) => {
    set({ reviews: [...get().reviews, review] });
  },

  getProductReviews: (productId: string) => {
    return get().reviews.filter((review) => review.productId === productId);
  },
}));
