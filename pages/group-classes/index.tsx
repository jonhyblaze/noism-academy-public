import Link from "next/link"
import Hero, { type HeroMediaType } from "@/components/Blocks/Hero"
import Button from "@/components/UI/Button"
import ShowcaseGrid from "@/components/Blocks/ShowcaseGrid"
import CTAPanel from "@/components/Blocks/CTAPanel"
import SplitLayout from "@/components/Blocks/SplitLayout"
import CardList from "@/components/Blocks/CardList"
import FAQ from "@/components/FAQ/FAQ"
import CTA from "@/components/UI/CTA"
import routes from "@/data/routes"
import { workshopsImg } from "@/data/images"
import { useText } from "@/hooks/useText"
import { apolloClient } from "@/lib/apollo-client"
import { GET_WORKSHOPS_PAGE } from "@/lib/queries"
import type { LandingPage } from "@/types/models"
import {
  ProductsList,
  AltTeacher,
  CarouselWrapper,
  Graduates
} from "@/components/Workshops/WorkshopElements"
import { SEOHead } from "@/components/SEO/SEOHead"
import { cn } from "@/lib/utils"

export const getStaticProps = async () => {
  try {
    const pageResult = await apolloClient.query({
      query: GET_WORKSHOPS_PAGE
    })

    return {
      props: {
        page: pageResult.data?.landingPage
      },
      revalidate: 3600 * 12
    }
  } catch (error) {
    console.error("Error fetching landing page:", error)
    return {
      props: {
        page: null
      }
    }
  }
}

type PageProps = {
  page: LandingPage
}

export default function WorkshopsPage({ page }: PageProps) {
  const text = useText().text.workshops
  const contactLinkText = useText().text.contactLink

  const teacher = {
    title: page.teacher?.altTitle ?? "",
    bio: page.teacher?.altBio ?? "",
    image: page.teacher?.altPhoto?.url ?? "",
    alt: page.teacher?.name ?? ""
  }

  const heroMedia: HeroMediaType = {
    src: workshopsImg.hero.poster,
    type: "image",
    alt: "Hairstylist working",
    className: "scale-110 object-[_55%] md:object-center md:scale-100"
  }

  return (
    <>
      <SEOHead
        title="Group Classes"
        description="Explore in-person group classes by NOISM Academy. Hands-on education experiences for professionals seeking to refine their techniques."
        url={routes.workshops}
        type="website"
      />
      <main>
        <Hero media={heroMedia}>
          <>
            <p className="font-italic text-uikit-dark-green text-[56px] lg:text-[80px]">{text.hero.label}</p>
            <h1 className="h1 text-balance py-4 max-w-[980px]">{text.hero.title}</h1>
            <p className="subtitle pb-6 lg:pb-10 max-w-[640px]">{text.hero.subtitle}</p>
            <a href="#group-classes-list" className="w-full">
              <Button variation="solid-white" className="w-full sm:w-72">
                {text.hero.button}
              </Button>
            </a>
          </>
        </Hero>
        <ProductsList
          id="group-classes-list"
          title={text.classes.title}
          button={text.classes.button}
          products={page.workshops ?? []}
        />
        <ShowcaseGrid
          text={text?.showcase}
          imagePositions={{
            0: "lg:object-[center_28%] lg:group-hover:scale-[1.05]",
            1: "lg:object-[center_30%] lg:group-hover:scale-[1.05]",
            2: "lg:object-[center_0%] object-[center_0%] lg:group-hover:scale-[1.05]"
          }}
        />
        <CTA role="call-to-action" variant="full-black" text={text.ctaOne} link={"#group-classes-list"} />
        <CardList text={text?.steps} variation="fancy" className="px-5 py-10 md:p-10 xl:px-34 xl:py-30" />
        <SplitLayout
          render={CTAPanel}
          text={text.expectations}
          link="#group-classes-list"
          image={workshopsImg.expectations}
          imageOrder={0}
          imageResolution={800}
        />
        {page.carousel && <CarouselWrapper title={text.carousel.title} carousel={page.carousel.media} />}
        {page.graduates && <Graduates text={page.graduates} title={text.graduates.title} />}
        <AltTeacher teacher={teacher} />
        <div className={cn("bg-wild-sand-50 xl:px-20", !page.faq && "hidden")}>
          <FAQ
            qaList={Array.isArray(page.faq?.workshopsFaq) ? page.faq?.workshopsFaq : []}
            className="2xl:px-40"
          />
        </div>
        <section className="bg-black">
          <SplitLayout
            variation="default"
            className="bg-black text-white"
            text=""
            render={() => (
              <article className="pt-5 py-2 md:pr-10 xl:pr-20">
                <h5 className="italic-title text-[36px] pb-2 lg:text-[48px] xl:text-[64px] lg:pb-4 whitespace-nowrap">
                  {text.masterclass.label}
                </h5>
                <h3 className="h3 pb-4">{text.masterclass.title}</h3>
                <p className="subtitle pb-6 xl:pb-10">{text.masterclass.body}</p>
                <Link href={routes.masterclass}>
                  <Button variation="solid-white" className="w-full md:w-80">
                    {text.masterclass.button}
                  </Button>
                </Link>
              </article>
            )}
            image={workshopsImg.masterclass}
            imageOrder={1}
            imageResolution={1200}
          />
        </section>
        <CTA text={contactLinkText} variant="dark" link={routes.contact} />
      </main>
    </>
  )
}
