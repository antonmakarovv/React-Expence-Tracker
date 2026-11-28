import { create } from "zustand";
import { devtools, persist, createJSONStorage } from "zustand/middleware";

const initialValue = {
  transactions: [],
  editingId: null,
  nextId: 0,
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
        nextId: state.nextId + 1,
      }),
      false,
      "addTransaction",
    ),
  editTransaction: (id, type, amount, date, description) => {
    set(
      (state) => ({
        transactions: state.transactions.map((transaction) =>
          transaction.id === id
            ? { ...transaction, type, amount, date, description }
            : transaction,
        ),
      }),
      false,
      "editTransaction",
    );
  },
  deleteTransaction: (id) => {
    set((state) => ({
      transactions: state.transactions.filter((transaction) => transaction.id !== id)
    }), false, 'deleteTransaction');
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
    set(() => ({ editingId: null }), false, "resetEditingId");
  },
});

const useBudgetStore = create(
  devtools(
    persist(budgetStore, {
      name: "transactions",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        transactions: state.transactions,
        nextId: state.nextId,
      }),
    }),
  ),
);

export const useTransactions = () => useBudgetStore((state) => state.transactions);
export const useEditingId = () => useBudgetStore((state) => state.editingId);
export const useNextId = () => useBudgetStore((state) => state.nextId)
export const setEditingId = (id) => useBudgetStore.getState().setEditingId(id);
export const resetEditingId = () => useBudgetStore.getState().resetEditingId();
export const addTransaction = (id, type, amount, date, description) =>
  useBudgetStore.getState().addTransaction(id, type, amount, date, description);
export const editTransaction = (id, type, amount, date, description) =>
  useBudgetStore.getState().editTransaction(id, type, amount, date, description);
export const deleteTransaction = (id) =>
  useBudgetStore.getState().deleteTransaction(id)
