import Button from "@/components/UI/Button"
import { StripeLogo } from "@/components/svg/StripeLogo"
import { useRouter } from "next/router"
import { useCheckoutStore } from "@/store/checkoutStore"
import { cn } from "@/lib/utils"

type PaymentMethodsProps = {
  isFree: boolean
  userId: string
  checkoutLoading: boolean
  isTermsAccepted: boolean
  className?: string
}

export const PaymentMethods = ({
  isFree,
  userId,
  checkoutLoading,
  isTermsAccepted,
  className
}: PaymentMethodsProps) => {

  const renderPaymentMethod = () => {
    if (isFree) {
      return (
        <FreeCheckoutButton
          userId={userId}
          disabled={isTermsAccepted ? false : true}
          loading={checkoutLoading}
        />
      )
    } else {
      return (
        <StripeCheckoutButton
          userId={userId}
          loading={checkoutLoading}
          disabled={isTermsAccepted ? false : true}
        />
      )
    }
  }

  return <div className={cn("text-center z-10 self-center w-full", className)}>{renderPaymentMethod()}</div>
}

type FreePaymentProps = {
  userId: string
  loading: boolean
  disabled: boolean
}

export const FreeCheckoutButton = ({ userId, loading, disabled }: FreePaymentProps) => {
  const handleAddFreeCourse = useCheckoutStore((state) => state.asyncActions.handleAddFreeCourse)
  const router = useRouter()
  return (
    <div>
      <Button
        className={cn("w-full")}
        variation="solid-black"
        disabled={disabled || loading}
        onClick={(event) => handleAddFreeCourse(event, userId, router)}>
        {loading ? <span>Processing...</span> : <span>Add to account</span>}
      </Button>
    </div>
  )
}

type StripePaymentProps = {
  userId: string
  loading: boolean
  disabled: boolean
}

export const StripeCheckoutButton = ({ userId, loading, disabled }: StripePaymentProps) => {
  const handleStripeCheckout = useCheckoutStore((state) => state.asyncActions.handleStripeCheckout)

  return (
    <Button
      variation="solid-black"
      className={cn(
        "self-center w-full  bg-indigo-500 hover:bg-indigo-600 text-button py-2.5",
        disabled && "bg-[#808080] hover:bg-[#808080]"
      )}
      onClick={(event) => handleStripeCheckout(event, userId)}
      disabled={disabled}>
      <div className="flex gap-2 items-center">
        {loading ? (
          <>
            <p className=" text-white">Processing...</p>
            <StripeLogo style={{ width: "fit", height: 22 }} className="relative -top-[2px] lg:top-0" />
            <span className="text-white"></span>
          </>
        ) : (
          <>
            <p className="text-white whitespace-nowrap">Pay with</p>
            <StripeLogo style={{ width: "fit", height: 22 }} className="relative -top-[2px] lg:top-0" />
          </>
        )}
      </div>
    </Button>
  )
}
