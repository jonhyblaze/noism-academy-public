import { cn } from "@/lib/utils"
export const ChevronSVG = ({ className }: {className?: string}) => (
  <svg
    className={cn("size-4", className)}
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 10 6">
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M9 5 5 1 1 5"
    />
  </svg>
)
