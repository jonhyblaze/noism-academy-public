import { PricingPropsT } from "./types"
import SinglePricingCard from "./SinglePricingCard"
import DoublePricingCard from "./DoublePricingCard"

const Pricing = ({
  title,
  subtitle,
  customBody,
  cards,
  viewCurriculums,
  onTierSelect
}: PricingPropsT & { onTierSelect: (tier: string) => void }) => {
  const singleCards = cards.filter((item) => {
    const length = item.subLists?.length ?? 0
    return length < 2
  })

  const doubleCards = cards.filter((item) => {
    const length = item.subLists?.length ?? 0
    return length >= 2
  })

  const variation =
    singleCards.length === 1 ? "single" : doubleCards.length === 2 ? "double" : "double"

  return (
    <section className="bg-black text-white" id="pricing">
      <div className="px-5 py-8 md:px-10 md:py-12 lg:py-16 lg:px-12 xl:px-34 xl:py-30 max-w-[1600px] laptop:mx-auto">
        <header className="pb-10">
          <h3 className="h3 pb-4">{title}</h3>
          <p className="body-l text-white/70 md:w-3/5">{subtitle}</p>
        </header>
        {variation === "single" && (
          <ul className="">
            {cards.map((card) => (
              <SinglePricingCard
                key={card.id}
                card={card}
                onTierSelect={onTierSelect}
                viewCurriculums={viewCurriculums}
                customBody={customBody}
              />
            ))}
          </ul>
        )}
        {variation === "double" && (
          <ul className="grid md:grid-cols-2 gap-8 md:gap-4">
            {cards.map((card) => (
              <DoublePricingCard key={card.id} card={card} onTierSelect={onTierSelect} />
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

export default Pricing
