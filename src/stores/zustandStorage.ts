import { create } from 'zustand';

interface AppState {
  // State
  cart: any[];
  // Actions
  addToCart: (value: any) => void;
  deleteItemsFromCart: () => void;
  quantityIncrease: (id: any) => void;
  quantityDecrease: (id: any) => void;
}

export const useAppStore = create<AppState>(set => ({
  // Initial state
  cart: [],
  // Actions
  addToCart: value =>
    set(state => {
      // find the value and call
      const isValuePresent = state.cart.find(item => item.id === value.id);
      if (isValuePresent) {
        state.quantityIncrease(isValuePresent.id);
      } else {
        return { cart: [...state.cart, value] };
      }
    }),
  deleteItemsFromCart: () => set(state => (state = state)),
  quantityIncrease: id =>
    set(state => {
      return {
        cart: state.cart.map(item => {
          if (item.id === id) {
            item.quantity += 1;
          }
          return item;
        }),
      };
    }),
  quantityDecrease: id =>
    set(state => {
      return {
        cart: state.cart.map(item => {
          if (item.id === id) {
            item.quantity -= 1;
          }
          return item;
        }),
      };
    }),
}));
