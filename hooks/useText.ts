import { usePrefStore } from "@/store/prefStore"
import { useEffect, useState } from "react"
import { en, de } from "@/data/text"

export function useText() {
  const language = usePrefStore((state) => state.language)
  const [text, setText] = useState(en)

  useEffect(() => {
    setText(language === "de" ? de : en)
  }, [language])

  return { text, language }
}
