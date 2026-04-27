import Button, { ButtonVariation } from "@/components/UI/Button"
import { cn } from "@/lib/utils"

type CTAText = {
  title: string
  body?: string
  button?: string
}

type VariantKey =
  | "default"
  | "inversed"
  | "full"
  | "full-inversed"
  | "default-black"
  | "full-black"
  | "alt-black"
  | "dark"

type VariantShape = {
  section: string
  container: string
  button: ButtonVariation
}

type CTAProps = {
  text: CTAText
  link?: string
  flavour?: "default" | "fancy"
  variant?: VariantKey
  role?: "call-to-action" | "contact-form"
  className?: string
  handler?: () => void
}

const CTA = ({ text, link, flavour, variant, role, className, handler }: CTAProps) => {
  const actualFlavour = flavour === "fancy" ? "fancy" : "default"
  const buttonVariant =
    variant === "default" ||
    variant === "inversed" ||
    variant === "full" ||
    variant === "full-inversed" ||
    variant === undefined
      ? "outline-black"
      : "solid-white"

  const variantMap: Record<VariantKey, VariantShape> = {
    default: {
      section: "md:bg-wild-sand-50",
      container: "text-black bg-white",
      button: buttonVariant
    },
    inversed: {
      section: "md:bg-white",
      container: "text-black bg-wild-sand-50",
      button: buttonVariant
    },
    full: {
      section: "bg-white",
      container: "text-black bg-white",
      button: buttonVariant
    },
    "full-inversed": {
      section: "bg-wild-sand-50",
      container: "text-black bg-wild-sand-50",
      button: buttonVariant
    },
    "default-black": {
      section: "md:bg-white",
      container: "text-white bg-black",
      button: buttonVariant
    },
    "alt-black": {
      section: "md:bg-wild-sand-50",
      container: "text-white bg-black",
      button: buttonVariant
    },
    "full-black": {
      section: "bg-black",
      container: "text-white bg-black",
      button: buttonVariant
    },
    "dark": {
      section: "bg-black",
      container: "bg-white/10 text-white",
      button: "outline-white"

    }
  }

  const actualVariant = variantMap[variant ?? "default"]

  const roleMap = {
    "call-to-action": "call-to-action",
    "contact-form": "contact-form",
    default: "call-to-action"
  }

  const actualRole = roleMap[role ?? "call-to-action"]

  const renderFancyTitle = () => {
    const titleArray = text.title.split(" ")
    const lastWord = titleArray[titleArray.length - 1]
    const restWords = titleArray.slice(0, -1).join(" ")

    return (
      <div className="text-[28px] lg:text-[40px] font-extended relative mb-10 lg:leading-tight">
        {restWords} <span className="italic-title lg:text-[64px] relative top-6 mx-4">{lastWord}</span>
      </div>
    )
  }

  if (actualFlavour === "fancy") {
    return (
      <section className={cn("bg-black text-white text-center", className)} role="call-to-action">
        <div className="flex flex-col justify-center w-full px-5 py-10 md:py-28 md:mx-auto max-w-[700px]">
          {renderFancyTitle()}
          {text.body && <p className="subtitle">{text.body}</p>}
          <a href={link} className="self-center mt-5 lg:mt-10">
            <Button variation="solid-white" onClick={handler}>
              {text.button}
            </Button>
          </a>
        </div>
      </section>
    )
  }

  return (
    <section
      role={actualRole}
      className={cn(
        actualVariant?.section,
        "w-full flex flex-col items-center sm:text-center sm:p-10 lg:p-16 xl:py-20 xl:px-34",
        className
      )}>
      <div
        className={cn(
          actualVariant?.container,
          "grid gap-4 w-full px-6 py-12 md:py-16 md:px-20 sm:place-items-center max-w-screen-2xl 2xl:self-center"
        )}>
        <h2 className="h3 lg:max-w-[720px] xl:max-w-max">{text.title}</h2>
        {text.body && (
          <p
            className={cn(
              "body-l lg:max-w-[800px] fhd:max-w-[1080px]",
              text.body.length < 120 && "lg:max-w-[520px]"
            )}>
            {text.body}
          </p>
        )}
        {text.button && (
          <a href={link} className="w-full sm:w-fit pt-4">
            <Button onClick={handler} variation={actualVariant?.button} className="w-full sm:w-fit">
              {text.button}
            </Button>
          </a>
        )}
      </div>
    </section>
  )
}

export default CTA
