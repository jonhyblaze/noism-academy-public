import { cn } from "@/lib/utils"
import { List } from "@/types/models"
import {
  MapPin,
  Handshake,
  CalendarDays,
  Scissors,

} from "lucide-react"

type InfoPanelItem = {
  title: string
  body: string
  icon: "pin" | "handshake" | "calendar" | "scissors"
}

const InfoPanel = ({ list, className }: { list?: List; className?: string }) => {
  const iconMap = {
    pin: MapPin,
    handshake: Handshake,
    calendar: CalendarDays,
    scissors: Scissors
  }

  if (!list) {
    return
  }

  return (
    <section className={cn("md:px-10 md:py-12 xl:py-20 xl:px-32", className)}>
      <ol className="py-10 px-6 grid gap-6 bg-wild-sand-50 md:p-10 md:grid-cols-2 lg:gap-16 lg:grid-cols-4">
        {list.payload.infoPanel.map((item: InfoPanelItem, index: number) => {
          const Icon = iconMap[item.icon]

          return (
            <li key={index} className="flex flex-col gap-2">
              {Icon && <Icon />}
              <h6 className="capitalize bold">{item.title}</h6>
              <p className="capitalize body-m text-balance">{item.body}</p>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

export default InfoPanel
