import Image from "next/image"
import { cn } from "@/lib/utils"

export type CardListItemType = {
  title: string
  body: string
  image: string
}

type CardListProps = {
  variation?: "default" | "fancy"
  className?: string
  text: {
    title: string
    subtitle?: string
    cards: CardListItemType[]
  }
}

const CardList = ({ text, variation, className }: CardListProps) => {
  const imagePositions: { [key: number]: string } = {
    0: "lg:object-[center_28%]",
    1: "lg:object-[center_30%]",
    2: "lg:object-[center_40%]",
    3: "lg:object-[center_0%] object-[center_0%]"
  }

  const variations = {
    fancy: "italic-title text-[24px] text-black lg:group-hover:text-white",
    default: "h5"
  }

  const hasSubtitle = Boolean(text.subtitle)

  return (
    <section className={cn("bg-wild-sand-50", className)}>
      <div className="max-w-screen-2xl 2xl:mx-auto">
        <h3 className="h3 sm:w-4/5 md:w-3/5">{text.title}</h3>
        {hasSubtitle && <p className="pt-4 pb-8 md:pb-16 subtitle">{text.subtitle}</p>}
        <div className={cn("grid md:grid-cols-2 xl:grid-cols-4 gap-4", !hasSubtitle && "mt-10")}>
          {text.cards.map((item, index) => (
            <div
              key={index}
              className="relative flex flex-col items-start gap-4 bg-white text-white p-5 md:px-10 md:py-16 lg:text-black lg:hover:text-white overflow-hidden group">
              <div className="">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={400}
                  height={400}
                  loading="lazy"
                  className={`absolute inset-0 z-0 w-full h-full object-cover opacity-100 brightness-[40%] lg:opacity-0 ${imagePositions[index]} lg:block lg:group-hover:opacity-100`}
                />
              </div>
              <div className="relative z-30">
                <h5
                  className={cn(
                    "mb-20 !text-white lg:!text-black lg:group-hover:!text-white ",
                    variations[variation ?? "default"]
                  )}>
                  0{index + 1}
                </h5>
                <h5 className="h5 capitalize whitespace-pre">
                  {item.title.split(" ")[0]} <br />
                  {item.title.split(" ")[1]} {item.title.split(" ")[2]}
                </h5>
                <p className="body-m pt-3">{item.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CardList
