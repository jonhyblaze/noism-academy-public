import Button from "@/components/UI/Button"
import Link from "next/link"
import { cn } from "@/lib/utils"

type ContactLinkProps = {
  text: {
    title: string
    body: string
    button: string
  }
  className: string
  bg: string
  paddingBg: string
}

export default function ContactLink({ text, className, bg, paddingBg }: ContactLinkProps) {
  return (
    <section
      className={`bg-${paddingBg ? paddingBg : ""} sm:text-center flex flex-col items-center sm:py-12 sm:px-16 lg:py-20 lg:px-32 w-full ${className ? className : ""}`}>
      <div
        className={`bg-${bg ? bg : ""} px-5 py-8 md:py-16 md:px-20 grid sm:place-items-center gap-4 w-full 2xl:self-center max-w-screen-2xl`}>
        <h2 className="h3">{text.title}</h2>
        <p
          className={cn(
            "body-l mb-6  lg:w-3/4 lg:max-w-[720px] fhd:max-w-full",
            text.body.length < 120 && "lg:max-w-[520px]"
          )}>
          {text.body}
        </p>
        <Link href="/contact" className="w-full sm:w-fit">
          <Button
            variation={bg === "black" ? "outline-white" : "outline-black"}
            className={cn("w-full sm:w-fit", bg === "black" && "hover:bg-white hover:text-black")}>
            {text.button}
          </Button>
        </Link>
      </div>
    </section>
  )
}
