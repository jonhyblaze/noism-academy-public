import { FC } from "react"
import { FacebookSVG, InstagramSVG, WhatsAppSVG, SVGProps } from "@/components/svg/SocialMediaSVG"
import { Globe, LucideProps } from "lucide-react"
import contactsData from "@/data/contact-data"

type SocialMediaName = "instagram" | "facebook" | "website" | "whatsapp"
type IconComponentType = FC<LucideProps & { className?: string }> | FC<SVGProps>

type SocialMediaIconProps = {
  type: SocialMediaName
  variation?: "black" | "white"
  link?: string
  size?: number
  className?: string
  svgClassName?: string
}

export const SocialMediaIcon: FC<SocialMediaIconProps> = ({
  type,
  link,
  variation = "black",
  size = 24
}) => {
  const variations = {
    black: {
      anchor:
        "ring-1 ring-black p-2 rounded-full transition-all duration-300 ease-in group hover:bg-black",
      svg: "group-hover:fill-white"
    },
    white: {
      anchor:
        "ring-1 ring-white p-2 rounded-full transition-all duration-300 ease-in group hover:bg-white",
      svg: "group-hover:fill-black"
    }
  }

  const iconMap: Record<SocialMediaName, IconComponentType> = {
    instagram: InstagramSVG,
    facebook: FacebookSVG,
    website: Globe,
    whatsapp: WhatsAppSVG
  }

  const Icon = iconMap[type]

  return (
    <a
      href={link || contactsData[type]}
      target="_blank"
      rel="noreferrer"
      className={variations[variation].anchor}>
      <Icon size={size} className={variations[variation].svg} />
    </a>
  )
}

export default SocialMediaIcon
