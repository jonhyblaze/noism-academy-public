import Button from "@/components/UI/Button"
import Input from "./Input"
import Select from "./Select"
import ContactCard, { type ContactInfo } from "./ContactCard"
import { FormLoading, FormSuccess, FormError } from "./FormStates"
import { type FormFields, useMasterclassForm } from "./hooks/useMasterclassForm"
import { Status } from "./types/form-types"
import { cn } from "@/lib/utils"

const MasterclassForm = ({
  contactInfo,
  className,
  id = "form",
  title,
  presetType,
  presetTier,
  tierOptions = [],
  formatOptions = []
}: {
  contactInfo: ContactInfo
  className?: string
  id?: string
  title?: string
  presetType?: string
  presetTier?: string
  tierOptions?: { label: string; value: string }[]
  formatOptions?: { label: string; value: string }[]
}) => {
  const { form, errors, status, handleChange, handleSubmit, resetForm } = useMasterclassForm(
    presetType,
    presetTier,
    tierOptions && tierOptions.length > 0,
    formatOptions && formatOptions.length > 0
  )

  const fields: { name: keyof FormFields; label: string; type?: string }[] = [
    { name: "name", label: "Name" },
    { name: "email", label: "E-mail", type: "email" },
    { name: "clientInfo", label: "Your City / Country & Instagram / Website?" },
    { name: "location", label: "Where would you like the training to happen?" },
    { name: "date", label: "When do you want to start?" },
    { name: "goals", label: "Describe your experience and your goals" }
  ]

  const formViews: Record<Status, JSX.Element> = {
    idle: (
      <form
        onSubmit={handleSubmit}
        id="masterclass-form"
        className="pb-8 md:pt-4 md:pr-0 lg:px-0 mb:pb-0 xl:p-0 xl:w-full">
        <h3 className="h3 pb-8">{title ? `Enroll to ${title}` : "Enroll to masterclass"}</h3>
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
          {formatOptions && formatOptions.length > 0 && (
            <Select
              options={formatOptions}
              value={form["format"] as string}
              name="format"
              label="Which format are you most interested in?"
              error={errors["format"]}
              onChange={handleChange}
            />
          )}
          {tierOptions && tierOptions.length > 0 && (
            <Select
              options={tierOptions}
              value={form["tier"]}
              name="tier"
              label="How much you willing to invest?"
              error={errors["tier"]}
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
    <section
      id={id}
      className={cn(
        "px-5 pt-10 md:py-10 md:px-10 xl:px-28 xl:py-20 max-w-[1540px] 2xl:mx-auto",
        className
      )}>
      <div className="flex flex-col-reverse justify-between md:grid md:grid-cols-2 md:gap-10 3xl:gap-20">
        <aside className="w-fit bg-wild-sand-50">
          <ContactCard info={contactInfo} className="-mx-5 md:-mx-0" />
        </aside>
        {formViews[status]}
      </div>
    </section>
  )
}

export default MasterclassForm
