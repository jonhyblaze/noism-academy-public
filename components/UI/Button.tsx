import { cn } from "@/lib/utils"
import { ReactNode, MouseEvent } from "react"

export type ButtonVariation = "solid-white" | "outline-white" | "solid-black" | "outline-black"

export type ButtonProps = {
  children: ReactNode
  type?:  "submit" | "reset" | "button"
  className?: string
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void
  variation?: ButtonVariation
  disabled?: boolean
  value?: string | number
}

const Button = ({ children, className, type, onClick, variation = "outline-black", disabled, value }: ButtonProps) => {

  const variationsMap = {
    "solid-white": "bg-white text-black uppercase font-extended tracking-[0.9px] lg:text-lg hover:bg-wild-sand-200 disabled:bg-wild-sand-300",
    "solid-black" : "bg-black !text-white hover:bg-[#222] disabled:bg-[#505050] disabled:text-white",
    "outline-white": "border-white border-[2px] hover:bg-white hover:text-black",
    "outline-black": "border-black border-[2px] hover:bg-black hover:text-white disabled:border-black/40 disabled:text-black/50 disabled:hover:bg-white",
  }

  const actualVariation = variationsMap[variation]

  return (
    <button
      onClick={onClick}
      type={type}
      disabled={disabled}
      value={value}
      className={cn(
        "flex justify-center w-fit px-6 py-2 rounded-full text-button cursor-pointer transition-all duration-300 active:animate-pulse disabled:cursor-not-allowed",
        actualVariation,
        className
      )}>
      {children}
    </button>
  )
}

export default Button
