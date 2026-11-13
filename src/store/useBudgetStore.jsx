import { create } from "zustand";
import { devtools, persist, createJSONStorage } from "zustand/middleware";

const initialValue = {
  transactions: [],
};

const budgetStore = (set) => ({
  ...initialValue,
  addTransaction: (type, amount, date, description) =>
    set((state) => ({
      transactions: [
        ...state.transactions,
        { type, amount, date, description },
      ],
    })),
});

const useBudgetStore = create(
  devtools(
    persist(budgetStore, {
      name: "transactions",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ transactions: state.transactions }),
    }),
  ),
);

export const useTransitions = () =>
  useBudgetStore((state) => state.transactions);
export const addTransaction = (type, amount, date, description) =>
  useBudgetStore.getState().addTransaction(type, amount, date, description);
