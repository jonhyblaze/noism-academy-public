import { useState } from "react"
import { cn } from "@/lib/utils"
import type { QA } from "@/types/models"

type AccordionProps = {
  text: Pick<QA, "question" | "answer">[]
  variant?: "default" | "expanded-all"
}

const Accordion = ({ text, variant = "default" }: AccordionProps) => {
  const [openItems, setOpenItems] = useState(() => {
    if (variant === "expanded-all") {
      return text.map((_, index) => index)
    }
    return [0]
  })

  const toggleItem = (index: number) => {
    if (openItems.includes(index)) {
      setOpenItems(openItems.filter((item) => item !== index))
    } else {
      setOpenItems([...openItems, index])
    }
  }

  return (
    <>
      {text.map((item, i) => (
        <div key={i} className="text-black">
          <button
            type="button"
            role="button"
            className={cn(
              "w-full inline-flex items-center justify-between gap-4 px-1 py-5 outline-uikit-black-70",
              openItems.includes(i) ? "border-none" : "border-b border-uikit-black-70"
            )}
            onClick={() => toggleItem(i)}>
            <p className="text-lg bold text-left">{item.question}</p>
            <span
              className={cn("transition-transform duration-300", openItems.includes(i) && "rotate-180")}>
              {openItems.includes(i) ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  className="size-5">
                  <path d="M3.75 7.25a.75.75 0 0 0 0 1.5h8.5a.75.75 0 0 0 0-1.5h-8.5Z" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  className="size-5">
                  <path d="M8.75 3.75a.75.75 0 0 0-1.5 0v3.5h-3.5a.75.75 0 0 0 0 1.5h3.5v3.5a.75.75 0 0 0 1.5 0v-3.5h3.5a.75.75 0 0 0 0-1.5h-3.5v-3.5Z" />
                </svg>
              )}
            </span>
          </button>
          <article className={cn("hidden", openItems.includes(i) && "block")}>
            <p className={cn("text-lg leading-7 pb-3 border-b border-uikit-black-70")}>{item.answer}</p>
          </article>
        </div>
      ))}
    </>
  )
}

export default Accordion
