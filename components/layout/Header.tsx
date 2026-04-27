import Button from "@/components/UI/Button"
import Link from "next/link"
import LingoDropdown from "@/components/UI/LingoDropdown"
import WithUnderline from "@/components/UI/WithUnderline"
import Help from "@/components/svg/Support"
import Userpic from "@/components/svg/Userpic"
import routes from "@/data/routes"
import { useText } from "@/hooks/useText"
import { cn } from "@/lib/utils"
import { useState, useEffect, ReactNode } from "react"
import { usePathname } from "next/navigation"
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock"
import { motion, AnimatePresence } from "framer-motion"
import { SignedOut, SignedIn, UserButton, useAuth } from "@clerk/nextjs"
import { NoismLogotype } from "@/components/svg/NoismLogotype"
import { setTimeout } from "timers"

const clerkUserButtonAppearance = {
  elements: {
    rootBox: "opacity-0 absolute inset-0 top-0 z-30 w-6 h-6",
    userButtonPopoverCard: "rounded-none",
    userButtonPopoverMain: "rounded-none",

  },
  layout: {
    unsafe_disableDevelopmentModeWarnings: true
  }
}

type HeaderText = {
  nav: Record<string, string>
  button: string
}

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [hasMounted, setHasMounted] = useState(false)
  const pathname = usePathname()
  const { isSignedIn } = useAuth()
  const text = useText().text.header

  useEffect(() => setHasMounted(true), [])
  if (!hasMounted) return null

  const cleanPath = pathname?.replace(/\/+$/, "") || "" // Remove trailing slashes

  const isLandingPage = [
    cleanPath === routes.homepage,
    cleanPath.startsWith(routes.masterclass),
    cleanPath.startsWith(routes.workshops),
    cleanPath === ""
  ].some(Boolean)

  const toggleMenu = () => {
    setIsOpen((prev) => !prev)
  }

  const selectMenuItem = () => {
    setTimeout(() => {
      setIsOpen(false)
    }, 750)
  }

  const navMap = {
    signedIn: {
      nav: [
        { name: text.nav.homepage, route: routes.homepage, mobileOnly: true },
        { name: text.nav.academy, route: routes.academy, mobileOnly: false },
        { name: text.nav.workshops, route: routes.workshops, mobileOnly: false },
        { name: text.nav.masterclass, route: routes.masterclass, mobileOnly: false },
        { name: text.nav.contact, route: routes.contact, mobileOnly: false },
        { name: text.nav.support, route: routes.support, mobileOnly: true }
      ]
    },
    signedOut: {
      nav: [
        { name: text.nav.homepage, route: routes.homepage, mobileOnly: true },
        { name: text.nav.courses, route: routes.courses, mobileOnly: false },
        { name: text.nav.workshops, route: routes.workshops, mobileOnly: false },
        { name: text.nav.masterclass, route: routes.masterclass, mobileOnly: false },
        { name: text.nav.contact, route: routes.contact, mobileOnly: false },
        { name: text.nav.join, route: routes.signin, mobileOnly: true }
      ]
    }
  }

  const actualNav = isSignedIn ? navMap.signedIn.nav : navMap.signedOut.nav

  return (
    <header className={cn("text-black w-full bg-transparent", isLandingPage && " text-white absolute")}>
      <DesktopNav text={text} pathname={pathname} isLandingPage={isLandingPage} actualNav={actualNav} />
      <MobileNav isLandingPage={isLandingPage} isOpen={isOpen} toggleMenu={toggleMenu}>
        <MobileMenu
          actualNav={actualNav}
          text={text}
          pathname={pathname}
          isOpen={isOpen}
          isLandingPage={isLandingPage}
          selectMenuItem={selectMenuItem}
        />
      </MobileNav>
    </header>
  )
}

type NavItem = {
  name: string
  route: string
  mobileOnly: boolean
}

type DesktopNavProps = {
  text: HeaderText
  pathname: string
  isLandingPage?: boolean
  actualNav: NavItem[]
}

const DesktopNav = ({ text, pathname, isLandingPage, actualNav }: DesktopNavProps) => {
  return (
    <nav
      className={cn(
        "hidden menu-item xl:flex w-full justify-between items-center px-5 py-4 xl:px-24 max-w-[1760px] laptop:mx-auto",
        isLandingPage && "relative z-20 max-w-[1790px]"
      )}>
      <ul className="flex justify-between gap-10 items-center">
        <li>
          <Link href={routes.homepage}>
            <NoismLogotype color={isLandingPage ? "white" : "black"} />
          </Link>
        </li>
        {actualNav.map((item) => {
          if (item.mobileOnly) return null
          return (
            <NavItem
              key={item.name}
              color={isLandingPage ? "white" : "black"}
              link={item.route}
              isOpen={false}
              isActive={item.route === "/" ? pathname === "/" : pathname?.startsWith(item.route)}
              isLandingPage={isLandingPage}>
              {item.name}
            </NavItem>
          )
        })}
      </ul>

      <ul className="flex justify-between items-center gap-6">
        <WithUnderline
          color={isLandingPage ? "white" : "black"}
          htmlTag="li"
          underlineWidth="half"
          isActive={false}>
          <LingoDropdown />
        </WithUnderline>

        <li className="flex gap-3">
          <SignedOut>
            <Link href={routes.signin}>
              {isLandingPage ? (
                <Button variation="outline-white" className="menu-item hover:bg-white hover:text-black">
                  {text.button}
                </Button>
              ) : (
                <Button variation="outline-black" className="menu-item">
                  {text.button}
                </Button>
              )}
            </Link>
          </SignedOut>
          <SignedIn>
            <Link href={routes.support}>
              <Help className="h-7x w-7 rounded-full hover:cursor-pointer hover:bg-black hover:fill-white hover:text-black" />
            </Link>
            <div className="relative rounded-full group">
              <Userpic className="h-7 w-7 rounded-full  group-hover:fill-white  group-hover:text-black group-hover:bg-black" />
              <UserButton appearance={clerkUserButtonAppearance} />
            </div>
          </SignedIn>
        </li>
      </ul>
    </nav>
  )
}

type MobileNavProps = {
  isLandingPage: boolean
  isOpen: boolean
  toggleMenu: () => void
  children: ReactNode
}

const MobileNav = ({ isLandingPage, isOpen, toggleMenu, children }: MobileNavProps) => {
  return (
    <nav className="flex menu-item w-full justify-between px-4 py-2 xl:hidden">
      <div className="flex justify-between w-full items-center">
        <Link href={routes.homepage} className="z-20 opaque-landscape-to-md">
          <NoismLogotype height={64} width={144} color={isLandingPage ? "white" : "black"} />
        </Link>
        <BurgerBtn isOpen={isOpen} toggleMenu={toggleMenu} isLandingPage={isLandingPage} className="z-40" />
      </div>
      {children}
    </nav>
  )
}

type MenuProps = {
  text: HeaderText
  pathname: string
  isLandingPage: boolean
  isOpen: boolean
  selectMenuItem: () => void
  actualNav: NavItem[]
}

const MobileMenu = ({ actualNav, pathname, isLandingPage, isOpen, selectMenuItem }: MenuProps) => {
  useBodyScrollLock(isOpen)

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.nav
          key="mobile-menu"
          className={cn(
            "fixed inset-0 flex flex-col justify-center items-center bg-wild-sand-50 z-20 xl:hidden"
          )}
          style={{
            margin: 0,
            padding: 0,
            overflow: "hidden"
          }}
          initial={{ x: "100%" }}
          animate={{
            x: 0,
            transition: {
              duration: 0.25,
              ease: "easeInOut"
            }
          }}
          exit={{
            x: "100%",
            transition: {
              duration: 0.18,
              ease: "easeIn"
            }
          }}>
          <ul className="flex flex-col gap-7 se:gap-9 xs:gap-10 sm:gap-12 uppercase h5 text-black text-center items-center">
            {actualNav.map((item) => (
              <NavItem
                key={item.name}
                color="black"
                link={item.route}
                isOpen={false}
                selectMenuItem={selectMenuItem}
                isActive={item.route === "/" ? pathname === "/" : pathname?.startsWith(item.route)}
                isLandingPage={isLandingPage}>
                {item.name}
              </NavItem>
            ))}
            <li className="pl-4 xs:pl-5">
              <LingoDropdown />
            </li>
            <SignedIn>
              <li className="relative">
                <Userpic className="h-9 w-9" />
                <UserButton appearance={clerkUserButtonAppearance} />
              </li>
            </SignedIn>
          </ul>
        </motion.nav>
      )}
    </AnimatePresence>
  )
}

type NavItemProps = {
  color?: "white" | "black"
  link: string
  isActive: boolean
  isOpen: boolean
  isLandingPage: boolean | undefined
  children: ReactNode
  selectMenuItem?: () => void
}

const NavItem = ({
  color,
  link = "",
  isActive,
  isOpen,
  isLandingPage,
  children,
  selectMenuItem
}: NavItemProps) => {
  const computedColor = isOpen ? "black" : isLandingPage ? "white" : "black"

  return (
    <li onClick={selectMenuItem}>
      <Link href={link}>
        <WithUnderline color={color || computedColor} isActive={isActive}>
          {children}
        </WithUnderline>
      </Link>
    </li>
  )
}

const BurgerBtn = ({
  className,
  isLandingPage,
  isOpen,
  toggleMenu
}: {
  className?: string
  isLandingPage: boolean
  isOpen: boolean
  toggleMenu: () => void
}) => {
  const getColorFromFill = (condition: boolean) => {
    switch (condition) {
      case true:
        return "white"
      case false:
        return "black"
      default:
        return "black"
    }
  }

  const buttonColor = getColorFromFill(isLandingPage)

  const line1Variants = {
    open: {
      rotate: 45,
      y: 8,
      backgroundColor: "black",
      transition: { duration: 0.3 }
    },
    closed: {
      rotate: 0,
      y: 0,
      backgroundColor: buttonColor,
      transition: { duration: 0.3 }
    }
  }

  const line2Variants = {
    open: {
      opacity: 0,
      backgroundColor: "black",
      transition: { duration: 0.3 }
    },
    closed: {
      opacity: 1,
      backgroundColor: buttonColor,
      transition: { duration: 0.3 }
    }
  }

  const line3Variants = {
    open: {
      rotate: -45,
      y: -6,
      backgroundColor: "black",
      transition: { duration: 0.3 }
    },
    closed: {
      rotate: 0,
      y: 0,
      backgroundColor: buttonColor,
      transition: { duration: 0.3 }
    }
  }

  return (
    <motion.button
      className={`w-6 h-6 flex flex-col justify-center items-center gap-[5px] ${className}`}
      onTap={toggleMenu}
      animate={isOpen ? "open" : "closed"}
      initial="closed"
      style={{
        WebkitTapHighlightColor: "transparent"
      }}>
      <motion.span className="w-6 h-0.5 bg-current block origin-center" variants={line1Variants} />
      <motion.span className="w-6 h-0.5 bg-current block" variants={line2Variants} />
      <motion.span className="w-6 h-0.5 bg-current block origin-center" variants={line3Variants} />
    </motion.button>
  )
}

export default Header
