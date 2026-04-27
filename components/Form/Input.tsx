import { cn } from "@/lib/utils"
import type { ChangeEvent, InputHTMLAttributes } from "react"
type InputProps = {
  name: string
  label: string
  onChange: (e: ChangeEvent<HTMLInputElement>) => void
  value: string | number | undefined
  colorStyle?: "dark" | "default"
  error?: string | null
} & InputHTMLAttributes<HTMLInputElement>

const Input = ({ name, label, onChange, value, colorStyle = "default", error, ...props }: InputProps) => {
  return (
    <div className="relative h-11 w-full">
      <input
        placeholder=""
        className={cn(
          "no-zoom peer h-full w-full border-b border-blue-gray-200 bg-transparent pt-4 pb-1.5 light text-sm font-normal text-blue-gray-700 outline outline-0 transition-all placeholder-shown:border-blue-gray-200 focus:border-gray-500 focus:outline-0 disabled:border-0 disabled:bg-blue-gray-50 placeholder:opacity-0 focus:placeholder:opacity-100 [-webkit-autofill:focus]:bg-transparent [-webkit-autofill:active]:bg-transparent [-webkit-autofill:hover]:bg-transparent [&:-webkit-autofill]:bg-transparent [&:-webkit-autofill]:bg-clip-text [&:-webkit-autofill]:text-fill-color-transparent [&:-webkit-autofill]:shadow-[0_0_0px_1000px_transparent_inset] [&:-webkit-autofill:focus]:shadow-[0_0_0px_1000px_transparent_inset] [&:-webkit-autofill:active]:shadow-[0_0_0px_1000px_transparent_inset] [&:-webkit-autofill:hover]:shadow-[0_0_0px_1000px_transparent_inset]",
          error && "border-red-500 focus:border-red-500 active:border-red-500",
          colorStyle === "dark" && " text-white/70 [&:-webkit-autofill]:bg-clip-content"
        )}
        name={name}
        onChange={onChange}
        value={value}
        {...props}
      />
      <label
        className={cn(
          "after:content[''] light pointer-events-none absolute left-0 -top-1.5 flex h-full w-full select-none !overflow-visible truncate text-[11px] font-normal leading-tight text-gray-500 transition-all after:absolute after:-bottom-1.5 after:block after:w-full after:scale-x-0 after:border-b-2 after:border-gray-500 after:transition-transform after:duration-300 peer-placeholder-shown:text-sm peer-placeholder-shown:leading-[4.25] peer-placeholder-shown:text-blue-gray-500 peer-focus:text-[11px] peer-focus:leading-tight peer-focus:text-gray-900 peer-focus:after:scale-x-100 peer-focus:after:border-gray-900 peer-disabled:text-transparent peer-disabled:peer-placeholder-shown:text-blue-gray-500",
          error &&
            "text-red-500 after:border-red-500 peer-focus:text-red-500  peer-focus:after:border-red-500",
            colorStyle === "dark" && "text-white/70 peer-focus:text-white/70 active:text-white  peer-focus:after:border-white"
        )}>
        {label}
      </label>
      {error && <p className="text-red-500 text-[10px] mt-[1px]">{error}</p>}
    </div>
  )
}

export default Input
