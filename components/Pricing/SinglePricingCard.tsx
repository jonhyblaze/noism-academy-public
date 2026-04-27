import Link from "next/link"
import Button from "@/components/UI/Button"
import CalendarCheck from "@/components/svg/CalendarCheck"
import Checkmark from "@/components/svg/Checkmark"
import routes from "@/data/routes"
import { CardPropsT } from "./types"

type SinglePricingCardProps = {
  card: CardPropsT
  onTierSelect: (tier: string) => void
  viewCurriculums: boolean
  customBody?: string[]
}

const SinglePricingCard = ({
  card,
  onTierSelect,
  viewCurriculums,
  customBody
}: SinglePricingCardProps) => {

  return (
    <li
      className="grid md:grid-cols-2  md:gap-32 border-white/75 border-[1px] p-4 pb-6 md:p-8 lg:p-16 xl:px-20 xl:py-16">
      <div className="grid items-start place-content-between">
        <header className="pb-10">
          <h5 className="h5 pb-4 text-white/70">{card.title}</h5>
          <h6 className="h3 pb-4">{card.label}</h6>
          <p className="body-s text-white/70">{card?.subtitle}</p>
          {viewCurriculums && customBody && (
            <ul className="flex flex-col gap-3 body-m">
              {customBody.map((item, index) => {
                const formattedLeft = item.split(":")[0] + ":"
                const formattedRight = item.split(":")[1]

                return (
                  <li key={formattedLeft + index} className="flex gap-2 md:gap-10 md:justify-between">
                    <p className="text-white/70">{formattedLeft}</p>
                    <p className="text-left md:text-right">{formattedRight}</p>
                  </li>
                )
              })}
            </ul>
          )}
        </header>
        <a href="#form" onClick={() => onTierSelect(`${card.title ?? ""} ${card.label ?? ""}`.trim())}>
          <Button variation="solid-white" className="w-full md:mb-2 hidden md:block">
            {card.button?.title ?? "Apply Now"}
          </Button>
        </a>
        {viewCurriculums && (
          <Link href={routes.masterclass + "#masterclass-list"}>
            <Button variation="outline-white" className="w-full mt-2 hidden md:block">
              View Curriculums
            </Button>
          </Link>
        )}
      </div>
      <ul className="flex flex-col gap-4 relative">
        <div className="absolute -left-16 h-full w-[1px] bg-white/20" />
        {card.body?.map((item, index) => {
          const Icon = index === 0 ? CalendarCheck : Checkmark
          return (
            <li key={item + index} className="flex items-start gap-3">
              <Icon
                className="shrink-0 w-6 h-6 text-uikit-dark-green"
                style={{ width: 24, height: 24 }}
              />
              <p className="body-m">{item}</p>
            </li>
          )
        })}
        <a href="#form" onClick={() => onTierSelect(`${card.title ?? ""} ${card.label ?? ""}`.trim())}>
          <Button variation="solid-white" className="w-full mt-4 md:hidden">
            {card.button?.title ?? "Apply Now"}
          </Button>
        </a>
        {viewCurriculums && (
            <Link href={routes.masterclass + "#masterclass-list"}>
              <Button variation="outline-white" className="w-full block md:hidden">
                View Curriculums
              </Button>
            </Link>
          )}
      </ul>
    </li>
  )
}

export default SinglePricingCard
