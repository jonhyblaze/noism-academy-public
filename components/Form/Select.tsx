import { cn } from "@/lib/utils"
import { useEffect, useState, type ChangeEvent, type SelectHTMLAttributes } from "react"

type SelectProps = {
  name: string
  label: string
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void
  value: string
  error?: string | null
  options: { label: string; value: string | number }[]
} & SelectHTMLAttributes<HTMLSelectElement>

const Select = ({ name, label, onChange, value, error, options, ...props }: SelectProps) => {
  const [isSelected, setIsSelected] = useState(false)

  useEffect(() => {
    if (value.length > 0) {
      setIsSelected(true)
    }
  }, [value])

  return (
    <div className="relative h-12 w-full group">
      <select
        className={cn(
          "no-zoom peer h-full w-full border-b border-blue-gray-200 bg-transparent pt-4 pb-1.5 light text-sm font-normal text-blue-gray-700 outline outline-0 transition-all focus:border-b-2 focus:border-gray-900 focus:outline-0 disabled:border-0 disabled:bg-blue-gray-50 placeholder:opacity-100",
          error && "border-red-500 focus:border-red-500 active:border-red-500"
        )}
        name={name}
        onChange={onChange}
        value={value}
        {...props}>
        {/* Empty option to trigger placeholder state */}
        <option value="" disabled hidden></option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      <label
        aria-placeholder={label}
        className={cn(
          "after:content[''] light pointer-events-none absolute left-0 top-4 peer-focus:-top-1.5 flex h-full w-full select-none truncate text-[14px] font-normal leading-tight text-gray-500 transition-all after:absolute after:-bottom-1.5 after:block after:w-full after:scale-x-0 after:border-b-2 after:border-gray-500 after:transition-transform after:duration-300 peer-placeholder-shown:text-sm peer-placeholder-shown:leading-[4.25] peer-placeholder-shown:text-blue-gray-500 peer-focus:text-[11px] peer-focus:leading-tight peer-focus:text-gray-900 peer-focus:after:scale-x-100 peer-focus:after:border-gray-900 peer-disabled:text-transparent peer-disabled:peer-placeholder-shown:text-blue-gray-500",
          error &&
            "text-red-500 after:border-red-500 peer-focus:text-red-500 peer-focus:after:border-red-500",
          isSelected && "-top-1.5 light leading tight text-[11px]"
        )}>
        {label}
      </label>

      {error && <p className="text-red-500 text-[10px] mt-[1px]">{error}</p>}
    </div>
  )
}

export default Select
