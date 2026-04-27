import Accordion from "@/components//UI/Accordion"
import { cn } from "@/lib/utils"
import type { QA } from "@/types/models"

type FAQProps = {
  qaList: QA[]
  className?: string
}

export default function FAQ({ qaList, className }: FAQProps) {
  const faqLayout = "px-5 py-12 pb-16 sm:px-10 md:py-16 lg:px-34 xl:py-20 max-w-screen-laptop 2xl:mx-auto"

  return (
    <section className={cn("w-full flex flex-col gap-2", faqLayout, className)}>
      <h2 className="h3 self-center">FAQ</h2>
      <Accordion text={qaList as QA[]} />
    </section>
  )
}
