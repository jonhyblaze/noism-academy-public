import Image from "next/image"

const GridGallery = ({ className, images } : {
  className?:string
  images: string[]
}) => {
  return (
    <section className={className}>
      <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-3">
        {images.map((image) => (
          <div key={image}>
            <Image
              src={image}
              width={500}
              height={500}
              loading="lazy"
              alt={"gallery image"}
              className="object-cover w-full h-auto aspect-[2/3] object-[50%_15%] xl:h-[575px]"
            />
          </div>
        ))}
      </div>
    </section>
  )
}

export default GridGallery
