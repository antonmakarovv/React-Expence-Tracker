import { create } from "zustand";
import { devtools, persist, createJSONStorage } from "zustand/middleware";

const initialValue = {
  transactions: [],
  editingId: null,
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
  editTransaction: (id, type, amount, date, description) => {
    set((state) => ({
      transactions: state.transactions.map((transaction) => 
        transaction.id === id ?
          {...transaction,  type, amount, date, description}
          : transaction
      ),
    }), false, 'editTransaction');
  },
  setEditingId: (id) => {
    set(
      () => ({
        editingId: id,
      }),
      false,
      "setEditingTask",
    );
  },
  resetEditingId: () => {
    set(() => ({editingId: null}), false, 'resetEditingId')
  }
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
export const editTransaction = (id, type, amount, date, description) =>
  useBudgetStore
    .getState()
    .editTransaction(id, type, amount, date, description);
export const setEditingId = (id) => useBudgetStore.getState().setEditingId(id);
export const useEditingId = () => useBudgetStore((state) => state.editingId);
export const resetEditingId = () => useBudgetStore.getState().resetEditingId()