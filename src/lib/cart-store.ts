import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Book } from './data';

interface CartItem {
  book: Book;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  
  // Actions
  addItem: (book: Book, quantity?: number) => void;
  removeItem: (bookId: string) => void;
  updateQuantity: (bookId: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  setCartOpen: (open: boolean) => void;
  
  // Computed
  getTotalItems: () => number;
  getTotalPrice: (currency: string) => number;
  getItemCount: (bookId: string) => number;
}

const currencyRates = {
  USD: 1,
  IDR: 16800,
  EGP: 49.5
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (book, quantity = 1) => {
        set((state) => {
          const existingItem = state.items.find(item => item.book.id === book.id);
          
          if (existingItem) {
            return {
              items: state.items.map(item =>
                item.book.id === book.id
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              )
            };
          } else {
            return {
              items: [...state.items, { book, quantity }]
            };
          }
        });
      },

      removeItem: (bookId) => {
        set((state) => ({
          items: state.items.filter(item => item.book.id !== bookId)
        }));
      },

      updateQuantity: (bookId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(bookId);
          return;
        }
        
        set((state) => ({
          items: state.items.map(item =>
            item.book.id === bookId
              ? { ...item, quantity }
              : item
          )
        }));
      },

      clearCart: () => {
        set({ items: [] });
      },

      toggleCart: () => {
        set((state) => ({ isOpen: !state.isOpen }));
      },

      setCartOpen: (open) => {
        set({ isOpen: open });
      },

      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },

      getTotalPrice: (currency = 'USD') => {
        const rate = currencyRates[currency as keyof typeof currencyRates] || 1;
        return get().items.reduce((total, item) => {
          const price = item.book.isFlashSale && item.book.discount
            ? item.book.priceUSD * (1 - item.book.discount / 100)
            : item.book.priceUSD;
          return total + (price * rate * item.quantity);
        }, 0);
      },

      getItemCount: (bookId) => {
        const item = get().items.find(item => item.book.id === bookId);
        return item ? item.quantity : 0;
      },
    }),
    {
      name: 'cart-storage',
    }
  )
);