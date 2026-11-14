import { create } from "zustand";
import { devtools, persist, createJSONStorage } from "zustand/middleware";

const initialValue = {
  transactions: [],
};

const budgetStore = (set) => ({
  ...initialValue,
  addTransaction: (id, type, amount, date, description) =>
    set(
      (state) => ({
        transactions: [
          ...state.transactions,
          { id, type, amount, date, description },
        ],
      }),
      false,
      "addTransaction",
    ),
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

export const useTransactions = () =>
  useBudgetStore((state) => state.transactions);
export const addTransaction = (id, type, amount, date, description) =>
  useBudgetStore.getState().addTransaction(id, type, amount, date, description);
