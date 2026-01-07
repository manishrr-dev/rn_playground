import { create } from 'zustand';

interface AppState {
  // State
  count: number;

  // Actions
  increment: () => void;
  decrement: () => void;
}

export const useAppStore = create<AppState>(set => ({
  // Initial state
  count: 0,
  // Actions
  increment: () => set(state => ({ count: state.count + 1 })),
  decrement: () => set(state => ({ count: state.count - 1 })),
}));
