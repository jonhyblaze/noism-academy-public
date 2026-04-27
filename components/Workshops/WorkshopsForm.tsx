import Button from "@/components/UI/Button"
import Input from "@/components/Form/Input"
import Select from "@/components/Form/Select"
import ContactCard, { type ContactInfo } from "@/components/Form/ContactCard"
import { FormLoading, FormSuccess, FormError } from "@/components/Form/FormStates"
import { type FormFields, useWorkshopsForm } from "@/components/Workshops/hooks/useWorkshopsForm"
import { Status } from "@/components/Form/types/form-types"

const WorkshopsForm = ({
  contactInfo,
  eventOptions = [],
  presetEvent,
  presetFormat
}: {
  contactInfo: ContactInfo
  eventOptions?: { label: string; value: string }[]
  presetEvent?: string
  presetFormat?: string
}) => {
  const { form, errors, status, handleChange, handleSubmit, resetForm } = useWorkshopsForm(
    presetFormat,
    presetEvent,
    eventOptions && eventOptions.length > 0
  )

  const fields: { name: keyof FormFields; label: string; type?: string }[] = [
    { name: "name", label: "Name" },
    { name: "tel", label: "Phone" },
    { name: "email", label: "E-mail", type: "email" }
  ]

  const formViews: Record<Status, JSX.Element> = {
    idle: (
      <form
        onSubmit={handleSubmit}
        className="pb-8 md:pt-4 md:pr-0 lg:px-0 mb:pb-0 xl:p-0 xl:w-full">
          <h3 className="h3 pb-8">Apply to {presetFormat}</h3>
        <fieldset className="flex flex-col gap-8 mb-10 min-w-[200px] md:w-5/6">
          {fields.map((f) => (
            <Input
              key={f.name}
              name={f.name}
              type={f.type || "text"}
              value={form[f.name]}
              label={f.label}
              error={errors[f.name]}
              onChange={handleChange}
            />
          ))}
          {eventOptions && eventOptions.length > 0 && (
            <Select
              options={eventOptions}
              value={form["event"]}
              name="event"
              label="Which event are you interested in?"
              error={errors["event"]}
              onChange={handleChange}
            />
          )}
        </fieldset>
        <Button type="submit" className="w-full sm:w-80 md:w-5/6">
          Send Application
        </Button>
      </form>
    ),
    submitting: <FormLoading />,
    success: (
      <FormSuccess
        resetForm={resetForm}
        success={{
          title: "Thank you!",
          body: "We have received your application and we will ge back to you as soon as possible with more details.",
          button: "To Homepage"
        }}
      />
    ),
    error: (
      <FormError
        resetForm={resetForm}
        error={{
          title: "Error has occured",
          body: "Something went wrong while sending your message, please it try again!",
          button: "Reload Form"
        }}
      />
    )
  }

  return (
    <section className="px-5 pt-10 md:py-10 md:px-10 xl:px-28 xl:py-20 max-w-[1540px] 2xl:mx-auto" id="group-class-form">
      <div className="flex flex-col-reverse justify-between md:grid md:grid-cols-2 md:gap-10 3xl:gap-20">
        <aside className="w-fit bg-wild-sand-50">
          <ContactCard info={contactInfo} className="-mx-5 md:-mx-0" />
        </aside>
        {formViews[status]}
      </div>
    </section>
  )
}

export default WorkshopsForm
