import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, Product } from '../types';

interface CartItem {
  id: string;
  product_id: string;
  size: string;
  quantity: number;
  product?: Product;
}

interface AppState {
  user: User | null;
  isAuthenticated: boolean;
  cart: CartItem[];
  wishlist: string[];

  setUser: (user: User | null) => void;
  logout: () => void;
  addToCart: (product: Product, size: string, quantity?: number) => void;
  removeFromCart: (productId: string, size: string) => void;
  updateCartQuantity: (productId: string, size: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartCount: () => number;
  addToWishlist: (productId: string) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      cart: [],
      wishlist: [],

      setUser: (user) => set({ user, isAuthenticated: !!user }),
      logout: () => set({ user: null, isAuthenticated: false, cart: [] }),

      addToCart: (product, size, quantity = 1) => {
        set((state) => {
          const existing = state.cart.find(
            (item) => item.product_id === product.id && item.size === size
          );
          if (existing) {
            return {
              cart: state.cart.map((item) =>
                item.product_id === product.id && item.size === size
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              ),
            };
          }
          return {
            cart: [
              ...state.cart,
              {
                id: `${product.id}-${size}`,
                product_id: product.id,
                size,
                quantity,
                product,
              },
            ],
          };
        });
      },

      removeFromCart: (productId, size) => {
        set((state) => ({
          cart: state.cart.filter(
            (item) => !(item.product_id === productId && item.size === size)
          ),
        }));
      },

      updateCartQuantity: (productId, size, quantity) => {
        set((state) => ({
          cart: state.cart.map((item) =>
            item.product_id === productId && item.size === size
              ? { ...item, quantity }
              : item
          ),
        }));
      },

      clearCart: () => set({ cart: [] }),

      getCartTotal: () => {
        return get().cart.reduce((total, item) => {
          const price = item.product?.price || 0;
          return total + price * item.quantity;
        }, 0);
      },

      getCartCount: () => {
        return get().cart.reduce((count, item) => count + item.quantity, 0);
      },

      addToWishlist: (productId) => {
        set((state) => ({
          wishlist: state.wishlist.includes(productId)
            ? state.wishlist
            : [...state.wishlist, productId],
        }));
      },

      removeFromWishlist: (productId) => {
        set((state) => ({
          wishlist: state.wishlist.filter((id) => id !== productId),
        }));
      },

      isInWishlist: (productId) => get().wishlist.includes(productId),
    }),
    {
      name: 'kithub-storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        cart: state.cart,
        wishlist: state.wishlist,
      }),
    }
  )
);
