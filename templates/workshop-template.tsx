import Hero, { HeroMediaType } from "@/components/Blocks/Hero"
import CheckList from "@/components/Blocks/CheckList"
import SplitLayout from "@/components/Blocks/SplitLayout"
import TeacherBio from "@/components/Blocks/TeacherBio"
import FAQ from "@/components/FAQ/FAQ"
import BackButton from "@/components/UI/BackButton"
import Button from "@/components/UI/Button"
import WorkshopsForm from "@/components/Workshops/WorkshopsForm"
import CTA from "@/components/UI/CTA"
import { Curriculum, UpcomingEvents } from "@/components/Workshops/WorkshopElements"
import { useState } from "react"
import { useText } from "@/hooks/useText"
import { useMediaQuery } from "@/hooks/useMediaQuery"
import { workshopsImg } from "@/data/images"
import { cn } from "@/lib/utils"
import { Workshop } from "@/types/product"
import routes from "@/data/routes"
import { monthMap } from "@/data/maps"

const WorkshopTemplate = ({ workshop }: { workshop: Workshop }) => {
  const [selectedEvent, setSelectedEvent] = useState("")
  const text = useText().text.workshops
  const isMobile = useMediaQuery("(max-width: 767px)")
  const contactLinkText = useText().text.contactLink
  const buttons = useText().text.button

  const eventOptions =
    workshop.events?.map((event) => {
      const startDateObject = new Date(event.dates[0])
      const endDateObject = new Date(event.dates[event.dates.length - 1])
      const label = `${event.location} - ${
        monthMap[startDateObject.getMonth()]
      } ${startDateObject.getDate()}-${endDateObject.getDate()}, ${startDateObject.getFullYear()}`
      return { label, value: label }
    }) ?? []

  const heroImages: Record<string, string> = {
    "braided-base-extensions": workshopsImg.module1.hero,
    "hand-tied-weft-production": workshopsImg.module2.hero
  }

  const heroMedia: HeroMediaType = {
    src: heroImages[workshop.slug] ?? workshopsImg.module1.hero,
    type: "image",
    alt: "Hairstylist working",
    className: "scale-110 object-[_55%] md:object-center md:scale-100"
  }

  return (
    <main className="flex flex-col">
      <Hero media={heroMedia}>
        <>
          <BackButton
            backRoute={routes.workshops}
            className="pb-2 pt-10 se:pt-0 se:pb-4 lg:pb-6 xl:pb-10 menu-item text-white/70">
            to all classes
          </BackButton>
          <p className="font-italic leading-normal text-uikit-dark-green text-[48px] se:text-[56px] lg:text-[80px]">
            {text.hero.label}
          </p>
          <h1 className="h1 se:pt-4 max-w-[1040px]">{workshop.title}</h1>
          <p className="subtitle py-4 se:py-6 max-w-[640px]">{workshop.subtitle}</p>
          <a href="#upcoming-group-classes" className="w-full">
            <Button variation="solid-white" className="w-full sm:w-72">
              Learn More
            </Button>
          </a>
        </>
      </Hero>
      {workshop.curriculum && <Curriculum curriculum={workshop.curriculum} />}
      <CTA text={text.pages["modules-marketing"].cta} />
      <CheckList
        bulletType="checkmark-yes"
        order="natural"
        text={text.pages["modules-marketing"].checklist}
        colorScheme="bw"
      />
      <UpcomingEvents
        upcomingEvents={workshop.events}
        button={buttons.applynow}
        onEventSelect={setSelectedEvent}
      />
      <SplitLayout
        render={TeacherBio}
        text={workshop.teacher}
        image={workshop.teacher.photo?.url}
        variation="default"
        imageOrder={isMobile ? 1 : 2}
      />
      <div className={cn("bg-wild-sand-50 xl:px-20", !workshop.faq && "hidden")}>
        <FAQ qaList={workshop.faq ?? []} className="2xl:px-40" />
      </div>
      <WorkshopsForm
        contactInfo={text.form.contactCard}
        eventOptions={eventOptions}
        presetEvent={selectedEvent}
        presetFormat={workshop.title}
      />
      <CTA text={contactLinkText} variant="dark" link={routes.contact} />
    </main>
  )
}

export default WorkshopTemplate
