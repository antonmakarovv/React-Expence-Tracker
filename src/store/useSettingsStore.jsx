import { create } from "zustand";
import { devtools, persist, createJSONStorage } from "zustand/middleware";

const initialValue = {
  theme: "light",
  currency: "₽",
};

const settingsStore = (set) => ({
  ...initialValue,
  setCurrency: (value) =>
    set(
      () => ({
        currency: value,
      }),
      false,
      "setCurrency",
    ),
  setTheme: (theme) =>
    set(
      () => ({
        theme: theme,
      }),
      false,
      "setTheme",
    ),
});

const useSettingsStore = create(
  devtools(
    persist(settingsStore, {
      name: "settings",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        theme: state.theme,
        currency: state.currency,
      }),
    }),
  ),
);

export const useTheme = () => useSettingsStore((state) => state.theme);
export const useCurrency = () => useSettingsStore((state) => state.currency);
export const setCurrency = (value) =>
  useSettingsStore.getState().setCurrency(value);
export const setTheme = (theme) => useSettingsStore.getState().setTheme(theme);
