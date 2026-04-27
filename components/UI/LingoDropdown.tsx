/**
 * v0 by Vercel.
 * @see https://v0.dev/t/87jJTP08wBV
 * Documentation: https://v0.dev/docs#integrating-generated-code-into-your-nextjs-app
 */

import { cn } from "@/lib/utils"
import { useState, MouseEvent } from "react"
import { usePrefStore } from "@/store/prefStore"

type DropdownProps = {
  isFooter?: boolean
  className?: string
}

const LingoDropdown = ({ isFooter, className }: DropdownProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const { language, setLanguage } = usePrefStore()

  const toggleDropdown = () => {
    setIsOpen((prev) => !prev)
  }

  const handleLanguageChange = (event: MouseEvent<HTMLDivElement>) => {
    const selectedLanguage = event.currentTarget.id as "en" | "de"
    setLanguage(selectedLanguage.toLowerCase())
    setIsOpen((prev) => !prev)
  }

  return (
    <div className={cn("relative inline-block text-left", className)}>
      <button
        type="button"
        className="inline-flex justify-between items-center w-full uppercase focus:outline-none"
        id="menu-button"
        aria-expanded="true"
        aria-haspopup="true"
        onClick={toggleDropdown}>
        {language}
        <svg
          className={cn(
            "w-5 h-5 ml-[2px] transition-transform transform",
            isOpen && "rotate-180",
            isFooter && isOpen && "-rotate-90"
          )}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div
          className={cn(
            "absolute right-0 z-10 text-[16px] w-fit mt-2 origin-top-right bg-white border border-gray-200 divide-y divide-gray-100 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none",
            isFooter && "left-full -bottom-10 ml-2 origin-left"
          )}
          role="menu"
          aria-orientation="vertical"
          aria-labelledby="menu-button">
          <div className="py-1" role="none">
            <div
              onClick={handleLanguageChange}
              className={cn(
                "uppercase block cursor-pointer px-4 py-2 text-gray-300 hover:text-gray-900 hover:bg-gray-200",
                language === "en" && "text-gray-900"
              )}
              role="menuitem"
              id="en">
              English
            </div>
            <div
              onClick={handleLanguageChange}
              className={cn(
                "block cursor-pointer px-4 py-2 text-gray-300  hover:text-gray-900 hover:bg-gray-200",
                language === "de" && "text-gray-900"
              )}
              role="menuitem"
              id="de">
              Deutsch
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default LingoDropdown
