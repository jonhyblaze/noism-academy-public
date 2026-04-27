import Link from "next/link"
import LingoDropdown from "@/components/UI/LingoDropdown"
import contactsData from "@/data/contact-data"
import routes from "@/data/routes"
import { SocialMediaIcon } from "@/components/UI/SocialMediaIcon"
import { useText } from "@/hooks/useText"
import { useAuth } from "@clerk/nextjs"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

type FooterProps = {
  className?: string
  navClassName?: string
}

type FooterText = {
  nav: Record<string, string>
  links: Record<string, string>
}

type FooterListItemProps = {
  route: string
  text: string
  activeRoute: (basePath: string) => boolean
}

type ContactsLinksProps = {
  links: Record<string, string>
  contactsData: {
    email: string
    instagram: string
    facebook: string
  }
}

const Footer = ({ className, navClassName }: FooterProps) => {
  const { isSignedIn } = useAuth()
  const pathname = usePathname()
  const text = useText().text.footer as FooterText

  const activeRoute = (basePath: string) => {
    if (basePath === pathname) return true
    if (basePath === "/") return false

    if (pathname !== "/") {
      const trimmedPathname = pathname?.slice(1)
      const trimmedBasePath = basePath?.slice(1)
      return trimmedPathname?.startsWith(trimmedBasePath)
    }

    return false
  }

  const navList = [
    { name: text.nav.homepage, route: routes.homepage },
    { name: text.nav.courses, route: routes.courses, onlyPublic: true },
    { name: text.nav.academy, route: routes.dashboard, onlyPrivate: true },
    { name: text.nav.masterclass, route: routes.masterclass },
    { name: text.nav.workshops, route: routes.workshops },
    { name: text.nav.contact, route: routes.contact },
    { name: text.nav.support, route: routes.support },
    { name: text.nav.terms, route: routes.terms },
    { name: text.nav.signin, route: routes.signin, onlyPublic: true }
  ]

  return (
    <footer className={cn("bg-black", className)}>
      <nav
        className={cn(
          "text-white px-5 py-10 flex flex-col justify-between w-full md:flex-row sm:px-10 lg:pt-20 lg:px-10 xl:px-24 max-w-[1760px] laptop:mx-auto",
          navClassName
        )}>
        <ul className="grid xm:grid-cols-3 justify-between gap-10 pb-6 sm:pb-2 menu-item">
          {navList.map((item, index) => {
            if (item.onlyPublic && isSignedIn) return null
            if (item.onlyPrivate && !isSignedIn) return null

            return (
              <FooterListItem
                key={index}
                text={item.name}
                route={item.route}
                activeRoute={activeRoute}
              />
            )
          })}
          <li className="w-fit group order-6 sm:order-none">
            <LingoDropdown isFooter={true} />
            <span className=" h-[2px] w-0 bg-white transition-all duration-300 block group-hover:w-1/2" />
          </li>
        </ul>
        <ContactsLinks links={text.links} contactsData={contactsData} />
      </nav>
    </footer>
  )
}

const FooterListItem = ({ route, text, activeRoute }: FooterListItemProps) => {
  return (
    <li className="w-fit">
      <Link href={route} className="group">
        <p className="">{text}</p>
        <div
          className={cn(
            "h-[2px] w-0 bg-white transition-all duration-300 block group-hover:w-full",
            activeRoute(route) && "w-full"
          )}
        />
      </Link>
    </li>
  )
}

const ContactsLinks = ({ links, contactsData }: ContactsLinksProps) => {
  return (
    <div className="flex flex-col self-start gap-4 sm:pt-6 md:pt-0 md:pl-10 lg:pl-0 md:flex-row md:gap-10 md:items-start md:text-right">
      <div>
        <p className="menu-item text-uikit-white-70 pb-2 text-nowrap">{links.contact}</p>
        <a className="underline-offset-4 hover:underline" href="mailto:hello@noism-hairculture.com">
          {contactsData.email}
        </a>
      </div>
      <div>
        <p className="menu-item text-uikit-white-70 pb-4 text-nowrap">{links.follow}</p>
        <div className="flex gap-6">
          <SocialMediaIcon type="instagram" variation="white" />
          <SocialMediaIcon type="facebook" variation="white" />
        </div>
      </div>
    </div>
  )
}

export default Footer
