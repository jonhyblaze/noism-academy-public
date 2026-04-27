import { usePrefStore } from "@/store/prefStore"

export const useLocale = () => {
  const locale = usePrefStore((state) => state.language)
  return locale
}
