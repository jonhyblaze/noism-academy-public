import Button from "@/components/UI/Button"
import CalendarCheck from "@/components/svg/CalendarCheck"
import Checkmark from "@/components/svg/Checkmark"
import { CardPropsT } from "./types"

type DoublePricingCardProps = {
  card: CardPropsT
  onTierSelect: (tier: string) => void
}

const DoublePricingCard = ({ card, onTierSelect }: DoublePricingCardProps) => {
  return (
    <li className="grid p-4 pb-6 md:pt-6 lg:pb-10 lg:px-10 border-white/75 border-[1px]">
      <div>
        <header className="flex flex-col gap-4">
          <h5 className="h5 text-white/70">{card.title}</h5>
          <h6 className="h3">{card.label}</h6>
          <p className="body-s text-white/70">{card.subtitle}</p>
        </header>
        <div className="my-6 md:my-8 h-[1px] bg-white/30" />
        <ul className="flex flex-col gap-4 pb-10">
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
        </ul>
      </div>
      <a
        href="#form"
        className="self-end"
        onClick={() => onTierSelect(`${card.title ?? ""} ${card.label ?? ""}`.trim())}>
        <Button variation="solid-white" className="w-full">
          {card.button?.title ?? "Apply Now"}
        </Button>
      </a>
    </li>
  )
}

export default DoublePricingCard
