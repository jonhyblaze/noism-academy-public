import { cn } from "@/lib/utils"

type ListItem = {
  title: string
  subtitle?: string
  sublist?: ListItem[]
}

type TextShape = {
  title: string
  list: ListItem[]
}

const NumberedList = ({ text, className }: { text: TextShape; className?: string }) => {
  const list = text.list.map((item) => item.title)

  return (
    <div className={cn("flex flex-col gap-12 pt-10", className)}>
      <h4 className="h4 capitalize">{text.title}</h4>
      <ol className="grid gap-x-8 gap-y-9 xs:grid-cols-2">
        {list.map((item, i) => (
          <li key={i} className="inline-flex gap-3 body-lg md:gap-5 md:items-center ">
            <p className="text-button">{i + 1}</p>
            <p className="break-words body-l">{item}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}

export default NumberedList
