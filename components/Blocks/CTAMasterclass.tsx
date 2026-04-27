import Button from "@/components/UI/Button"
import { cn } from "@/lib/utils"
import { Fragment } from "react"
import { List, ListItem } from "@/types/models"

const CTAMasterclass = ({ className, cta }: { className: string; cta: List }) => {
  const renderCard = (item: ListItem, index: number) => (
    <li className="bg-[#181818] p-6 flex flex-col gap-4 hover:bg-[#080808]">
      <h6 className="italic-title text-[40px]">0{index + 1}</h6>
      <p className="body-l">{item.title}</p>
    </li>
  )

  const [leftParagraph, rightParagraph] = cta.body ?? []

  return (
    <section className={cn(className)}>
      <h3 className="h3 pb-6">{cta.title}</h3>
      <article className="flex flex-col gap-4 subtitle justify-between text-lef pb-10 lg:gap-6 lg:flex-row">
        <p className="lg:w-1/2">{leftParagraph}</p>
        <p className="lg:w-1/2">{rightParagraph}</p>
      </article>
      <ol className="grid gap-4 pb-8 lg:pb-10 lg:grid-cols-3">
        {cta.listItem.map((item: ListItem, index) => (
          <Fragment key={`${index}-${item}`}>{renderCard(item, index)}</Fragment>
        ))}
      </ol>
      <a
        className="w-full flex justify-center lg:justify-start"
        href={`#${cta.button?.slug ?? "masterclass-form"}`}>
        <Button variation="solid-white" className="text-center md:w-80">
          {cta.button?.title ?? "Apply Now"}
        </Button>
      </a>
    </section>
  )
}

export default CTAMasterclass
