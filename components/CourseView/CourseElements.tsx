import Button from "@/components/UI/Button"
import Label from "@/components/UI/Label"
import Checkmark from "@/components/svg/Checkmark"
import CheckmarkX from "@/components/svg/CheckmarkX"
import { ByteSizeVideoSVG } from "@/components/svg/ByteSizeSVG"
import { cn } from "@/lib/utils"
import { useEnroll } from "@/hooks/useEnroll"
import { useText } from "@/hooks/useText"
import { formatPrice } from "./lib/helpers"
import { rejectedWords } from "@/data/maps"
import type { Course, Currency, ProductFormat, ProductLevel } from "@/types/product"
import type { Program } from "@/types/course"
import { List } from "@/types/models"

type CourseMap = {
  computedCurrency: "$" | "€"
  labels: {
    isFree: boolean
    onSale: boolean
    isFresh: boolean
    level: ProductLevel
    format: ProductFormat
  }
  priceState: "free" | "full" | "sale"
  priceModel: "flatRate" | "tieredDouble" | "tieredTripple" | "subscription"
}

type EnrollmentData = {
  courseId: string
  title: string
  price: number
  selectedTierName?: string
}

type CourseStatsProps = {
  course: Course
  className?: string
}

export const CourseStats = ({ course, className }: CourseStatsProps) => {
  const lessons = course.lessons ?? []

  const language =
    (course.language === "en" && "English") ||
    (course.language === "de" && "German") ||
    (course.language === "pt" && "Portuguese") ||
    (course.language === "ru" && "Russian") ||
    "English"

  const level = course.level ?? "Intermediate"

  const duration = lessons.reduce((acc, lesson) => acc + lesson.duration, 0)
  const hours = Math.round(duration / 60)
  const minutes = Math.round(duration % 60)
  const calculatedDuration = hours > 0 ? `${hours} hours` : `${minutes} minutes`

  const videoLessons = lessons.reduce((acc, lesson) => {
    if (lesson.videosList.length) {
      acc += lesson.videosList.length
    }
    return acc
  }, 0)

  const isUpcoming = course.state === "upcoming"
  const isActive = course.state === "active"

  const statsMap = {
    format: { data: "Online", show: true },
    level: { data: level, show: isUpcoming },
    videos: { data: videoLessons, show: isActive },
    duration: { data: isUpcoming ? "TBA" : calculatedDuration, show: true },
    language: { data: language, show: true }
  }

  return (
    <section
      className={cn(
        "grid grid-cols-2 gap-20 bg-wild-sand-50 mx-5 md:mx-10 mb-8 p-6 md:grid-cols-4 xl:mx-20 xl:mb-12 xl:p-10",
        className
      )}>
      {Object.entries(statsMap).map(([label, value]) => (
        <div className={cn("flex flex-col gap-1", !value.show && "hidden")} key={label}>
          <span className="body-m font-bold capitalize">{label}</span>
          <span className="body-m font-light capitalize">{value.data}</span>
        </div>
      ))}
    </section>
  )
}

type CourseOverviewProps = {
  courseMap: Pick<
    Course,
    "state" | "title" | "description" | "language" | "priceState" | "priceModel" | "prices" | "onSalePrices"
  > &
    CourseMap
  enrollmentData: EnrollmentData
}

export const CourseOverview = ({ courseMap }: CourseOverviewProps) => {
  const { title, description, state, labels, language } = courseMap

  const { isLoading } = useEnroll()
  const active = state === "active"
  const upcoming = state === "upcoming"
  const text = useText().text.publicCourse

  return (
    <div className="flex flex-col gap-10 items-start">
      <article className="flex flex-col gap-4">
        <header className="flex gap-2 flex-wrap">
          <Label>{courseMap.labels.format}</Label>
          <Label>{language}</Label>
          {courseMap.state === "active" && (
            <>
              <Label variation="pink" className={cn(labels.onSale ? "inline" : "hidden")}>
                {text.sale}
              </Label>
              <Label variation="green" className={cn(labels.isFresh ? "inline" : "hidden")}>
                {text.new}
              </Label>
              <Label variation="green" className={cn(labels.isFree ? "inline" : "hidden")}>
                {text.isFree}
              </Label>
            </>
          )}
        </header>
        <h3 className="h3">{title}</h3>
        <p className="body-l">{description}</p>
      </article>
      <a href="#pricing" className="w-full">
        <Button disabled={isLoading || upcoming} className="w-full sm:w-72">
          {(active && "Book Now") || (upcoming && "Comming soon")}
        </Button>
      </a>
    </div>
  )
}

export const CourseProgram = ({ program, variant }: { program: Program[]; variant: "A" | "B" }) => {
  const renderListItemA = (program: Program, key: string) => {
    const list = program.subList.map((item) => item.title)
    return (
      <div key={key}>
        <h5 className="h5 mb-4">{program.title}</h5>
        <ul className="flex flex-col gap-4">
          {list.map((item, index) => (
            <li key={index} className="flex gap-4 items-start">
              <ByteSizeVideoSVG className="size-5" />
              <span className="body-l">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  const renderListItemB = (program: Program, key: string, index: number) => {
    const list = program.subList.map((item) => item.title)
    return (
      <div key={key}>
        <div className="h-[1px] bg-black w-full mb-5" />
        <div className="grid gap-y-4 md:grid-cols-2 place-items-start gap-x-4">
          <div className="flex items-center gap-4">
            <h4 className="italic-title text-black text-xl sm:text-2xl">
              {index < 10 ? "0" : ""}
              {index + 1}
            </h4>
            <h5 className="h5">{program.title}</h5>
          </div>
          <ul className="flex flex-col gap-4">
            {list.map((item) => (
              <li className="flex gap-4 items-start" key={item}>
                <ByteSizeVideoSVG className="size-5 shrink-0" />
                <p className="body-l">{item}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    )
  }

  return (
    <section className={cn("w-full px-5 lg:px-10 py-12 xl:px-28 lg:py-20 bg-wild-sand-50")}>
      <div className="max-w-screen-2xl 2xl:mx-auto">
        <h4 className="h4 pb-10">Program</h4>
        <div className={cn("grid gap-y-10", variant === "A" && "md:grid-cols-2 gap-x-6")}>
          {variant === "A" &&
            program.map((item, index) => renderListItemA(item, `ProgramListItem-${index}`))}
          {variant === "B" &&
            program.map((item, index) => renderListItemB(item, `ProgramListItem-${index}`, index))}
        </div>
      </div>
    </section>
  )
}

type PriceListPropsT = {
  priceList?: List
  priceMatrix: number[][]
  prices?: number[]
  onSalePrices?: number[]
  currency: Currency
  priceState?: "free" | "full" | "sale"
  priceModel?: "flatRate" | "tieredDouble" | "tieredTripple" | "subscription"
  handleEnroll: (price: number, tierName?: string) => void
  setSelectedPrice: (amount: number) => void
  setSelectedTierName: (tierName: string) => void
  courseId?: string
  courseTitle?: string
}

export const PriceList = ({
  priceList,
  priceMatrix,
  prices,
  onSalePrices,
  currency,
  priceState,
  priceModel,
  setSelectedPrice,
  setSelectedTierName,
  handleEnroll,
}: PriceListPropsT) => {

  if (!priceList) return null

  const renderTieredCard = (card: any, i: number) => {
    const actualPrice = priceMatrix?.[i]?.[0]
    return (
      <li className="grid p-4 pb-6 md:p-6 border-white/75 border-[1px]" key={card.id}>
        <div>
          <header className="flex flex-col gap-4 w-full">
            <div className="flex w-full justify-between">
              <h5 className="h5 text-white/70">{card.title}</h5>
              {card.label && (
                <h6 className="italic-title text-2xl text-black bg-uikit-dark-green px-2 pt-1">
                  {card.label}
                </h6>
              )}
            </div>
            <div className="relative h4 flex gap-3">
              <span className="whitespace-nowrap h3">
                {formatPrice(priceMatrix?.[i]?.[0] || 0, currency)}
              </span>
              <span className="text-white/70 line-through h5 self-end">
                {" "}
                {formatPrice(priceMatrix?.[i]?.[1] || 0, currency)}
              </span>
            </div>
            <p className="body-s text-white/70">{card.subtitle}</p>
          </header>
          <div className="my-6 md:my-8 h-[1px] bg-white/30" />

          <ul className="flex flex-col gap-4 pb-10">
            {card.body?.map((item: string, index: number) => {
              const isRejected = rejectedWords.includes(item)
              const Icon = isRejected ? CheckmarkX : Checkmark
              return (
                <li key={item + index} className="flex items-start gap-3">
                  <Icon
                    className={cn(
                      "shrink-0 w-6 h-6 text-uikit-dark-green",
                      isRejected && "text-uikit-dark-red"
                    )}
                    style={{ width: 24, height: 24 }}
                  />
                  <p className="body-m">{item}</p>
                </li>
              )
            })}
          </ul>
        </div>

        <Button
          variation="outline-white"
          className="w-full self-end"
          onClick={() => {
            if (actualPrice) setSelectedPrice(actualPrice)
            setSelectedTierName(card.title)
            setTimeout(() => {
              if (actualPrice) handleEnroll(actualPrice, card.title)
            }, 700)
          }}
          value={actualPrice}>
          Book Now
        </Button>
      </li>
    )
  }

  return (
    <section className="bg-black text-white" id="pricing">
      <div className="px-5 py-8 md:px-10 md:pt-12 lg:pt-16 lg:px-12 xl:px-34 xl:pt-30 max-w-[1800px] 2xl:mx-auto">
        <header className="pb-6 lg:pb-10">
          <h3 className="h3">{priceList.title}</h3>
        </header>
        <ul
          className={cn(
            "grid gap-6 md:gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-4",
            priceModel === "flatRate" && "md:grid-cols-1 lg:grid-cols-1"
          )}>
          {priceModel === "flatRate" && (
            <FlatRateCard
              priceList={priceList}
              prices={prices}
              onSalePrices={onSalePrices}
              currency={currency}
              priceState={priceState}
              handleEnroll={handleEnroll}
            />
          )}

          {(priceModel === "tieredDouble" || priceModel === "tieredTripple") &&
            priceList?.subLists &&
            priceList.subLists.map((item: any, i: number) => renderTieredCard(item, i))}
        </ul>
      </div>
    </section>
  )
}

type FlatRateCardProps = {
  priceList?: List
  prices?: number[]
  onSalePrices?: number[]
  currency: Currency
  priceState?: "free" | "full" | "sale"
  handleEnroll: (price: number, tierName?: string) => void
}

const FlatRateCard: React.FC<FlatRateCardProps> = ({
  priceList,
  prices,
  onSalePrices,
  currency,
  priceState,
  handleEnroll,
}) => {
  const isFree = priceState === "free" || onSalePrices?.[0] === 0
  const onSale = priceState === "sale" && onSalePrices?.[0] !== undefined
  const actualPrice = onSale ? onSalePrices?.[0] : prices?.[0]

  const flatRateCardData = priceList?.subLists?.[0] // Access the first item in subLists

  return (
    <li className="grid md:grid-cols-2 md:gap-32 border-white/75 border-[1px] p-4 pb-6 md:p-8 lg:p-16 xl:px-20 xl:py-16">
      <div className="w-full">
        <header className="flex w-full justify-between">
          <h5 className="h5 text-white/70 uppercase">{flatRateCardData?.title}</h5>
          {onSale && (
            <h6 className="italic-title text-2xl text-black bg-uikit-dark-green px-2 pt-1">Sale</h6>
          )}
        </header>
        <div className="relative h4 flex gap-3 py-4">
          {isFree ? (
            <span className="whitespace-nowrap h3">Free</span>
          ) : (
            <>
              <span className="whitespace-nowrap h3">{formatPrice(actualPrice || 0, currency)}</span>
              {onSale && (
                <span className="text-white/70 line-through h5 self-end">
                  {formatPrice(prices?.[0] || 0, currency)}
                </span>
              )}
            </>
          )}
        </div>
        <p className="body-s text-white/70 pb-8">{flatRateCardData?.subtitle}</p>
        <Button
          variation="outline-white"
          className="w-full self-end hidden md:block"
          onClick={() => {
            handleEnroll(actualPrice ?? 0)
          }}>
          Book Now
        </Button>
      </div>
      <ul className="flex flex-col gap-4 relative md:pb-10">
        <div className="absolute -left-16 h-full w-[1px] bg-white/20" />
        {flatRateCardData?.body?.map((item, index) => {
          const isRejected = rejectedWords.includes(item)
          const Icon = isRejected ? CheckmarkX : Checkmark
          return (
            <li key={item + index} className="flex items-start gap-3">
              <Icon
                className={cn(
                  "shrink-0 w-6 h-6 text-uikit-dark-green",
                  isRejected && "text-uikit-dark-red"
                )}
                style={{ width: 24, height: 24 }}
              />
              <p className="body-m">{item}</p>
            </li>
          )
        })}

        <Button
          variation="outline-white"
          className="w-full self-end block md:hidden"
          onClick={() => {
            handleEnroll(actualPrice ?? 0)
          }}>
          Book Now
        </Button>
      </ul>
    </li>
  )
}
