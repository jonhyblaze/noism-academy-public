import Link from "next/link"
import Image from "next/image"
import Label from "@/components/UI/Label"
import BackButton from "@/components/UI/BackButton"
import Checkbox from "@/components/UI/Checkbox"
import { PaymentMethods } from "./Payment Methods"
import { useText } from "@/hooks/useText"
import { useState } from "react"
import { cn } from "@/lib/utils"
import { computeCurrency } from "@/lib/helpers"
import { formatPrice } from "@/components/CourseView/lib/helpers"
import { useCheckoutStore } from "@/store/checkoutStore"
import type { Course } from "@/types/product"
import routes from "@/data/routes"

type CheckoutFormProps = {
  checkoutCourse: Pick<
    Course,
    | "id"
    | "title"
    | "productFormat"
    | "priceModel"
    | "priceState"
    | "prices"
    | "onSalePrices"
    | "currency"
    | "thumbnail"
    | "language"
  >
  userId: string
  className?: string
  checkoutLoading: boolean
}

const CheckoutForm = ({ checkoutCourse, userId, checkoutLoading, className }: CheckoutFormProps) => {
  const pricingSelection = useCheckoutStore((state) => state.pricingSelection)
  const text = useText().text.checkout

  const [isTermsAccepted, setIsTermsAccepted] = useState(false)

  const priceOptions = [
    pricingSelection?.prices?.[0],
    checkoutCourse.priceState === "sale" ? checkoutCourse.onSalePrices?.[0] : null,
    checkoutCourse.prices?.[0]
  ]

  const actualPrice = priceOptions.find((p) => p !== null)
  const computedCurrency = computeCurrency(checkoutCourse.currency)

  const isFree = checkoutCourse?.priceState === "free"

  return (
    <form
      className={cn(
        "bg-wild-sand-50 flex flex-col pt-5 pb-10 md:bg-white xs:max-w-[400px] md:max-w-[720px] md:my-8 md:px-16 md:py-12 lg:md:my-16 mx-auto",
        className
      )}>
      <BackButton backRoute={routes.academy} className="pb-4">
        {text.backButton}
      </BackButton>
      <h4 className="h4">{text.title}</h4>
      <div className="flex flex-col lg:flex-row gap-4 items-center my-3 md:my-5">
        <Image
          className="w-full lg:w-56"
          src={checkoutCourse?.thumbnail?.url}
          alt="course cover"
          width={200}
          height={200}
        />
        <div className="p-2 self-start lg:self-center lg:px-6 lg:py-4">
          <div className="flex gap-2 items-center mb-3">
            <Label variation="dark-gray">{checkoutCourse?.language}</Label>
            <Label variation="dark-gray">{checkoutCourse?.productFormat}</Label>
          </div>
          <h5 className="h5 font-medium-extended text-balance text-[20px] mb-2 xs:text-2xl lg:mb-4">
            {checkoutCourse?.title}
          </h5>
          <div className="flex w-full gap-4 text-button ">
            {pricingSelection?.selectedTierName && <p>{pricingSelection.selectedTierName}</p>}
            <abbr
              title={computedCurrency === "usd" ? "US Dollars" : "Euro"}
              className="text-button no-underline whitespace-nowrap">
              {actualPrice && actualPrice !== 0 ? formatPrice(actualPrice) : "Free"}
            </abbr>
          </div>
        </div>
      </div>
      <footer className="w-full">
        <div className="body-m pb-4 pl-2">
          <Checkbox
            checked={isTermsAccepted}
            onChange={() => {
              setIsTermsAccepted((prev) => !prev)
            }}
          />
          <span className="pl-3">I have read and I accept the </span>
          <Link href={routes.terms} className="underline">
            Terms and Conditions
          </Link>
        </div>
        <PaymentMethods
          userId={userId}
          isFree={isFree}
          checkoutLoading={checkoutLoading}
          isTermsAccepted={isTermsAccepted}
        />
      </footer>
    </form>
  )
}

export default CheckoutForm
