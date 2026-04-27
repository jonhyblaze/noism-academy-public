import { cn } from "@/lib/utils"

const SkeletonItem = () => (
  <div className="h-72 w-full bg-gray-300 animate-pulse rounded-sm">
    <div className="flex">
      <div className="flex items-center justify-center" />
    </div>
  </div>
)

const Skeleton = ({ length, className }: { length: number; className?: string }) => (
  <div className={cn("flex flex-col gap-6", className)}>
    {Array.from({ length: length ? length : 4 }).map((_, index) => (
      <SkeletonItem key={index} />
    ))}
  </div>
)

export default Skeleton
