import { cn } from "@/lib/utils"

const Overview = ({
  title,
  overview,
  className
}: {
  title: string
  className?: string
  overview: string
}) => {
  return (
    <div className={cn("mx-5 md:mx-0 pt-2 overview", className)}>
      <h4 className="h4 mb-4">{title}</h4>
      <p className="body-l xl:subtitle">{overview}</p>
    </div>
  )
}

export default Overview
