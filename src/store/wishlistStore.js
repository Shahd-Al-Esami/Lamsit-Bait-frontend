
import { create } from "zustand";
import { persist } from "zustand/middleware";

const useWishlistStore = create(
  persist(
    (set, get) => ({
      items: [],

      toggleWishlist: (product) => {
        const exists = get().items.some(
          (item) => item.id === product.id
        );

        set((state) => ({
          items: exists
            ? state.items.filter(
                (item) => item.id !== product.id
              )
            : [...state.items, product],
        }));
      },

      isFavorite: (productId) =>
        get().items.some(
          (item) => item.id === productId
        ),

      removeFromWishlist: (productId) =>
        set((state) => ({
          items: state.items.filter(
            (item) => item.id !== productId
          ),
        })),

      clearWishlist: () => set({ items: [] }),
    }),
    {
      name: "lamsat-bait-wishlist",
    }
  )
);

export default useWishlistStore;
