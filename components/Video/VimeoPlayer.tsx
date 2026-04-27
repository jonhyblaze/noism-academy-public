import { cn } from "@/lib/utils"
import type { CSSProperties } from "react"

const VimeoPlayer = ({ url, className, style }: { url?: string; className?: string; style?: CSSProperties }) => (
  <div className={cn(" bg-slate-600", className, style)}>
    <iframe
      src={url}
      allow="autoplay; fullscreen; picture-in-picture"
      allowFullScreen
      width="100%"
      height="100%"
    />
  </div>
)

export default VimeoPlayer
