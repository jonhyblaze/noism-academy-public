import Link from "next/link"
import Button from "@/components/UI/Button"
import Hero from "@/components/Blocks/Hero"
import SplitLayout from "@/components/Blocks/SplitLayout"
import CardList from "@/components/Blocks/CardList"
import Testimonials from "@/components/Testimonials"
import Image from "next/image"
import CTA from "@/components/UI/CTA"
import routes from "@/data/routes"
import { useAuth } from "@clerk/nextjs"
import { useText } from "@/hooks/useText"
import { cn } from "@/lib/utils"
import { apolloClient } from "@/lib/apollo-client"
import { homepageImg } from "@/data/images"
import { GET_PUBLIC_COURSES } from "@/lib/queries"
import { CourseList, CourseListLayout } from "@/components/CourseList/CourseList"
import { SEOHead } from "@/components/SEO/SEOHead"
import type { Course } from "@/types/product"
import type { NextPage } from "next"

export const getStaticProps = async () => {
  try {
    const coursesResult = await apolloClient.query({ query: GET_PUBLIC_COURSES })
    // Perform a deep clone to ensure the array is mutable
    const courses: Course[] = coursesResult.data?.courses
      ? JSON.parse(JSON.stringify(coursesResult.data.courses))
      : []

    const sortedCourses: Course[] = courses.sort((a, b) => {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    })

    const DAY_IN_SECONDS = 86400

    return {
      props: {
        courses: sortedCourses
      },
      revalidate: DAY_IN_SECONDS
    }
  } catch (error) {
    console.error("Error fetching courses:", error)
    return {
      props: {
        courses: []
      }
    }
  }
}

type PageProps = {
  courses: Course[]
}

const HomePage: NextPage<PageProps> = ({ courses }) => {
  const { isSignedIn } = useAuth()
  const text = useText().text.homepage
  const contactLinkText = useText().text.contactLink

  return (
    <>
      <SEOHead
        title="Education for hair artists"
        description="Online courses, in-person group classes and 1-on-1 masterclasses for modern hair artists. Learn with NOISM Academy and elevate your craft."
        type="website"
        url={routes.homepage}
      />
      <main className="flex flex-col">
        <Hero
          media={{
            src: homepageImg.hero.video,
            type: "video",
            fallbackImage: homepageImg.hero.poster,
            alt: "Hair extensions process",
            className: "object-[65%_50%] lg:object-center"
          }}>
          <>
            <p className="text-xs menu-item text-uikit-white-70 se:text-sm">{text.hero.title}</p>
            <h1 className="h1 py-4">
              NOISM <br />
              Academy
            </h1>
            <p className="subtitle pb-6 lg:pb-10 max-w-[575px]">{text.hero.subtitle}</p>
            <Link href={isSignedIn ? routes.academy : routes.courses} className="w-full pb-4">
              <Button variation="solid-white" className="w-full xm:w-80">
                {text.hero.buttons.courses}
              </Button>
            </Link>
            <Link href={routes.workshops} className="w-full">
              <Button variation="outline-white" className="w-full xm:w-80 hover:bg-white hover:text-black">
                {text.hero.buttons.workshops}
              </Button>
            </Link>
          </>
        </Hero>
        <WelcomeToNoism title={text.welcome.title} subtitle={text.welcome.subtitle} />
        <section className="bg-wild-sand-50">
          <SplitLayout
            variation="default"
            className="bg-wild-sand-50"
            text={text.noismway}
            render={() => (
              <article className="py-2 md:pr-10 xl:pr-20">
                <h3 className="h3 pb-4 xl:pb-10">{text.noismway.title}</h3>
                {text.noismway.body.map((paragraph, index) => (
                  <p className={cn("subtitle", index === 0 && "pb-4 xl:pb-6")} key={paragraph}>
                    {paragraph}
                  </p>
                ))}
              </article>
            )}
            image={homepageImg.noismway}
            imageOrder={1}
            imageResolution={1200}
          />
        </section>
        <Showcase
          meta="About Me"
          title={text.about.title}
          body={text.about.body}
          image={homepageImg.about}
          order="default"
        />
        <section className="bg-wild-sand-50">
          <CourseListLayout>
            <h3 className="h3 pb-4 xl:pb-10">{text.courses.title}</h3>
            <CourseList className="flex flex-col" displayCourses={courses} />
          </CourseListLayout>
        </section>

        <section className="bg-black">
          <SplitLayout
            variation="default"
            className="bg-black text-white"
            text={text.noismway}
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
            image={homepageImg.masterclass}
            imageOrder={1}
            imageResolution={1200}
          />
        </section>
        <CardList className="px-5 py-10 md:p-10 xl:px-34 xl:py-30" text={text.benefits} variation="fancy" />
        <Testimonials className="px-5 py-10 md:p-10 xl:px-34 xl:py-30" />
        <section className="bg-black">
          <SplitLayout
            variation="loose"
            className="bg-black text-white"
            text={text.noismway}
            render={() => (
              <article className=" pt-6 pb-2 md:pr-10 xl:pr-20">
                <h5 className="italic-title text-[36px] pb-2 lg:text-[48px] xl:text-[64px] lg:pb-4 whitespace-nowrap">
                  {text.workshops.label}
                </h5>
                <h3 className="h3 pb-4">{text.workshops.title}</h3>
                <p className="subtitle pb-6 xl:pb-10">{text.workshops.body}</p>
                <Link href={routes.workshops}>
                  <Button variation="solid-white" className="w-full md:w-80">
                    {text.workshops.button}
                  </Button>
                </Link>
              </article>
            )}
            image={homepageImg.workshops}
            imageOrder={2}
            imageResolution={1200}
          />
        </section>
        <CTA text={contactLinkText} variant="dark" link="/contact" />
      </main>
    </>
  )
}

type Article = {
  title?: string
  label?: string
  subtitle?: string
  body?: string | string[]
  image?: string
}
const WelcomeToNoism = ({ title, subtitle }: Article) => {
  return (
    <section className="px-5 py-8 md:p-12 xl:px-34 xl:py-30 bg-black text-white">
      <div className="grid xl:grid-cols-2 gap-4 xl:gap-10 max-w-[1520px] 2xl:mx-auto">
        <h3 className="h3 text-balance xl:max-w-screen-sm">{title}</h3>
        <article className="xl:pl-30">
          <p className="subtitle">{subtitle}</p>
        </article>
      </div>
    </section>
  )
}

type ShowcaseProps = {
  title: string
  body: string[]
  image: string
  order?: "default" | "reversed"
  meta?: string
}
export const Showcase = ({ title, body, image, order = "default" }: ShowcaseProps) => {
  const length = body.length
  return (
    <section className="px-5 py-8 md:px-10 md:py-12 lg:p-16 xl:px-34 xl:py-30 2xl:max-w-[1520px] 2xl:mx-auto">
      <div className="grid gap-5 md:gap-8 lg:gap-30 lg:grid-cols-2">
        <article
          className={cn(
            "flex flex-col justify-center order-last lg:order-first",
            order === "reversed" && "order-2"
          )}>
          <h3 className="h3 pb-4 lg:pb-5">{title}</h3>
          {body.map((paragraph, index) => (
            <p className={cn("subtitle", index !== length - 1 && "pb-2 lg:pb-4")} key={paragraph}>
              {paragraph}
            </p>
          ))}
        </article>
        <div className="">
          {image && (
            <Image
              className="w-full h-full"
              src={image}
              alt="image"
              style={{ objectFit: "cover" }}
              width={600}
              height={800}
            />
          )}
        </div>
      </div>
    </section>
  )
}

export default HomePage
