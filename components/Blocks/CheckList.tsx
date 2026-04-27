import { cn } from "@/lib/utils"
type Bullet = "checkmark-yes" | "checkmark-no" | "checkmark-both" | "square-disc"
type ColorScheme = "bw" | "gray-white"

type ListItem = {
  title: string
  id?: string
}

type CheckListSection = {
  title: string
  list: ListItem[]
}

type CheckListProps = {
  text: { list: CheckListSection[] }
  colorScheme: ColorScheme
  bulletType: Bullet
  order?: "natural" | "reversed" | "mobile-reversed" | "mobile-natural"
}

const CheckList = ({ text, colorScheme, bulletType, order = "natural" }: CheckListProps) => {
  const [leftList, rightList] = text.list
  const getVariation = (
    column: "left" | "right",
    bulletType: Bullet
  ): "positive" | "negative" | "square-disc" => {
    if (bulletType === "checkmark-both") {
      return column === "left" ? "positive" : "negative"
    }
    if (bulletType === "checkmark-yes") return "positive"
    if (bulletType === "checkmark-no") return "negative"
    return "square-disc"
  }

  const renderCheckListItem = (
    variation: "positive" | "negative" | "square-disc",
    item: string,
    key: string
  ) => (
    <li className={cn("inline-flex items-center gap-5", bulletType === "square-disc" && "gap-3")} key={key}>
      {variation === "positive" && (
        <span className="italic-title text-2xl -tracking-tight leading-0 text-lime-500">✔</span>
      )}
      {variation === "negative" && (
        <span className="italic-title text-2xl -tracking-tight leading-0 text-red-500">✗</span>
      )}
      {variation === "square-disc" && <span className="body-m">▪</span>}
      <span className={cn(bulletType === "square-disc" && "subtitle")}>{item}</span>
    </li>
  )

  return (
    <section className={cn(colorScheme === "bw" && "bg-wild-sand-50")}>
      <ol className="grid md:grid-cols-2 max-w-screen-2xl 2xl:mx-auto">
        <li
          className={cn(
            "px-5 py-8 md:px-10 md:py-16 lg:p-20 xl:pl-34 xl:pr-20 xl:py-30",
            colorScheme === "bw" && "bg-wild-sand-50 md:bg-white",
            colorScheme === "gray-white" && "bg-white md:bg-wild-sand-50",
            order === "natural" && "order-1",
            order === "reversed" && "order-2",
            order === "mobile-reversed" && "order-2 md:order-1",
            order === "mobile-natural" && "order-1 md:order-2"
          )}>
          <h4 className="h4 pb-6 lg:pb-10">{leftList.title}</h4>
          <ul className={cn("grid gap-6 pl-2 lg:pl-0", bulletType === "square-disc" && "lg:gap-6")}>
            {leftList.list.map((item, i) =>
              renderCheckListItem(getVariation("left", bulletType), item.title, `left-${i}`)
            )}
          </ul>
        </li>
        <li
          className={cn(
            "px-5 py-8 order-1 md:order-2 md:px-10 md:py-16 lg:p-20 xl:pr-34 xl:pl-20 xl:py-30",
            colorScheme === "bw" && "bg-black text-white",
            colorScheme === "gray-white" && "bg-wild-sand-50 md:bg-white ",
            order === "natural" && "order-2",
            order === "reversed" && "order-1",
            order === "mobile-reversed" && "order-1 md:order-2",
            order === "mobile-natural" && "order-2 md:order-1"
          )}>
          <h4 className="h4 pb-6 lg:pb-10">{rightList.title}</h4>
          <ul
            className={cn("grid gap-6 pl-2 lg:gap-10 lg:pl-0", bulletType === "square-disc" && "lg:gap-6")}>
            {rightList.list.map((item, i) =>
              renderCheckListItem(getVariation("right", bulletType), item.title, `right-${i}`)
            )}
          </ul>
        </li>
      </ol>
    </section>
  )
}

export default CheckList
