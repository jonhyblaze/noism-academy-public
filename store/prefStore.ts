import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"

interface PrefStore {
  language: string
  theme: string
  meta: any
  setLanguage: (lang: string) => void
  setTheme: (newTheme: string) => void
  setMeta: (newMeta: any) => void

  rehydrateLanguage: () => void
}

export const usePrefStore = create<PrefStore>()(
  persist(
    (set, get) => ({
      language: "en", // Default fallback
      theme: "light", // Default theme
      meta: {
        name: "noism-academy-storage",
        testing: true,
        author: "John Haze",
        version: 0.1,
        description: "Store for Noism Academy"
      },

      //Setters
      setLanguage: (lang) => set({ language: lang }),
      setTheme: (newTheme) => set({ theme: newTheme }),
      setMeta: (newMeta) => set({ meta: newMeta }),

      //Actions
      rehydrateLanguage: () => {
        if (typeof window !== "undefined") {
          const storedState = get()
          if (!storedState.language) {
            const browserLocale = navigator.language.slice(0, 2).toLowerCase()
            const defaultLocale = ["en", "de"].includes(browserLocale) ? browserLocale : "en"
            set({ language: defaultLocale })
          }
        }
      }
    }),
    {
      name: "app-settings-storage", // Unique localStorage key
      storage: typeof window !== "undefined" ? createJSONStorage(() => localStorage) : undefined,
      onRehydrateStorage: () => {
        return (state) => {
          if (!state?.language) {
            usePrefStore.getState().rehydrateLanguage()
          }
        }
      }
    }
  )
)
