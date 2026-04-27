import { cn } from "@/lib/utils"
import { ReactNode } from "react"

const Registration = ({ children }: { children: ReactNode }) => {
	return (
    <main className={cn(" md:bg-wild-sand-50 text-center items-center h-full")}>
      <section className="flex grow justify-center items-center pt-2 pb-8 md:pt-4 lg:py-16 rounded-none text-white">
        {children}
      </section>
    </main>
  )
}

export const appearance = {
  elements: {
    rootBox: "",
    cardBox: "shadow-lg rounded-none border-none w-[600px] h-fit",
    card: "rounded-none items-center px-4 xm:px-10",
    header: "w-full",
    headerTitle: "h4",
    logoBox: "h-28",
    main:"",
    headerSubtitle: "body-l pt-2 md:pt-4",
    socialButtons:"",
    socialButtonsBlockButton: "rounded-full shadow-none text-black self-center hover:shadow-none hover:bg-black hover:text-white",
    socialButtonsBlockButtonText: "text-button text-[12px] se:text-[14px]",
    formFieldLabel: "body-s",
    formFieldAction: "body-m font-bold",
    formFieldInput: "border-none shadow-none rounded-full body-m focus:outline-none focus:ring-none focus:border-none focus:shadow-none",
    formButtonPrimary: "my-2 sm:my-0 rounded-full text-button text-[14px] se:text-[15px] py-2 px-6 bg-black hover:bg-wild-sand-950",
    alternativeMethodsBlockButton: "rounded-full text-button text-[12px] lg:text-[14px] shadow-none w-80 self-center",
    alternativeMethodsBlockButtonText: "text-button text-[12px] lg:text-[14px]",
    dividerText: "body-l",
    footer:"bg-white bg-none w-full",
    footerAction: "bg-white w-fit flex justify-center w-full !px-0",
    footerActionLink: "text-black body-m font-bold",
    footerActionText: "light body-m pr-0.5"
  },
  layout: {
    unsafe_disableDevelopmentModeWarnings: true
  }
}

export default Registration
