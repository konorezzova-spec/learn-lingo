import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Theme = "yellow" | "green" | "blue" | "red" | "orange";

interface ThemeStore {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

export const useThemeStore = create<ThemeStore>()(
  persist(
    set => ({
      theme: "yellow",
      setTheme: (theme: Theme) => {
        set({ theme });
      },
    }),
    {
      // Ключ у localStorage
      name: "Theme",
      // Зберігаємо лише властивість draft
      partialize: state => ({ theme: state.theme }),
    }
  )
);
