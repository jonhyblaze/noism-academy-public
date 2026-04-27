import Image from "next/image"
import Link from "next/link"
import Label from "@/components/UI/Label"
import Button from "@/components/UI/Button"
import MediaCarousel from "@/components/Carousel/MediaCarousel"
import { cn } from "@/lib/utils"
import { monthMap } from "@/data/maps"
import { Quote } from "lucide-react"
import { Asset, MediaItem } from "@/types/media"
import { Graduate, List, ListItem } from "@/types/models"
import { Workshop, Masterclass } from "@/types/product"
import { Event } from "@/types/models"
import { CardBodyType, CardLabelsType, CardLayoutType, ProductCardType } from "./types/card-types"
import { formatPrice } from "@/lib/helpers"
import routes from "@/data/routes"

export const ProductsList = ({
  id,
  title,
  button,
  products
}: {
  id: string
  title: string
  button: string
  products: (Workshop | Masterclass)[]
}) => {
  return (
    <section id={id} className="bg-wild-sand-50 px-5 py-8 md:px-10 md:py-20 xl:px-32 xl:py-30">
      <div className="max-w-[1600px] 2xl:mx-auto">
        <h3 className="h3 pb-6 lg:pb-10">{title}</h3>
        <ul className="grid grid-cols-1 gap-8">
          {products.map((product: Workshop | Masterclass) => {
            const routesMap = {
              masterclass: routes.masterclass,
              workshop: routes.workshops
            }
            const actualPathname = routesMap[product.productType]
            return (
              <ProductCard key={product.id} product={product} pathname={actualPathname} button={button} />
            )
          })}
        </ul>
      </div>
    </section>
  )
}

const ProductCard = ({ product, bg, className, button, pathname }: ProductCardType) => {
  const formattedPrice = product.price ? formatPrice(product.price, product.currency) : null
  const durationInDays = Math.round(product.duration / 24)
  const compturedDuration = `${durationInDays} ${product.duration > 24 ? "Days" : "Day"}`

  const labels = {
    format: product.productFormat === "inPerson" ? "In-Person" : product.productFormat,
    duration: durationInDays > 0 ? compturedDuration : undefined,
    sale: product.priceState === "sale",
    free: product.priceState === "free",
    fresh: new Date(product.createdAt) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
  }

  return (
    <CardLayout className={className} slug={`${pathname}/${product?.slug}`}>
      <CardCover imageUrl={product.thumbnail.url} />
      <div
        className={cn(
          "p-4 bg-white flex flex-col w-full justify-center md:p-8 xl:px-16 xl:py-10 group-hover",
          bg && `$bg-{bg}`
        )}>
        <CardHeader labels={labels} />
        <CardBody title={product.title} body={product.subtitle} slug={`${pathname}/${product?.slug}`} />
        <CardFooter button={button} price={formattedPrice} />
      </div>
    </CardLayout>
  )
}

const CardLayout = ({ children, className, slug }: CardLayoutType) => (
  <Link
    className={cn("flex flex-col w-full lg:flex-row hover:cursor-pointer group", className)}
    role="link"
    href={slug}>
    {children}
  </Link>
)

const CardHeader = ({ labels }: { labels: CardLabelsType }) => (
  <div className="flex gap-2 flex-wrap md:flex-nowrap md:justify-between">
    <div className="flex gap-2 flex-wrap">
      <Label>{labels.format}</Label>
      {labels.duration && <Label>{labels.duration}</Label>}
    </div>
    <div className={cn("flex gap-2")}>
      {labels.fresh && (
        <Label variation="pink" className="inline-flex">
          New
        </Label>
      )}
      {labels.sale && (
        <Label variation="orange" className="inline-flex">
          Sale
        </Label>
      )}
      {labels.free && (
        <Label variation="green" className="inline-flex">
          Free
        </Label>
      )}
    </div>
  </div>
)

const CardBody = ({ title, body }: CardBodyType) => {
  return (
    <div className="flex flex-col h-full pb-10">
      <h4 className="h5 pt-4 pb-2 font-medium-extended lg:no-underline lg:group-hover:underline lg:group-hover:underline-offset-4 lg:transition-all lg:duration-300">
        {title}
      </h4>
      <p className="body-l laptop:max-w-screen-lg">{body}</p>
    </div>
  )
}

const CardCover = ({ imageUrl }: { imageUrl: string }) => {
  return (
    <div className="relative overflow-hidden flex-shrink-0 flex-grow-0 w-full lg:w-[300px]">
      <Image
        src={imageUrl}
        width={500}
        height={500}
        quality={75}
        alt="Product cover"
        className={cn("w-full md:h-full object-cover lg:group-hover:scale-105 transition-all duration-300")}
      />
    </div>
  )
}

export const CardFooter = ({ button, price }: { price: string | null; button: string }) => {
  return (
    <div className="flex flex-col justify-start gap-4 pb-4 text-button sm:flex-row sm:items-center sm:justify-between">
      {price && <span>{price}</span>}
      <Button className={cn("menu-item w-full sm:w-auto")} variation="outline-black">
        {button}
      </Button>
    </div>
  )
}

export const AltTeacher = ({ teacher }: { teacher: Record<"title" | "bio" | "image" | "alt", string> }) => {
  return (
    <section className="bg-black">
      <div className="flex flex-col-reverse items-center gap-10 xl:flex-row xl:gap-20 px-5 py-10 md:px-10 xl:pt-28 xl:pb-20 xl:px-32 2xl:max-w-[1800px] 2xl:mx-auto">
        <div className="max-w-[400px]">
          <Image src={teacher.image} width={600} height={800} alt={teacher.alt} />
        </div>
        <article className="flex flex-col items-center text-center xl:items-start xl:text-left lg:w-[680px]">
          <h2 className="font-italic text-uikit-dark-green pb-5 text-[48px] lg:text-[64px] xl:max-w-[300px]">
            {teacher.title}
          </h2>
          <p className="text-white text-lg font-light">{teacher.bio}</p>
        </article>
      </div>
    </section>
  )
}

export const CarouselWrapper = ({ title, carousel }: { title: string; carousel: Asset[] }) => {
  const formattedCarousel: MediaItem[] = carousel.map((item) => {
    return {
      url: item.url,
      mimeType: item.mimeType
    }
  })

  return (
    <section className="bg-wild-sand-50 py-8 lg:py-20">
      <div className="max-w-[1800px] mx-auto">
        <h2 className="h2 text-center pb-6 lg:pb-10">{title}</h2>
        <MediaCarousel media={formattedCarousel} />
      </div>
    </section>
  )
}

export const Graduates = ({ title, text }: { title: string; text: Graduate[] }) => {
  return (
    <section className="px-5 py-10 md:px-10 xl:pt-20 xl:pb-28 xl:px-28 2xl:max-w-[1800px] 2xl:mx-auto">
      <h2 className="h2 text-center pb-10 xl:pb-20">{title}</h2>
      <ul className="flex flex-col justify-center gap-5 lg:flex-row xl:gap-10">
        {text.map((grad, index) => (
          <li
            key={index}
            className="aspect-[9/12]  flex flex-col justify-end"
            style={{
              backgroundImage: `linear-gradient(to top, rgba(0, 0, 0, 0.77), transparent), url(${grad.photo.url})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat"
            }}>
            <div className="flex flex-col justify-start items-start gap-4 text-white m-6">
              <Quote className="w-6 h-6 rotate-180" />
              <p className="text-lg font-light">{grad.testimonials}</p>
              <p className="text-lg font-light text-[#c1fd81]">{grad.firstName}</p>
              <p className="text-lg font-light text-white/70">{grad.salon}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export const Curriculum = ({ curriculum }: { curriculum: List }) => {
  const renderHeader = (title: string, index: number) => {
    return (
      <header className="flex flex-row-reverse justify-between gap-4 md:gap-10 md:flex-row">
        <h6 className="italic-title h-fit text-black whitespace-nowrap text-[24px] lg:text-[28px]">
          Day {index + 1}
        </h6>
        <h4 className="h4 h-fit pb-4 md:pb-0">{title}</h4>
      </header>
    )
  }
  const renderList = (list: ListItem[]) => {
    return (
      <ol className="flex flex-col gap-4 md:w-6/12 lg:w-5/12 pr-6 2xl:w-4/12">
        {list &&
          list.map((item, index) => (
            <li key={item.title + index} className="inline-flex">
              <span className="text-[8px] pr-3 pt-1.5 ">&#9632;</span>
              <p className="body-l">{item.title}</p>
            </li>
          ))}
      </ol>
    )
  }

  return (
    <section className="bg-wild-sand-50 px-5 py-10 md:px-10 md:py-20 xl:px-32">
      <div className="max-w-[1600px] 2xl:mx-auto">
        <h5 className="menu-item pb-4 text-[12px] lg:text-[14px]">{curriculum.subtitle}</h5>
        <h3 className="h3 pb-6 lg:pb-10">{curriculum.title}</h3>
        <ul className="flex flex-col gap-6">
          {curriculum.listItem.map((item, index) => {
            return (
              <div
                key={item.title + index}
                className="flex flex-col md:flex-row justify-between border-t-[1px] border-black pt-6">
                {renderHeader(item.title, index)}
                {renderList(item.subList ?? [])}
              </div>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export const UpcomingEvents = ({
  upcomingEvents,
  button,
  className,
  onEventSelect
}: {
  upcomingEvents: Event[]
  button: string
  className?: string
  onEventSelect: (event: string) => void
}) => {
  const renderEvent = (item: Event, key: string) => {
    const dateObject = new Date(item.dates[0])
    const totalDays: number = item.dates.length

    const formattedDates = {
      startDate: dateObject.getDate(),
      month: monthMap[dateObject.getMonth()],
      endDate: new Date(item.dates[totalDays - 1]).getDate(),
      year: dateObject.getFullYear()
    }

    const eventString = `${item.location} - ${formattedDates.month} ${formattedDates.startDate}-${formattedDates.endDate}, ${formattedDates.year}`

    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, eventValue: string) => {
      e.preventDefault()
      onEventSelect(eventValue)
      document.getElementById("group-class-form")?.scrollIntoView({ behavior: "smooth" })
    }

    return (
      <li
        key={key}
        className={cn(
          "bg-white grid items-center w-full p-5 gap-4 md:gap-3 md:p-10 lg:grid-cols-4",
          className
        )}>
        <div className="flex gap-4 items-center">
          <span className="italic-title text-black text-2xl">
            {formattedDates.startDate}-{formattedDates.endDate}
          </span>
          <span className="h5 text-xl xl:text-2xl">{formattedDates.month}</span>
        </div>
        <p className="h5 text-xl xl:text-2xl">{item.location}</p>
        <p className="h5 text-xl xl:text-2xl">{formatPrice(item.price, item.currency)}</p>
        <a href="#group-class-form" onClick={(e) => handleClick(e, eventString)}>
          <Button className="text-nowrap w-full xl:w-64" variation="outline-black">
            {button}
          </Button>
        </a>
      </li>
    )
  }

  return (
    <section className="bg-wild-sand-50 px-5 py-10 md:px-10 md:py-20 xl:px-32" id="upcoming-group-classes">
      <div className="max-w-[1280px] 2xl:mx-auto">
        <h3 className="h3 pb-10">Upcoming group classes</h3>
        <ul className="flex flex-col gap-6">
          {upcomingEvents.map((item: Event) => renderEvent(item, item.id))}
        </ul>
      </div>
    </section>
  )
}
