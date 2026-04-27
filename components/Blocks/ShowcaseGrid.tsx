import Image from "next/image"
import { ArrowSVG } from "@/components/svg/ArrowSVG"
import { cn } from "@/lib/utils"

type Tile = {
  title?: string
  body?: string
  image: string
}
export type TilesMap = Record<string, Tile>

type TextShape = {
  title?: string
  body?: string
  tiles: TilesMap
}
type BaseProps = {
  links?: string[]
  imagePositions?: Record<number, string>
  variation?: "tight" | "loose" | "default"
}

// --- PropTypes ---
type ShowcaseGridProps = BaseProps & {
  text: TextShape
  className?: string
}

type TilesProps = BaseProps & {
  tiles: TilesMap
}

const ShowcaseGrid = ({
  text,
  className,
  links,
  imagePositions,
  variation = "default"
}: ShowcaseGridProps) => {
  const variations = {
    tight: "tight",
    loose: "loose",
    default: "default"
  } as const

  return (
    <section
      className={cn(
        "px-5 pt-8 pb-6 md:px-10 md:py-20 xl:px-28 xl:pt-20 xl:pb-40 max-w-[1800px] 2xl:mx-auto text-center",
        className
      )}>
      <h3 className="h3 lg:w-3/4 mx-auto">{text.title}</h3>
      <p className={cn("py-4 subtitle block", !text.body && "hidden")}>{text.body}</p>
      <Tiles
        tiles={text.tiles}
        links={links}
        imagePositions={imagePositions}
        variation={variations[variation ?? "default"]}
      />
    </section>
  )
}

const Tiles = ({ tiles, links, imagePositions, variation }: TilesProps) => {
  const computedPositions = imagePositions
    ? imagePositions
    : {
        0: "lg:object-[center_28%] lg:group-hover:scale-[1.1]",
        1: "lg:object-[center_30%] lg:group-hover:scale-[1.21]",
        2: "lg:object-[center_0%] object-[center_0%] lg:group-hover:scale-[1.35]"
      }

  const length = Object.keys(tiles).length

  return (
    <div
      className={cn(
        "grid md:grid-cols-3 gap-6 md:gap-4 text-left text-white",
        length < 3 && "md:grid-cols-2 md:gap-6",
        variation === "default" && "pt-10 md:pt-16",
        variation === "tight" && "pt-6 md:pt-8 lg:pt-12"
      )}>
      {Object.values(tiles).map((tile, index) =>
        links ? (
          <a
            key={index}
            target="_black"
            href={links[index]}
            className={cn(
              "flex flex-col items-start md:gap-4 group",
              index % 2 === 1 && "md:flex-col-reverse justify-end",
              length < 3 && "md:gap-6"
            )}>
            <div className="bg-black p-5 sm:p-10 w-full">
              <div className="flex items-center gap-2 pb-1">
                <h5
                  className={cn(
                    "h5 lg:group-hover:underline-offset-4 lg:group-hover:underline decoration-white",
                    !links && "text-[18px] tracking-normal"
                  )}>
                  {tile.title}
                </h5>
                <ArrowSVG className="w-6 h-6 rotate-[145deg] lg:group-hover:rotate-180 lg:transition-all lg:duration-200" />
              </div>
              <p className="body-m">{tile.body}</p>
            </div>
            <div className="overflow-hidden w-full h-full">
              <Image
                src={tile.image}
                alt={tile.title ?? "Image"}
                width={600}
                height={600}
                loading="lazy"
                className={cn(
                  `w-full h-full object-cover overflow-hidden lg:duration-2000 lg:transition-all ${computedPositions[index]}`,
                  length < 3 && "max-h-[640px] object-[100%_10%]"
                )}
              />
            </div>
          </a>
        ) : (
          <div
            key={index}
            className={cn(
              "flex flex-col-reverse items-start md:gap-4",
              index % 2 === 1 && "md:flex-col justify-end",
              length < 3 && "md:gap-6 h-fit"
            )}>
            <div className="bg-black p-5 sm:p-10 w-full">
              <div className="flex items-center gap-2 pb-1">
                <h5 className="h5 text-[18px] tracking-normal">{tile.title}</h5>
              </div>
              <p className="body-m">{tile.body}</p>
            </div>
            <div className="overflow-hidden w-full h-full">
              <Image
                src={tile.image}
                alt={tile.title ?? "Image"}
                width={600}
                height={600}
                object-cover="true"
                loading="lazy"
                className={cn(
                  "w-full h-full object-cover overflow-hidden",
                  length < 3 && "max-h-[640px] object-[100%_10%]"
                )}
              />
            </div>
          </div>
        )
      )}
    </div>
  )
}

export default ShowcaseGrid
