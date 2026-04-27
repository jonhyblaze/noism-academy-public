import Link from "next/link"
import Hero from "@/components/Blocks/Hero"
import Button from "@/components/UI/Button"
import TeacherBio from "@/components/Blocks/TeacherBio"
import SplitLayout from "@/components/Blocks/SplitLayout"
import FAQ from "@/components/FAQ/FAQ"
import CheckList from "@/components/Blocks/CheckList"
import MasterclassForm from "@/components/Form/MasterclassForm"
import InfoPanel from "@/components/Blocks/InfoPanel"
import CTAMasterclass from "@/components/Blocks/CTAMasterclass"
import { ProductsList } from "@/components/Workshops/WorkshopElements"
import { Showcase } from "@/pages/index"
import { useText } from "@/hooks/useText"
import { useMediaQuery } from "@/hooks/useMediaQuery"
import { apolloClient } from "@/lib/apollo-client"
import { masterclassImages } from "@/data/images"
import { GET_1_ON_1_MASTERCLASS_PAGE } from "@/lib/queries"
import type { LandingPage } from "@/types/models"
import CTA from "@/components/UI/CTA"
import routes from "@/data/routes"
import { SEOHead } from "@/components/SEO/SEOHead"

export const getStaticProps = async () => {
  try {
    const pageResult = await apolloClient.query({
      query: GET_1_ON_1_MASTERCLASS_PAGE
    })

    return {
      props: {
        page: pageResult.data?.landingPage
      }
    }
  } catch (error) {
    console.error("Error fetching 1:1 masterclass landingPage", error)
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

export default function MasterlassPage({ page }: PageProps) {
  const isMobile = useMediaQuery("(max-width: 767px)")
  const masterclass = useText().text.masterclass
  const contactLinkText = useText().text.contactLink

  const formattedDoubleChecklist = {
    list: [
      { title: page.doubleBulletList?.[0]?.title ?? "", list: page.doubleBulletList?.[0].listItem ?? [] },
      { title: page.doubleBulletList?.[1]?.title ?? "", list: page.doubleBulletList?.[1].listItem ?? [] }
    ]
  }

  const formatOptions =
    page.masterclasses?.map((m) => ({
      label: m.title,
      value: m.title
    })) ?? []

  return (
    <>
      <SEOHead
        title="1-on-1 Masterclass"
        description="Private one-on-one masterclasses tailored to your personal goals. Work directly with NOISM Academy founders to elevate your craft."
        url={routes.masterclass}
        type="website"
      />
      <main>
        <Hero
          media={{
            src: masterclassImages.hero.poster ?? "/img/1-on-1-hero.webp",
            type: "image",
            alt: "Hairstylist working",
            className: "scale-100 object-[_50%] md:object-center md:scale-100"
          }}>
          <>
            <p className="font-italic leading-normal text-uikit-dark-green text-[36px] se:text-[44px] lg:text-[80px]">
              {page.hero?.label ?? "1:1 Masterclass"}
            </p>
            <h1 className="h1 py-4 max-w-[1040px]">{page.hero?.title}</h1>
            <p className="subtitle pb-6 max-w-[720px]">{page.hero?.subtitle}</p>
            <a href={`#${page.hero?.button?.slug ?? "masterclass-list"}`} className="w-full">
              <Button variation="solid-white" className="w-full sm:w-fit">
                {page.hero?.button?.title ?? "Pick Masterclass"}
              </Button>
            </a>
          </>
        </Hero>
        <Showcase
          meta="About"
          title={page.about?.title ?? ""}
          body={page.about?.body ?? []}
          image={page.about?.cover?.url ?? ""}
          order="default"
        />
        <ProductsList
          id="masterclass-list"
          title="Private Class Formats"
          button="Learn more"
          products={page.masterclasses ?? []}
        />
        <InfoPanel list={page.showcase} className="max-w-screen-2xl 2xl:px-0 2xl:mx-auto" />
        <SplitLayout
          image={page.bulletList?.cover?.url ?? ""}
          className="bg-wild-sand-50 w-full place-items-start md:place-items-center"
          text=""
          imageOrder={1}
          render={() => (
            <>
              <h3 className="h3 pb-6 md:pt-4 md:pb-10 lg:pt-0 ">{page.bulletList?.title}</h3>
              <ul className="flex flex-col gap-6 md:gap-8 xl:gap-10">
                {page.bulletList?.listItem.map((item: { title: string }) => (
                  <li key={item.title} className="inline-flex items-center gap-4">
                    <span className="italic-title text-xl text-lime-500">✔</span>
                    <p className="light body-l xl:text-xl">{item.title}</p>
                  </li>
                ))}
              </ul>
            </>
          )}
        />
        <CheckList
          bulletType="square-disc"
          order="mobile-reversed"
          colorScheme="bw"
          text={formattedDoubleChecklist}
        />
        <section className="bg-wild-sand-50">
          <SplitLayout
            image={page.featuredProduct?.cover?.url}
            className="w-full place-items-start md:place-items-center"
            text=""
            imageOrder={1}
            render={() => (
              <>
                <article className="pt-5 py-2 md:pr-10 xl:pr-20">
                  <h5 className="menu-item">{page.featuredProduct?.subtitle}</h5>
                  <h3 className="h3 pb-4">{page.featuredProduct?.title}</h3>
                  {page.featuredProduct?.body?.map((paragraph) => (
                    <p key={paragraph} className="subtitle pb-6 xl:pb-10">
                      {paragraph}
                    </p>
                  ))}
                  <Link
                    href={
                      `${routes.masterclass}/${page.featuredProduct?.button?.slug}` ||
                      `${routes.masterclass}/fully-customized-1-on-1-training`
                    }>
                    <Button variation="outline-black" className="w-full md:w-80">
                      {page.featuredProduct?.button?.title}
                    </Button>
                  </Link>
                </article>
              </>
            )}
          />
        </section>
        {page.cta && (
          <section className="bg-black text-white ">
            <CTAMasterclass
              className=" px-5 sm:px-10 py-12 lg:px-34 lg:py-30 max-w-[1536px] 2xl:mx-auto"
              cta={page.cta}
            />
          </section>
        )}
        {page.teacher && (
          <SplitLayout
            render={TeacherBio}
            text={page.teacher}
            image={page.teacher?.photo?.url}
            variation="default"
            imageOrder={isMobile ? 1 : 2}
          />
        )}
        <div className="bg-wild-sand-50">
          <FAQ
            qaList={Array.isArray(page.faq?.masterclassFaq) ? page.faq.masterclassFaq : []}
            className="2xl:px-40"
          />
        </div>
        <MasterclassForm contactInfo={masterclass.form.contactCard} formatOptions={formatOptions} />
        <CTA text={contactLinkText} variant="dark" link={routes.contact} />
      </main>
    </>
  )
}
