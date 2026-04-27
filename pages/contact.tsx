import Input from "@/components/Form/Input"
import Button from "@/components/UI/Button"
import ContactCard from "@/components/Form/ContactCard"
import { useText } from "@/hooks/useText"
import { useFormState } from "@/components/Form/hooks/useFormState"
import { FormError, FormLoading, FormSuccess } from "@/components/Form/FormStates"
import { SEOHead } from "@/components/SEO/SEOHead"
import type { ReactNode } from "react"
import type { Status } from "@/components/Form/types/form-types"
import type { NextPage } from "next"
import routes from "@/data/routes"

const PageLayout = ({ children }: { children: ReactNode }) => {
  const contactInfo = useText().text.contact.info

  return (
    <main className="pt-10 md:pb-20 md:pr-8 lg:pt-16 lg:px-12 xl:pt-20 xl:pb-32 xl:px-34 2xl:max-w-[1760px] 2xl:mx-auto">
      <div className="flex flex-col justify-between md:grid md:grid-cols-2 3xl:gap-20">
        {children}
        <ContactCard info={contactInfo} />
      </div>
    </main>
  )
}

const Contact: NextPage = () => {
  const text = useText().text.contact
  const { form, errors, status, resetForm, handleSubmit, handleChange } = useFormState(text.form.errors)

  const fields = text.form.fields
  const { error, success } = text.feedback
  type FormFieldName = keyof typeof fields
  const inputNames = Object.keys(fields) as FormFieldName[]

  const formViews: Record<Status, JSX.Element> = {
    idle: (
      <form
        className="px-5 pb-8 md:pl-8 md:pt-4 md:pr-0 lg:px-0 mb:pb-0 xl:p-0 xl:w-full"
        onSubmit={handleSubmit}>
        <h2 className="h2 pb-8">{text.title}</h2>
        <fieldset className="flex flex-col gap-8 mb-10 min-w-[200px] md:w-5/6">
          {inputNames.map((name) => (
            <Input
              key={name}
              name={name}
              value={form[name]}
              error={errors[name]}
              label={text.form.fields[name]}
              onChange={handleChange}
            />
          ))}
        </fieldset>
        <Button type="submit" className="w-full sm:w-80 md:w-5/6">
          {text.form.button}
        </Button>
      </form>
    ),
    submitting: <FormLoading />,
    error: (
      <FormError
        error={{ title: error.title, body: error.body, button: error.button }}
        resetForm={resetForm}
      />
    ),
    success: (
      <FormSuccess
        success={{ title: success.title, body: success.body, button: success.button.public }}
        resetForm={resetForm}
      />
    )
  }

  return (
    <>
      <SEOHead
        title="Contact"
        description="Get in touch with NOISM Academy for course questions, masterclasses, group classes, bookings and support."
        url={routes.contact}
        type="website"
      />
      <PageLayout>{formViews[status]}</PageLayout>
    </>
  )
}

export default Contact
