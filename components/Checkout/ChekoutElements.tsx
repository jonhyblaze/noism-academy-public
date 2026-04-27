import Link from "next/link"
import Button from "@/components/UI/Button"
import Loader from "@/components/UI/Loader"
import { cn } from "@/lib/utils"
import { useText } from "@/hooks/useText"
import { CircleAlert, CircleCheckBig, type LucideProps } from "lucide-react"
import { type ReactElement } from "react"
import routes from "@/data/routes"

export type CheckoutFeedbackProps = {
  variation: "success" | "error" | "alreadyPurchased" | "notFound"
  renderIcon?: () => ReactElement
  slug?: string
  className?: string
  setCheckoutError?: (error: any) => void
  clearCheckoutState?: () => void
}

type IconType = React.ComponentType<LucideProps>

type CheckoutState = {
  title: string
  subtitle: string
  button: string
  icon: IconType
  link?: string
}

export const CheckoutFeedback = ({
  variation,
  className,
  slug,
  setCheckoutError,
  clearCheckoutState
}: CheckoutFeedbackProps) => {
  const text = useText().text.checkout.states

  const checkoutStates: Record<string, CheckoutState> = {
    success: {
      title: text.success.title,
      subtitle: text.success.subtitle,
      button: text.success.button,
      icon: CircleCheckBig,
      link: `${routes.academy}/${slug}`
    },
    error: {
      title: text.error.title,
      subtitle: text.error.subtitle,
      button: text.error.button,
      icon: CircleAlert
    },
    alreadyPurchased: {
      title: text.alreadyPurchased.title,
      subtitle: text.alreadyPurchased.subtitle,
      button: text.alreadyPurchased.button,
      icon: CircleCheckBig,
      link: `${routes.academy}/${slug}`
    },
    notFound: {
      title: text.notFound.title,
      subtitle: text.notFound.subtitle,
      button: text.notFound.button,
      icon: CircleAlert,
      link: routes.academy
    }
  }

  const computedVariation = checkoutStates[variation]
  const Icon = computedVariation.icon

  return (
    <div
      aria-label="form-feedback-card"
      className={cn(
        "flex flex-col w-fit pb-8 pt-6 sm:p-10 sm:bg-white sm:mx-auto items-center text-center md:mt-8 md:mb-16 md:p-16",
        className
      )}>
      <Icon
        strokeWidth={0.75}
        className={cn("w-24 h-24", variation === "error" && "text-uikit-dark-red")}
      />
      <div className="max-w-[768px]">
        <h4 className="h4 text-balance pb-5 pt-3">{computedVariation.title}</h4>
        <p className="subtitle">{computedVariation.subtitle}</p>
      </div>
      {variation === "error" ? (
        <Button
          variation="outline-black"
          className="w-full md:w-72 mt-6 md:text-nowrap"
          onClick={() => {
            setCheckoutError?.("Checkout Error")
            clearCheckoutState?.()
          }}>
          {computedVariation.button}
        </Button>
      ) : (
        <Link href={computedVariation.link || ""} className="w-full flex justify-center">
          <Button variation="outline-black" className="w-full mt-5 md:w-72 md:text-nowrap">
            {computedVariation.button}
          </Button>
        </Link>
      )}
    </div>
  )
}

export const LoadingUI = ({ className }: { className?: string }) => {
  return (
    <div className={cn("flex mx-5 lg:mx-16 xl:mx-24", className)}>
      <Loader className="w-full h-full" />
    </div>
  )
}
