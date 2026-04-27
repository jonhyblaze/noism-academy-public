import Image from "next/image"
import { contactImg } from "@/data/images"
import { PhoneSVG } from "@/components/svg/PhoneSVG"
import { MailSVG } from "@/components/svg/MailSVG"
import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

export type ContactInfo = {
  title: string
  body: string[]
  contacts: {
    title: string
    name: string
    tel: string
    headshot: string
    instagram: string
    emailOption: string
    email: string
  }
}

const ContactCard = ({ className, info }: { className?: string; info: ContactInfo }) => {
  const { title, body, contacts } = info

  return (
    <div className={cn("bg-wild-sand-50 px-4 py-8 xs:px-6 md:p-8 lg:p-10 h-fit lg:h-auto", className)}>
      <h4 className="h4 pb-2">{title}</h4>
      <>
        {body.map((item) => (
          <p key={item} className="pb-4 xl:w-5/6">
            {item}
          </p>
        ))}
      </>

      <ContactItem title={contacts.title} className="pb-3 lg:pb-5 lg:pt-2">
        <a
          href={`tel:${contacts.tel}`}
          target="_blank"
          className="inline-flex gap-0.5 md:gap-2 items-center cursor-pointer">
          <PhoneSVG className="size-4" />
          <span className="medium hover:underline hover:underline-offset-2">{contacts.tel}</span>
        </a>
        <span className="text-[10px] mx-2 lg:mx-1">&#9632;</span>
        <a href={contacts.instagram} target="_blank" className="inline-flex items-center gap-2 group">
          <Image
            src={contactImg.avatar}
            width={32}
            height={32}
            className="rounded-full"
            alt="Angelina Delgado Headshot"
            priority
            quality={50}
          />
          <span className="group-hover:underline">{contacts.name}</span>
        </a>
      </ContactItem>
      <ContactItem title={contacts.emailOption}>
        <a href={`mailto:${contacts.email}`} className="inline-flex gap-2 items-center cursor-pointer">
          <MailSVG className="size-4" />
          <span className="medium hover:underline hover:underline-offset-2">{contacts.email}</span>
        </a>
      </ContactItem>
    </div>
  )
}

export const ContactItem = ({
  title,
  children,
  className
}: {
  title: string
  children: ReactNode
  className?: string
}) => {
  return (
    <div className={className}>
      <p className="pb-1">{title}</p>
      <address className="not-italic inline-flex items-center gap-0.5 lg:gap-2">{children}</address>
    </div>
  )
}

export default ContactCard
