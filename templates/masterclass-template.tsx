import { useState } from "react"
import Hero, { HeroMediaType } from "@/components/Blocks/Hero"
import SplitLayout from "@/components/Blocks/SplitLayout"
import TeacherBio from "@/components/Blocks/TeacherBio"
import MasterclassForm from "@/components/Form/MasterclassForm"
import Pricing from "@/components/Pricing"
import BackButton from "@/components/UI/BackButton"
import Button from "@/components/UI/Button"
import CTA from "@/components/UI/CTA"
import Checkmark from "@/components/svg/Checkmark"
import routes from "@/data/routes"
import { useText } from "@/hooks/useText"
import { useMediaQuery } from "@/hooks/useMediaQuery"
import { cn } from "@/lib/utils"
import { splitIntoTwoColumns } from "@/lib/helpers"
import { Showcase } from "@/pages/index"
import { Curriculum } from "@/components/Workshops/WorkshopElements"
import { Masterclass } from "@/types/product"
import { List } from "@/types/models"

const MasterclassTemplate = ({
  masterclass,
  allMasterclasses
}: {
  masterclass: Masterclass
  allMasterclasses: Masterclass[]
}) => {
  const [selectedTier, setSelectedTier] = useState("")
  const staticText = useText().text
  const isMobile = useMediaQuery("(max-width: 767px)")

  const tierOptions = masterclass.pricing.subLists
    ? masterclass.pricing.subLists.map((card) => ({
        label: `${card.title ?? ""} ${card.label ?? ""}`.trim(),
        value: `${card.title ?? ""} ${card.label ?? ""}`.trim()
      }))
    : []

  const formatOptions =
    allMasterclasses?.map((mc) => ({
      label: mc.title,
      value: mc.title
    })) ?? []

  const heroMedia: HeroMediaType = {
    src: masterclass.cover.url,
    type: "image",
    alt: "Hairstylist working",
    className: "scale-110 object-[_55%] md:object-center md:scale-100"
  }

  const targetListLength = masterclass.target.body?.length ?? 0

  const renderConditions = {
    cta: Boolean(targetListLength === 0),
    targetList: Boolean(targetListLength > 2),
    takeaways: Boolean(masterclass.takeaways?.body?.length),
    timeline: Boolean(masterclass.flow),
    curriculum: Boolean(masterclass.curriculum),
    pricing: (masterclass.pricing?.subLists?.length ?? 0) > 0,
    teacher: Boolean(masterclass.teacher)
  }

  const complexConditions = {
    viewCurriculums: (masterclass.pricing?.body?.length ?? 0) > 0
  }

  return (
    <main className="flex flex-col">
      <Hero media={heroMedia}>
        <>
          <BackButton
            backRoute={routes.masterclass}
            className="pb-2 pt-10 se:pt-0 se:pb-4 lg:pb-6 xl:pb-10 menu-item text-white/70">
            to all masterclasses
          </BackButton>
          <p className="font-italic leading-normal text-uikit-dark-green text-[36px] xs:text-[48px] lg:text-6xl">
            1:1 Masterclass
          </p>
          <h1 className="h1 pt-4 max-w-[1040px]">{masterclass.title}</h1>
          <p className="subtitle py-4 se:py-6 max-w-[640px]">{masterclass.subtitle}</p>
          <a href="#pricing" className="w-full">
            <Button variation="solid-white" className="w-full sm:w-72">
              Learn More
            </Button>
          </a>
        </>
      </Hero>
      <Showcase
        title={masterclass.about?.title ?? ""}
        body={masterclass.about?.body ?? []}
        image={masterclass.about?.cover?.url ?? ""}
      />

      {masterclass.curriculum && <Curriculum curriculum={masterclass.curriculum} />}

      {renderConditions.cta && (
        <CTA variant="dark" text={{ title: masterclass.target.title, body: masterclass.target.subtitle }} />
      )}

      {renderConditions.targetList && (
        <section className="bg-black text-white">
          <TargetList
            title={masterclass.target.title}
            label={masterclass.target.label}
            body={masterclass.target.body}
          />
        </section>
      )}

      {renderConditions.takeaways && (
        <section className="">
          <TakeawaysList title={masterclass.takeaways.title} body={masterclass.takeaways.body} />
        </section>
      )}

      {renderConditions.teacher && (
        <section className="bg-wild-sand-50">
          <SplitLayout
            render={TeacherBio}
            text={masterclass.teacher}
            image={masterclass.teacher?.photo?.url}
            variation="default"
            imageOrder={isMobile ? 1 : 2}
          />
        </section>
      )}

      {renderConditions.pricing && (
        <Pricing
          title={masterclass.pricing.title}
          subtitle={masterclass.pricing.subtitle ?? ""}
          customBody={masterclass.pricing.body ?? []}
          cards={masterclass.pricing.subLists ?? []}
          viewCurriculums={complexConditions.viewCurriculums}
          onTierSelect={setSelectedTier}
        />
      )}

      {renderConditions.timeline && (
        <Timeline
          flow={masterclass.flow}
          className="px-6 py-8 md:px-10 md:py-10 lg:px-16 lg:py-20 xl:px-34 xl:py-30"
        />
      )}

      <MasterclassForm
        contactInfo={staticText.masterclass.form.contactCard}
        className="xl:px-34 xl:py-30"
        id="form"
        title={masterclass.title}
        presetType={masterclass.title}
        presetTier={selectedTier}
        tierOptions={(masterclass.prices?.length ?? 0) > 0 ? tierOptions : []}
        formatOptions={formatOptions}
      />
      <CTA text={staticText.contactLink} variant="dark" link={routes.contact} />
    </main>
  )
}

const TakeawaysList = ({ title, body }: Pick<List, "title" | "body">) => {
  const [col1, col2] = splitIntoTwoColumns(body ?? [])
  return (
    <div
      className={cn(
        "px-5 py-8 md:px-10 md:py-12 lg:px-16 lg:py-20 xl:px-34 xl:py-30 max-w-[1600px] laptop:mx-auto"
      )}>
      <h3 className="h3 pb-10">{title}</h3>
      <ul className="grid gap-6 lg:grid-cols-2 lg:gap-16 xl:gap-30">
        <li>
          <ul className="flex flex-col gap-6">
            {col1?.map((item, index) => (
              <li key={item + index} className="flex gap-4 items-center lg:gap-6 lg:items-start">
                <Checkmark className="size-6 shrink-0 text-uikit-light-green" />
                <p className="subtitle">{item}</p>
              </li>
            ))}
          </ul>
        </li>
        <li>
          <ul className="flex flex-col gap-6">
            {col2?.map((item, index) => (
              <li key={item + index} className="flex gap-4   items-center lg:gap-6 lg:items-start">
                <Checkmark className="size-6 shrink-0 text-uikit-light-green" />
                <p className="subtitle">{item}</p>
              </li>
            ))}
          </ul>
        </li>
      </ul>
    </div>
  )
}

const TargetList = ({ title, body, label }: Pick<List, "title" | "body" | "label">) => {
  const [col1, col2] = splitIntoTwoColumns(body ?? [])
  return (
    <div
      className={cn(
        "px-5 py-8 md:px-10 md:py-12 lg:px-16 lg:py-20 xl:px-34 xl:py-30 max-w-[1600px] laptop:mx-auto"
      )}>
      <header className="pb-6 lg:pb-10">
        {label && <h5 className="menu-item pb-4 hidden lg:block">{label}</h5>}
        <h3 className="h3">{title}</h3>
      </header>
      <ul className="grid gap-6 pl-3 sm:pl-6 lg:pl-0 lg:grid-cols-2 lg:gap-16 xl:gap-30">
        <li>
          <ul className="flex flex-col gap-6">
            {col1?.map((item, index) => (
              <li key={item + index} className="flex items-start gap-3">
                <span className="text-[8px] pt-1.5 ">&#9632;</span>
                <p className="subtitle">{item}</p>
              </li>
            ))}
          </ul>
        </li>
        <li>
          <ul className="flex flex-col gap-6">
            {col2?.map((item, index) => (
              <li key={item + index} className="flex items-start gap-3">
                <span className="text-[8px] pt-1.5 ">&#9632;</span>
                <p className="subtitle">{item}</p>
              </li>
            ))}
          </ul>
        </li>
      </ul>
    </div>
  )
}

const Timeline = ({ flow, className }: { flow: List; className?: string }) => {
  const length = flow.listItem.length

  return (
    <section className={cn("bg-wild-sand-50", className)}>
      <div className="max-w-screen-xl 2xl:mx-auto">
        <h3 className="h3 pb-10">{flow.title}</h3>
        <ul className="grid gap-10 md:grid-cols-4 md:gap-0">
          {flow.listItem.map((item, index) => {
            const isLast = index === length - 1
            return (
              <li key={item.title + index} className="relative flex gap-6 md:grid-rows-[auto_1fr] md:grid">
                <div className="flex md:items-center">
                  <p className="relative top-2 italic-title text-2xl text-black">{index + 1}</p>
                  <span className={cn("md:bg-black md:mx-4 md:w-full md:h-[1px]", isLast && "hidden")} />
                </div>
                <article className="pr-10">
                  <h5 className="h5 pb-2">{item.title}</h5>
                  <p className="body-m">{item.body}</p>
                </article>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default MasterclassTemplate
